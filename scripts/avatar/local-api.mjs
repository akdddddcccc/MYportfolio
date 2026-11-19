import { createProviders } from './providers.mjs';
import { createQuotaStore, QuotaRejection } from './quota.mjs';

const prefix = '/api/avatar/', maxBody = 48 * 1024;
const messages = {
  forbidden:['请从本机预览页面操作。','Open the local preview to use this tool.'],
  invalid:['请求格式或长度不符合要求。','Invalid input or length.'],
  content:['请求必须使用 JSON。','A JSON request is required.'],
  large:['请求内容太长，请精简后再试。','This request is too large.'],
  duplicate:['这次生成请求已经处理，不会再次扣减次数。','This generation request was already received and will not be charged again.'],
  limit:['今日次数已用完，请明天再试。','The daily limit has been reached. Please try again tomorrow.'],
  noimage:['尚未配置生图密钥，未发送请求。','No image provider is configured. No request was sent.'],
  confirm:['只有点击生成并确认后才会生图。','Explicit confirmation is required before generating an image.'],
  store:['暂时无法核验额度，本次未调用模型。','Cannot verify quota; no provider was called.'],
  provider:['模型服务暂未返回结果。为避免重复扣费，这次请求不会自动重试。','The provider did not return a result. This request will not be retried automatically.'],
  missing:['接口不存在。','Unknown endpoint.'], method:['不支持此请求方式。','Method not allowed.']
};
function send(res, code, data) {
  if (res.destroyed || res.writableEnded) return;
  res.writeHead(code, {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
  res.end(JSON.stringify(data));
}
class InputError extends Error {
  constructor(code,key) { super(key);this.code=code;this.key=key; }
}
function ensure(test, code=400, key='invalid') { if (!test) throw new InputError(code,key); }
function peer(req) {
  const a = req.socket.remoteAddress?.toLowerCase() || '';
  // Ignore proxy headers/cookies. IPv4, IPv4-mapped IPv6 and ::1 belong to
  // the same local visitor; switching preview hostname cannot reset a quota.
  return a === '::1' || /^(?:::ffff:)?127\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(a) ? 'loopback' : null;
}
function sameOrigin(req) {
  const host = req.headers.host || '';
  if (!/^(?:localhost|127\.0\.0\.1|\[::1\])(?::\d{1,5})?$/i.test(host) || !peer(req)) return false;
  try {
    const origin = new URL((req.socket.encrypted ? 'https://' : 'http://') + host).origin;
    return req.headers['sec-fetch-site'] !== 'cross-site' &&
      (req.headers.origin ? req.headers.origin === origin : req.method === 'GET');
  } catch { return false; }
}
function readJson(req) {
  ensure(/^application\/json\s*(?:;|$)/i.test(req.headers['content-type'] || ''),415,'content');
  ensure(Number(req.headers['content-length'] || 0) <= maxBody,413,'large');
  return new Promise((resolve,reject) => {
    let chunks=[], size=0;
    req.on('data', c=>{
      size += c.length;
      if(size>maxBody){ if(chunks)reject(new InputError(413,'large'));chunks=null;return; }
      chunks.push(c);
    });
    req.once('error',()=>reject(new InputError(400,'invalid')));
    req.once('aborted',()=>reject(new InputError(400,'invalid')));
    req.once('end',()=>{
      if(!chunks)return;
      try { const b=JSON.parse(Buffer.concat(chunks).toString('utf8')); ensure(b && typeof b==='object' && !Array.isArray(b));resolve(b); }
      catch { reject(new InputError(400,'invalid')); }
    });
  });
}
function cleanText(s,len) { ensure(typeof s==='string' && s.trim().length>0 && s.length<=len); return s.trim(); }
function chatInput(b,lang) {
  const message=cleanText(b.message,1000), history=b.history??[];
  ensure(Array.isArray(history) && history.length<=8);
  let size=0;
  const clean=history.map(m=>{
    ensure(m && (m.role==='user'||m.role==='assistant'));
    const content=cleanText(m.content,1800); size+=content.length;
    return {role:m.role,content};
  });
  ensure(size<=10000);
  return {message,history:clean,lang};
}
function imageInput(b,lang) {
  ensure(b.confirm===true,400,'confirm');
  ensure(typeof b.requestId==='string' && /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(b.requestId));
  return {prompt:cleanText(b.prompt,600),lang};
}
// Local dev/preview middleware only. A public deployment needs a separate trusted
// identity strategy and shared durable limiter; never turn on trust-proxy here.
export function createAvatarMiddleware({env=process.env,providers=createProviders(env),stateDir,now}={}) {
  let ledger;
  const store=()=>ledger ??= createQuotaStore({env,stateDir,now});
  const run = async(req,res,next) => {
    const path=(req.url||'').split('?')[0];
    if (!path.startsWith(prefix)) return next();
    let lang=/^en\b/i.test(req.headers['accept-language']||'')?'en':'zh', quota;
    const fail=(code,key,q)=>send(res,code,{error:messages[key][lang==='en'?1:0],...(q?{quota:q}:{})});
    try {
      ensure(sameOrigin(req),403,'forbidden');
      const action=path.slice(prefix.length), identity=peer(req), live={chat:!!providers.live.chat,image:!!providers.live.image};
      ensure(['status','chat','image'].includes(action),404,'missing');
      ensure(req.method===(action==='status'?'GET':'POST'),405,'method');
      if(action==='status'){ send(res,200,{live,quota:store().status(identity)});return; }
      const b=await readJson(req);
      lang=b.lang==='en'?'en':'zh';
      const input=action==='image'?imageInput(b,lang):chatInput(b,lang);
      const conversational=action==='chat' && b.requestId!==undefined;
      if(conversational)ensure(typeof b.requestId==='string' && /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(b.requestId));
      if(action==='image' && !live.image){fail(503,'noimage',store().status(identity));return;}
      // One durable transaction completes BEFORE the provider sees any request.
      // A timeout or lost response might still have been billed: never auto-refund.
      quota=live[action]?store().reserve(action,identity,action==='image'?b.requestId.toLowerCase():null):store().status(identity);
      try {
        let result=await providers[action]({...input,allowImage:conversational});
        if(conversational && result.imagePrompt){
          if(!live.image){fail(503,'noimage',quota);return;}
          // The composer displays this turn immediately; its background POST
          // to /image reserves quota and runs independently of subsequent chat.
          if(!quota.image.remaining || !quota.image.globalRemaining){fail(429,'limit',quota);return;}
          result={imagePrompt:result.imagePrompt,requestId:b.requestId,provider:'OpenAI'};
        }
        send(res,200,{...result,quota});
      } catch(e) { if(e instanceof QuotaRejection || e instanceof InputError)throw e;fail(502,'provider',quota); }
    } catch(e) {
      if(e instanceof InputError){ req.resume(); fail(e.code,e.key); }
      else if(e instanceof QuotaRejection) fail(e.code==='duplicate'?409:429,e.code,e.quota);
      else fail(503,'store');
    }
  };
  run.close=()=>{ledger?.close();ledger=null;};
  return run;
}

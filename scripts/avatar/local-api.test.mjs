import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { createServer, request } from 'node:http';
import { once } from 'node:events';
import { mkdtempSync, rmSync, rmdirSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createQuotaStore } from './quota.mjs';
import { createAvatarMiddleware } from './local-api.mjs';

function temporary() {
  const dir=mkdtempSync(join(tmpdir(),'avatar-limits-'));
  return { dir, clean() {
    for(const file of ['quota.sqlite','quota.sqlite-shm','quota.sqlite-wal','quota.sqlite-journal','file']) rmSync(join(dir,file),{force:true});
    rmdirSync(dir);
  }};
}
const defaults={live:{chat:true,image:true},chat:async({message})=>({text:message,links:[],mode:'live'}),image:async()=>({image:'data:image/png;base64,TEST',mode:'live'})};
async function server(options) {
  const middleware=createAvatarMiddleware(options);
  const s=createServer((req,res)=>middleware(req,res,()=>{res.writeHead(404);res.end('{}');}));
  s.listen(0,'127.0.0.1');await once(s,'listening');
  const host='127.0.0.1:'+s.address().port;
  async function call(action,body,overrides={},method=body===undefined?'GET':'POST') {
    const bytes=body===undefined?null:Buffer.from(JSON.stringify(body));
    const headers={Host:host,...(bytes?{Origin:'http://'+host,'Content-Type':'application/json','Content-Length':bytes.length}:{}),...overrides};
    for(const k of Object.keys(headers)) if(headers[k]===null) delete headers[k];
    return new Promise((resolve,reject)=>{
      const r=request({hostname:'127.0.0.1',port:s.address().port,path:'/api/avatar/'+action,method,headers},resp=>{
        const chunks=[];resp.on('data',c=>chunks.push(c));resp.on('end',()=>resolve({code:resp.statusCode,...JSON.parse(Buffer.concat(chunks).toString())}));
      });r.on('error',reject);r.end(bytes);
    });
  }
  return {call,close:async()=>{s.close();await once(s,'close');middleware.close();}};
}
const image=(id=randomUUID())=>({confirm:true,requestId:id,prompt:'night gallery invite',lang:'en'});

test('a conversational image uses one image reservation; portfolio lookup stays text',async()=>{
  const {dir,clean}=temporary(); let calls=0;
  const svc=await server({env:{},stateDir:dir,providers:{...defaults,
    chat:async({message,allowImage})=>allowImage && message==='来张海报' ? {imagePrompt:'summer poster'} : {text:'海报合集',links:[{slug:'poster-collection'}]},
    image:async()=>{calls++;return {image:'data:image/png;base64,TEST'};}}});
  try{
    assert.equal((await svc.call('chat',{message:'看看你的海报',requestId:randomUUID()})).links[0].slug,'poster-collection');
    const body={message:'来张海报',requestId:randomUUID()};
    const intent=await svc.call('chat',body);assert.equal(intent.imagePrompt,'summer poster');assert.equal(calls,0);
    const job={...image(intent.requestId),prompt:intent.imagePrompt};assert.ok((await svc.call('image',job)).image);assert.equal((await svc.call('image',job)).code,409);assert.equal(calls,1);
  }finally{await svc.close();clean();}
});

test('daily global and visitor reservations persist across workers, reset at Shanghai midnight, retain no prompt/IP',()=>{
  const {dir,clean}=temporary();
  let clock=Date.parse('2026-01-01T15:59:59Z');
  const options={env:{AVATAR_CHAT_DAILY_PER_VISITOR:'1',AVATAR_CHAT_DAILY_GLOBAL:'2'},stateDir:dir,now:()=>clock};
  const first=createQuotaStore(options), second=createQuotaStore(options);
  try {
    assert.equal(first.reserve('chat','visitor-a').chat.remaining,0);
    assert.throws(()=>second.reserve('chat','visitor-a'),{code:'limit'});
    second.reserve('chat','visitor-b');
    assert.throws(()=>first.reserve('chat','visitor-c'),{code:'limit'});
    assert.equal(second.status('visitor-c').resetAt,'2026-01-01T16:00:00.000Z');
    clock+=1000;assert.equal(second.reserve('chat','visitor-a').chat.globalRemaining,1);
  } finally {first.close();second.close();}
  try {
    const third=createQuotaStore(options);
    try { assert.equal(third.status('visitor-a').chat.remaining,0); } finally { third.close(); }
    assert.equal(readFileSync(join(dir,'quota.sqlite')).includes('visitor-a'),false);
  } finally {clean();}
});

test('only valid same-origin confirmed images reach upstream; repeated/concurrent clicks cannot overspend',async()=>{
  const {dir,clean}=temporary();let imageCalls=0,chatCalls=0;
  const svc=await server({env:{},stateDir:dir,providers:{...defaults,
    chat:async()=>{++chatCalls;return {text:'one'};},image:async()=>{++imageCalls;await new Promise(r=>setTimeout(r,25));return {image:'OK'};}}});
  try {
    assert.equal((await svc.call('status')).quota.image.remaining,1);
    assert.equal((await svc.call('image',image(),{Origin:'https://other.example'})).code,403);
    assert.equal((await svc.call('image',image(),{Origin:null})).code,403);
    assert.equal((await svc.call('image',image(),{Host:'evil.example',Origin:'http://evil.example'})).code,403);
    assert.equal((await svc.call('image',image(),{'Sec-Fetch-Site':'cross-site'})).code,403);
    assert.equal((await svc.call('image',image(),{'Content-Type':'text/plain'})).code,415);
    assert.equal((await svc.call('image',{...image(),confirm:false})).code,400);
    assert.equal((await svc.call('image',{...image(),requestId:'bad'})).code,400);
    assert.equal((await svc.call('image',{...image(),prompt:'a'.repeat(50_000)})).code,413);
    assert.equal((await svc.call('chat',{message:'q',history:[{role:'system',content:'x'}]})).code,400);
    assert.equal(imageCalls+chatCalls,0);
    assert.equal((await svc.call('chat',{message:'please draw an image'})).code,200);
    assert.equal(imageCalls,0);
    const id=randomUUID();
    const pair=await Promise.all([svc.call('image',image(id)),svc.call('image',image(id),{'X-Forwarded-For':'8.8.8.8'})]);
    assert.deepEqual(pair.map(v=>v.code).sort(),[200,409]);
    const refused=await svc.call('image',image(),{'X-Forwarded-For':'8.8.4.4'});
    assert.equal(refused.code,429);assert.equal(refused.quota.image.remaining,0);assert.equal(imageCalls,1);
    assert.equal((await svc.call('status')).quota.chat.remaining,11);
  } finally {await svc.close();clean();}
});

test('pre-dispatch reservations survive upstream timeouts; no fallback or automatic retry',async()=>{
  const {dir,clean}=temporary();let calls=0;
  const svc=await server({env:{},stateDir:dir,providers:{...defaults,image:async()=>{calls++;throw Error('upstream credential details');}}});
  try {
    const id=randomUUID(); const failed=await svc.call('image',image(id));
    assert.equal(failed.code,502); assert.equal(failed.quota.image.remaining,0);
    assert.doesNotMatch(failed.error,/credential/);
    assert.equal((await svc.call('image',image(id))).code,409);assert.equal(calls,1);
  } finally {await svc.close();clean();}
});

test('unconfigured image never dispatches; demo chat leaves paid quota unchanged',async()=>{
  const {dir,clean}=temporary();let images=0;
  const svc=await server({env:{},stateDir:dir,providers:{live:{chat:false,image:false},chat:async()=>({text:'demo',mode:'demo',links:[]}),image:async()=>++images}});
  try {
    const q=(await svc.call('status')).quota;
    assert.equal((await svc.call('chat',{message:'a project?'})).mode,'demo');
    assert.equal((await svc.call('image',image())).code,503);
    assert.deepEqual((await svc.call('status')).quota,q);assert.equal(images,0);
  } finally {await svc.close();clean();}
});

test('inaccessible quota storage fails closed before calling a paid provider',async()=>{
  const {dir,clean}=temporary(); const bad=join(dir,'file');writeFileSync(bad,'x'); let calls=0;
  const svc=await server({env:{},stateDir:bad,providers:{...defaults,image:async()=>++calls}});
  try {assert.equal((await svc.call('image',image())).code,503);assert.equal(calls,0);}
  finally {await svc.close();clean();}
});

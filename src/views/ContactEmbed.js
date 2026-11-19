import {content} from '../data/content.js';
import '../styles/contact-embed.css';
const origin=import.meta.env.DEV && import.meta.env.VITE_AVATAR_LOCAL_PREVIEW==='1'
  ? 'http://127.0.0.1:5291' : 'https://apps-demo.muyang23333.top';
export default {
  props:['lang'],data:()=>({items:content.contact.items,ready:false,slow:false,timer:null}),
  computed:{url(){return origin+'/avatar/?embed=portfolio&lang='+(this.lang==='en'?'en':'zh');}},
  methods:{message(e){if(e.origin!==origin || e.source!==this.$refs.frame?.contentWindow || e.data?.type!=='avatar:height' || !Number.isFinite(e.data.height))return;
    this.ready=true;clearTimeout(this.timer);}},
  mounted(){window.addEventListener('message',this.message);this.timer=setTimeout(()=>this.slow=true,7000);},
  beforeUnmount(){window.removeEventListener('message',this.message);clearTimeout(this.timer);},
  template:`<section class="avatar-contact-page"><aside class="contact-card"><p>CHEN MUYANG / CONTACT</p><h1>{{lang==='zh'?'联系沐阳':'Contact Muyang'}}</h1><dl><div v-for="item in items" :key="item.label"><dt>{{item.label==='ins'?'Instagram':item.label}}</dt><dd><a v-if="item.label==='Email'" :href="'mailto:'+item.value">{{item.value}}</a><span v-else>{{item.value}}</span></dd></div></dl></aside><div class="contact-app"><iframe ref="frame" :src="url" :title="lang==='zh'?'沐阳的 AI 分身':'Muyang’s AI guide'"></iframe><p v-if="slow&&!ready" role="status">{{lang==='zh'?'聊天暂未加载。':'Chat has not loaded.'}} <a :href="url.replace('embed=portfolio&','')" target="_blank" rel="noopener">{{lang==='zh'?'打开独立应用':'Open the app'}}</a></p></div></section>`
};

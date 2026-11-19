import { posters } from '../data/posters.js';
import '../styles/poster-collection.css';

export default {
  name: 'PosterCollection',
  props: ['lang', 'posterId', 'returnKind'],
  data() { return { posters, zoomed: false }; },
  computed: {
    zh() { return this.lang === 'zh'; },
    selected() { return posters.find(poster => poster.id === this.posterId); }
  },
  template: `
    <div v-if="!posterId" class="poster-collection">
      <section class="poster-collection__grid" :aria-label="zh ? '海报设计合集' : 'Poster Collection'">
        <article v-for="poster in posters" :key="poster.id" class="poster-collection__work">
          <a class="poster-collection__art" :href="'#/' + lang + '/project/poster-collection/' + poster.id + '?from=' + returnKind" :aria-label="poster.title[lang] + ' · ' + poster.setting[lang]">
            <img :src="poster.preview" alt="" :width="poster.width" :height="poster.height" decoding="async" />
            <span class="poster-collection__caption"><strong>{{ poster.title[lang] }}</strong><span>{{ poster.setting[lang] }}</span></span>
          </a>
        </article>
      </section>
    </div>
    <section v-else-if="selected" class="poster-viewer" aria-labelledby="poster-detail-title">
      <div class="poster-viewer__toolbar"><div><button type="button" :aria-pressed="zoomed" @click="zoomed = !zoomed">{{ zoomed ? (zh ? '适应窗口' : 'Fit to window') : (zh ? '放大细节' : 'Zoom in') }}</button><a :href="selected.original" target="_blank" rel="noopener">{{ zh ? '打开原图 ↗' : 'Original ↗' }}</a></div></div>
      <div class="poster-viewer__body">
        <div class="poster-viewer__canvas" :class="{ 'is-zoomed': zoomed }"><img :src="selected.original" :alt="selected.title[lang]" /></div>
        <aside class="poster-viewer__notes"><p class="poster-viewer__folio">POSTER / {{ String(posters.indexOf(selected) + 1).padStart(2, '0') }}</p><h1 id="poster-detail-title">{{ selected.title[lang] }}</h1><p>{{ selected.setting[lang] }}</p><hr><p>{{ selected.description[lang] }}</p></aside>
      </div>
    </section>
    <p v-else>{{ zh ? '未找到这张海报。' : 'Poster not found.' }}</p>
  `
};

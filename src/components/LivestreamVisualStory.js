import { livestreamEditions } from "../data/livestreamEditions.js";
import { findProject } from "../data/projects.js";
import "../styles/livestream-visual.css";

const editionFilters = [
  {key:"all", zh:"全部", en:"All"},
  {key:"graphic", zh:"撞色图形", en:"Graphic contrast"},
  {key:"nature", zh:"自然肌理", en:"Natural textures"},
  {key:"light", zh:"光感与留白", en:"Light & space"}
];

export default {
  name: "LivestreamVisualStory",
  props: ["lang", "returnKind"],
  data: () => ({
    editions: livestreamEditions,
    editionFilters, activeFamily: "all"
  }),
  computed: {
    zh() { return this.lang === "zh"; },
    workbenchUrl() { return findProject("ai-mcp-workflow")?.details[this.lang]?.demo?.productUrl; },
    filteredEditions() {
      return this.activeFamily === "all" ? this.editions : this.editions.filter(work => work.family === this.activeFamily);
    },
    editionGroups() {
      return [
        { kind: "layout", zh: "整版构图", en: "Full layouts", maxCols: 4 },
        { kind: "headline", zh: "独立标题贴", en: "Headline graphics", maxCols: 2 }
      ].map(group => ({
        ...group, items: this.filteredEditions.filter(work => work.kind === group.kind)
      })).filter(group => group.items.length);
    }
  },
  methods: {
    full(label) { return (this.zh ? "查看大图：" : "View full-size: ") + label; }
  },
  template: `
    <article class="lv-wall">
      <header class="lv-mast">
        <div>
          <p class="lv-overline">NOBOOK / CLASSIN · 2026</p>
          <h1>{{ zh ? '直播间视觉设计' : 'Livestream Graphics' }}</h1>
        </div>
        <p class="lv-deck">{{ zh ? '为一堂直播课设计画面的边缘：主题在上方，礼赠在侧边，镜头中央留给讲解。' : 'Graphics for the edges of a live lesson: a headline above, gifts to one side, and the centre of the frame left to the presenter.' }}</p>
      </header>

      <section v-if="editions.length" class="lv-editions" aria-labelledby="lv-editions-title">
        <header class="lv-editions-heading">
          <p class="lv-overline">PALETTE STUDIES</p>
          <h2 id="lv-editions-title">{{ zh ? '色调与构图探索' : 'Palette & composition studies' }}</h2>
          <div class="lv-family-filters" role="group" :aria-label="zh ? '按视觉风格筛选' : 'Filter by visual style'">
            <button v-for="filter in editionFilters" :key="filter.key" type="button"
                    :aria-pressed="activeFamily === filter.key" @click="activeFamily = filter.key">{{ filter[lang] }}</button>
          </div>
        </header>
        <span class="lv-count-announce" role="status">{{ zh ? '当前展示 ' + filteredEditions.length + ' 张' : filteredEditions.length + ' works shown' }}</span>
        <p v-if="!filteredEditions.length" class="lv-edition-count">{{ zh ? '暂未收录这一风格的作品。' : 'No studies in this style yet.' }}</p>
        <div v-for="group in editionGroups" :key="group.kind" class="lv-edition-group">
          <p class="lv-edition-count">{{ group[zh ? 'zh' : 'en'] }} · {{ group.items.length }}</p>
          <div :class="['lv-edition-grid', 'lv-edition-grid--' + group.kind]" :style="{'--lv-edition-cols': Math.min(group.items.length, group.maxCols)}">
            <figure v-for="(work, idx) in group.items" :key="work.id" class="lv-edition">
              <a :href="work.image" target="_blank" rel="noopener" :aria-label="full(work.title[lang])">
                <img :src="work.image" :width="work.width" :height="work.height" :alt="work.title[lang]"
                     :loading="group === editionGroups[0] && idx < 4 ? 'eager' : 'lazy'" decoding="async" />
              </a>
              <figcaption>
                <span v-if="work.palette && work.palette.length" class="lv-edition-swatches" aria-hidden="true"><i v-for="(color, i) in work.palette" :key="i" :style="{background:color}"></i></span>
                <h3>{{ work.title[lang] }}</h3>
                <p v-if="work.caption && work.caption[lang]">{{ work.caption[lang] }}</p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <footer v-if="workbenchUrl" class="lv-bottom">
        <a :href="workbenchUrl" target="_blank" rel="noopener noreferrer">{{ zh ? '进入直播间视觉工作台' : 'Open the livestream visual workbench' }}</a>
      </footer>
    </article>
  `
};

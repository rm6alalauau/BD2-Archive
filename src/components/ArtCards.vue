<template>
  <!-- 左右滑動的圖片卡片：X 和 Pixiv 共用 -->
  <div class="art-cards">
    <v-btn
      v-show="canScrollLeft"
      icon="mdi-chevron-left"
      size="small"
      class="arrow left"
      :aria-label="t('common.previous')"
      @click="scrollPage(-1)"
    ></v-btn>
    <div ref="scroller" class="scroller" @scroll.passive="updateScroll">
      <article v-for="card in cards" :key="card.key" class="card">
        <div class="picture"><PulseImage :src="card.image" /></div>
        <a :href="card.link" target="_blank" rel="noopener" class="title">{{ card.title }}</a>
        <a
          :href="card.authorLink"
          target="_blank"
          rel="noopener"
          class="author"
        >
          <span v-if="card.avatar" class="avatar">
            <!-- 頭像抓不到就只留灰色圓底，不顯示破圖圖示 -->
            <img
              :src="card.avatar"
              alt=""
              loading="lazy"
              @error="$event.target.style.visibility = 'hidden'"
            />
          </span>
          <span class="name">{{ card.author }}</span>
        </a>
      </article>
    </div>
    <v-btn
      v-show="canScrollRight"
      icon="mdi-chevron-right"
      size="small"
      class="arrow right"
      :aria-label="t('common.next')"
      @click="scrollPage(1)"
    ></v-btn>
  </div>
</template>

<script>
import { useSettingsStore } from '@/stores/settings'
import PulseImage from './PulseImage.vue'

export default {
  name: 'ArtCards',
  components: { PulseImage },
  props: {
    cards: { type: Array, required: true },
  },
  // near-end：快捲到最右邊了，可以再補一批
  emits: ['near-end'],
  data() {
    return {
      settingsStore: useSettingsStore(),
      canScrollLeft: false,
      canScrollRight: false,
    }
  },
  computed: {
    t() {
      return (key) => this.settingsStore.t(key)
    },
    firstKey() {
      return this.cards[0]?.key
    },
  },
  watch: {
    // 換了一批內容就回到最左邊
    firstKey() {
      this.$refs.scroller.scrollLeft = 0
    },
    cards() {
      this.$nextTick(this.updateScroll)
    },
  },
  mounted() {
    this.resizeObserver = new ResizeObserver(this.updateScroll)
    this.resizeObserver.observe(this.$refs.scroller)
  },
  beforeUnmount() {
    this.resizeObserver.disconnect()
  },
  methods: {
    updateScroll() {
      const el = this.$refs.scroller
      if (!el) return
      const rest = el.scrollWidth - el.clientWidth - el.scrollLeft
      this.canScrollLeft = el.scrollLeft > 8
      this.canScrollRight = rest > 8
      if (rest < el.clientWidth) this.$emit('near-end')
    },
    scrollPage(direction) {
      const el = this.$refs.scroller
      el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: 'smooth' })
    },
  },
}
</script>

<style scoped>
.art-cards {
  --size: 160px;
  position: relative;
}

.scroller {
  display: flex;
  gap: 12px;
  padding: 0 16px 12px;
  overflow-x: auto;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.3) transparent;
}

.card {
  position: relative;
  flex: none;
  width: var(--size);
}

.picture {
  width: var(--size);
  height: var(--size);
  border-radius: 16px;
  overflow: hidden;
}

.title {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: var(--title-lines, 1);
  line-clamp: var(--title-lines, 1);
  /* 標題比較短也留一樣的高度，作者才會對齊 */
  min-height: calc(var(--title-lines, 1) * 20px);
  margin-top: 8px;
  overflow: hidden;
  overflow-wrap: anywhere;
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 20px;
  color: inherit;
  text-decoration: none;
}

/* 圖片和標題都會打開作品，作者的連結疊在上面 */
.title::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 16px;
}

.title:focus-visible {
  outline: none;
}

.title:focus-visible::after {
  outline: 2px solid #e72857;
  outline-offset: -2px;
}

.author {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  max-width: 100%;
  margin-top: 4px;
  font-size: 0.75rem;
  line-height: 18px;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
}

.author:hover .name {
  text-decoration: underline;
}

.avatar {
  flex: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  overflow: hidden;
  background: #2a2a2a;
}

.avatar img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.arrow {
  position: absolute;
  top: calc(var(--size) / 2);
  z-index: 2;
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.6);
  color: #fff;
}

.arrow.left {
  left: 8px;
}

.arrow.right {
  right: 8px;
}

/* 手機直接用手指滑，不用按鈕 */
@media (hover: none) {
  .arrow {
    display: none;
  }
}
</style>

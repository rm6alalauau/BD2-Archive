<template>
  <!-- 會填滿外框的圖片。載入中顯示小尤里，沒有圖或載入失敗顯示葛洛堤 -->
  <div class="pulse-image">
    <template v-if="source">
      <img
        v-if="backdrop && loaded"
        :key="`backdrop-${source}`"
        :src="source"
        alt=""
        aria-hidden="true"
        class="backdrop"
      />
      <img
        :key="source"
        :src="source"
        :alt="alt"
        :loading="eager ? 'eager' : 'lazy'"
        :fetchpriority="eager ? 'high' : 'auto'"
        :class="['picture', { contain: contain || backdrop, loaded }]"
        @load="handleLoad"
        @error="handleError"
      />
      <PulseLoading v-if="!loaded" delayed class="mark" />
    </template>
    <GluttiMark v-else class="mark" />
  </div>
</template>

<script>
import GluttiMark from './GluttiMark.vue'
import PulseLoading from './PulseLoading.vue'

export default {
  name: 'PulseImage',
  components: { GluttiMark, PulseLoading },
  props: {
    src: { type: String, default: '' },
    // src 載入失敗時依序改試的網址
    fallbacks: { type: Array, default: () => [] },
    alt: { type: String, default: '' },
    contain: { type: Boolean, default: false },
    // 完整顯示圖片，後面墊一張放大模糊的同一張圖
    backdrop: { type: Boolean, default: false },
    eager: { type: Boolean, default: false },
  },
  data() {
    return { attempt: 0, loaded: false }
  },
  computed: {
    sources() {
      return [...new Set([this.src, ...this.fallbacks].filter(Boolean))]
    },
    source() {
      return this.sources[this.attempt]
    },
  },
  watch: {
    src() {
      this.attempt = 0
      this.loaded = false
    },
  },
  methods: {
    handleLoad({ target }) {
      // 特別長的圖縮進來只剩一條線，改用最後一張備用圖
      const last = this.sources.length - 1
      const strip = target.naturalHeight > target.naturalWidth * 3
      if (this.backdrop && strip && this.attempt < last) this.attempt = last
      else this.loaded = true
    },
    handleError() {
      this.loaded = false
      this.attempt += 1
    },
  },
}
</script>

<style scoped>
.pulse-image {
  container-type: size;
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #2a2a2a;
}

.picture,
.backdrop {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.picture {
  opacity: 0;
  transition: opacity 0.2s ease;
}

.picture.loaded {
  opacity: 1;
}

.picture.contain {
  object-fit: contain;
}

.backdrop {
  filter: blur(24px);
  transform: scale(1.15);
}

/* 圖示是外框短邊的一半，24 到 72px */
.pulse-image .mark {
  position: absolute;
  inset: 0;
  margin: auto;
  width: 40px;
  height: 40px;
  width: clamp(24px, 50cqmin, 72px);
  height: clamp(24px, 50cqmin, 72px);
}
</style>

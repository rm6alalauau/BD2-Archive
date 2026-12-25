<template>
  <!-- 原地走路的小尤里：圖片載入中的動畫，和 App 用同一組圖（12 格，每格 75 毫秒） -->
  <span :class="['pulse-loading', { delayed }]" aria-hidden="true"></span>
</template>

<script>
export default {
  name: 'PulseLoading',
  props: {
    // 已經存在瀏覽器裡的圖一下就出來了，等 150 毫秒再顯示，才不會閃一下
    delayed: { type: Boolean, default: false },
  },
}
</script>

<style scoped>
.pulse-loading {
  display: block;
  width: 72px;
  height: 72px;
  background: url('@/assets/yuri-walk.webp') 0 0 / 1200% 100% no-repeat;
  animation: pulse-walk 900ms steps(12) infinite;
}

.pulse-loading.delayed {
  animation: pulse-walk 900ms steps(12) infinite, pulse-appear 1ms 150ms both;
}

/* 圖條有 12 格寬，往左移 12 格要寫成 12 / 11 */
@keyframes pulse-walk {
  to {
    background-position-x: 109.0909%;
  }
}

@keyframes pulse-appear {
  from {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pulse-loading,
  .pulse-loading.delayed {
    animation: none;
  }
}
</style>

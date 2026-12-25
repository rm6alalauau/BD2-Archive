<template>
  <!-- 一整塊沒有內容可以顯示時：載入中、載入失敗（可重試）或沒有資料 -->
  <div class="section-state">
    <v-progress-circular v-if="loading" indeterminate color="primary" size="48"></v-progress-circular>
    <template v-else>
      <GluttiMark />
      <p class="message">{{ error ? errorText : emptyText }}</p>
      <v-btn v-if="error" size="small" variant="tonal" color="primary" @click="$emit('retry')">
        {{ t('common.retry') }}
      </v-btn>
    </template>
  </div>
</template>

<script>
import { useSettingsStore } from '@/stores/settings'
import GluttiMark from './GluttiMark.vue'

export default {
  name: 'SectionState',
  components: { GluttiMark },
  props: {
    loading: { type: Boolean, default: false },
    error: { type: Boolean, default: false },
    errorText: { type: String, default: '' },
    emptyText: { type: String, default: '' },
  },
  emits: ['retry'],
  computed: {
    t() {
      return (key) => useSettingsStore().t(key)
    },
  },
}
</script>

<style scoped>
.section-state {
  height: 100%;
  min-height: 180px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.message {
  margin: 8px 0 12px;
  font-size: 0.875rem;
  line-height: 20px;
  color: rgba(255, 255, 255, 0.7);
}
</style>

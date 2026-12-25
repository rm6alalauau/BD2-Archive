<template>
  <v-card rounded="t-xl" class="position-relative">
    <v-card-title
      class="headline"
      style="font-size: 1rem; display: flex; align-items: center"
    >
      Pixiv Hot
      <v-select
        v-model="selectedOption"
        :items="options"
        item-title="title"
        item-value="value"
        class="ml-4 pixiv-select"
        style="max-width: 160px; height: 60px; align-items: center"
        rounded="xl"
        return-object
        :loading="isLoading"
        :disabled="isLoading"
      ></v-select>
      <div style="margin-left: auto; display: flex; align-items: center">
        <v-btn icon @click="scrollLeft" :disabled="isLoading" :aria-label="t('common.previous')">
          <v-icon>mdi-chevron-left</v-icon>
        </v-btn>
        <v-btn icon @click="scrollRight" :disabled="isLoading" :aria-label="t('common.next')">
          <v-icon>mdi-chevron-right</v-icon>
        </v-btn>
      </div>
    </v-card-title>
    <!-- 沒有作品可以顯示時 -->
    <div v-if="list.length === 0" class="pixiv-state">
      <v-progress-circular v-if="isLoading" indeterminate color="primary"></v-progress-circular>
      <template v-else>
        <p class="text-medium-emphasis mb-3">
          {{ status.error ? t('pixiv.loadFailed') : t('pixiv.noData') }}
        </p>
        <v-btn
          v-if="status.error"
          size="small"
          variant="tonal"
          color="primary"
          @click="appStore.fetchForumData(true)"
        >
          {{ t('common.retry') }}
        </v-btn>
      </template>
    </div>
    <div
      v-else
      ref="scrollContainer"
      class="scroll-container"
      @scroll.passive="handleScroll"
    >
      <div
        v-for="item in list"
        :key="item.id"
        class="d-inline-block mx-2 text-left"
      >
        <a
          :href="`https://www.pixiv.net/artworks/${item.id}`"
          target="_blank"
          rel="noopener"
        >
          <v-img
            :src="item.imageUrl"
            :alt="item.title || 'Pixiv'"
            height="160"
            width="160"
            class="d-block mx-auto"
            :lazy-src="getPlaceholderImage()"
          ></v-img>
        </a>
        <div class="text-ellipsis">{{ item.title }}</div>
        <div class="d-flex align-items-center">
          <v-avatar size="24">
            <a
              :href="`https://www.pixiv.net/users/${item.userId}`"
              target="_blank"
              rel="noopener"
            >
              <v-img
                :src="item.authorAvatar"
                :alt="item.authorName"
                height="24"
                width="24"
                class="d-block mx-auto"
              />
            </a>
          </v-avatar>
          <span class="ml-2 text-ellipsis">{{ item.authorName }}</span>
        </div>
      </div>
    </div>
  </v-card>
</template>

<script>
import { useAppStore } from '@/stores/app'
import { useSettingsStore } from '@/stores/settings'

// 一次先畫這麼多張，往右捲到底再補，手機才不會一口氣塞幾百張
const PAGE_SIZE = 40

const proxyImage = (url) => url.replace('https://i.pximg.net/', 'https://api.thebd2pulse.com/pixiv/')

export default {
  name: 'PixivCard',
  data() {
    const options = [
      { title: '♡ 100+', value: { min: 100, max: 499 } },
      { title: '♡ 500+', value: { min: 500, max: 999 } },
      { title: '♡ 1000+', value: { min: 1000, max: Infinity } },
    ]
    return {
      appStore: useAppStore(),
      settingsStore: useSettingsStore(),
      options,
      selectedOption: options[0],
      visibleCount: PAGE_SIZE,
    }
  },
  computed: {
    t() {
      return (key, params) => this.settingsStore.t(key, null, params)
    },
    status() {
      return this.appStore.status.forums
    },
    isLoading() {
      return this.status.loading || (!this.status.fetchedAt && !this.status.error)
    },
    // Pixiv 作品跟著論壇資料一起來，不用另外再抓一次
    filteredIllusts() {
      const { min, max } = this.selectedOption.value
      const maxSanityLevel = this.settingsStore.showR18Content ? 6 : 4
      return this.appStore.apiData.pixiv.filter((item) =>
        item?.id &&
        item.sanity_level <= maxSanityLevel &&
        (this.settingsStore.showAIContent || item.is_ai !== true) &&
        item.total_bookmarks >= min &&
        item.total_bookmarks <= max
      )
    },
    list() {
      return this.filteredIllusts.slice(0, this.visibleCount).map((item) => ({
        id: item.id,
        userId: item.user.id,
        imageUrl: proxyImage(item.image_urls.square_medium),
        title: item.title,
        authorName: item.user.name,
        authorAvatar: proxyImage(item.user.profile_image_urls.medium),
      }))
    },
  },
  watch: {
    // 換條件時回到最左邊
    filteredIllusts() {
      this.visibleCount = PAGE_SIZE
      if (this.$refs.scrollContainer) this.$refs.scrollContainer.scrollLeft = 0
    },
  },
  mounted() {
    this.appStore.fetchForumData()
  },
  methods: {
    scrollLeft() {
      this.$refs.scrollContainer?.scrollBy({ left: -200, behavior: 'smooth' })
    },
    scrollRight() {
      this.$refs.scrollContainer?.scrollBy({ left: 200, behavior: 'smooth' })
    },
    handleScroll() {
      const el = this.$refs.scrollContainer
      const nearEnd = el.scrollLeft + el.clientWidth * 2 > el.scrollWidth
      if (nearEnd && this.visibleCount < this.filteredIllusts.length) {
        this.visibleCount += PAGE_SIZE
      }
    },
    getPlaceholderImage() {
      // 返回一個簡單的佔位符圖片
      return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYwIiBoZWlnaHQ9IjE2MCIgdmlld0JveD0iMCAwIDE2MCAxNjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik04MCA2MEM4OC44MzY2IDYwIDk2IDY3LjE2MzQgOTYgNzZWODRDOTYgOTIuODM2NiA4OC44MzY2IDEwMCA4MCAxMDBDNzEuMTYzNCAxMDAgNjQgOTIuODM2NiA2NCA4NFY3NkM2NCA2Ny4xNjM0IDcxLjE2MzQgNjAgODAgNjBaIiBmaWxsPSIjRTBFMEUwIi8+Cjwvc3ZnPgo=';
    },
  },
}
</script>

<style scoped>
.text-ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 150px;
}

.pixiv-state {
  min-height: 210px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

/* 移除 v-select 下拉欄位的邊框線 */
.pixiv-select :deep(.v-field__outline) {
  display: none !important;
}

/* 滾動容器樣式 - 解決滾軸被圓角裁切的問題 */
.scroll-container {
  overflow-x: auto;
  white-space: nowrap;
  min-height: 210px;
  padding-top: 4px;
  padding-left: 4px;
  padding-right: 4px;
  
  /* 關鍵修正：在底部增加空間讓滾動條顯示 */
  padding-bottom: 12px;
}

/* 自定義滾動條樣式 - 符合MD3規範 */
.scroll-container::-webkit-scrollbar {
  height: 8px; /* MD3建議最小8px以確保點擊區域 */
}

.scroll-container::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
}

.scroll-container::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 4px;
  min-width: 20px; /* 確保最小寬度 */
}

.scroll-container::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
}

/* 隱藏滾軸的箭頭按鈕 */
.scroll-container::-webkit-scrollbar-button {
  display: none;
}
</style>
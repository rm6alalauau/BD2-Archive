<template>
  <v-card rounded="xl" class="position-relative">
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
    </v-card-title>
    <ArtCards v-if="cards.length > 0" :cards="cards" @near-end="showMore" />
    <SectionState
      v-else
      class="pixiv-state"
      :loading="isLoading"
      :error="status.error"
      :error-text="t('pixiv.loadFailed')"
      :empty-text="t('pixiv.noData')"
      @retry="appStore.fetchForumData(true)"
    />
  </v-card>
</template>

<script>
import { useAppStore } from '@/stores/app'
import { useSettingsStore } from '@/stores/settings'
import ArtCards from './ArtCards.vue'
import SectionState from './SectionState.vue'

// 一次先畫這麼多張，往右捲到底再補，手機才不會一口氣塞幾百張
const PAGE_SIZE = 40

const proxyImage = (url) => (url || '').replace('https://i.pximg.net/', 'https://api.thebd2pulse.com/pixiv/')

export default {
  name: 'PixivCard',
  components: { ArtCards, SectionState },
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
    cards() {
      return this.filteredIllusts.slice(0, this.visibleCount).map((item) => ({
        key: item.id,
        title: item.title,
        link: `https://www.pixiv.net/artworks/${item.id}`,
        image: proxyImage(item.image_urls?.square_medium),
        author: item.user.name,
        authorLink: `https://www.pixiv.net/users/${item.user.id}`,
        avatar: proxyImage(item.user.profile_image_urls?.medium),
      }))
    },
  },
  watch: {
    // 換條件時從第一批開始
    filteredIllusts() {
      this.visibleCount = PAGE_SIZE
    },
  },
  mounted() {
    this.appStore.fetchForumData()
  },
  methods: {
    showMore() {
      if (this.visibleCount < this.filteredIllusts.length) this.visibleCount += PAGE_SIZE
    },
  },
}
</script>

<style scoped>
.pixiv-state {
  min-height: 218px;
}

/* 移除 v-select 下拉欄位的邊框線 */
.pixiv-select :deep(.v-field__outline) {
  display: none !important;
}
</style>

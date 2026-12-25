<template>
  <div>
    <!-- 內容區域：每個論壇各自顯示載入中、沒有資料或載入失敗 -->
    <div v-if="items.length === 0" class="window">
      <SectionState
        :loading="isLoading"
        :error="hasError"
        :error-text="t('forums.loadFailed')"
        :empty-text="t('forums.noData')"
        @retry="appStore.fetchForumData(true)"
      />
    </div>
    <div v-else-if="currentForum === 'XPosts'" class="window x-window">
      <ArtCards :cards="xCards" />
    </div>
    <PostList
      v-else
      :key="currentForum"
      :posts="posts"
      :thumbnails="hasThumbnails"
    />

    <!-- 標籤組 -->
    <v-chip-group v-model="selectedForum" column mandatory class="mt-1 mb-0">
      <v-chip
        v-for="forum in forums"
        :key="forum.value"
        :value="forum.value"
        variant="outlined"
        class="ma-1"
      >
        {{ forum.text }}
      </v-chip>
    </v-chip-group>
  </div>
</template>

<script>
import { useAppStore } from '@/stores/app'
import { useSettingsStore } from '@/stores/settings'
import { FORUMS_WITH_THUMBNAILS, toPosts, toXCards } from '@/utils/forumPosts'
import ArtCards from './ArtCards.vue'
import PostList from './PostList.vue'
import SectionState from './SectionState.vue'

export default {
  name: 'Forums',
  components: { ArtCards, PostList, SectionState },
  data() {
    return {
      appStore: useAppStore(),
      settingsStore: useSettingsStore(),
      selectedForum: null,
    }
  },
  computed: {
    t() {
      return (key, params) => this.settingsStore.t(key, null, params)
    },
    // 依照使用者在設定頁選的論壇和順序
    forums() {
      const names = {
        Bahamut: this.t('forums.bahamutShort'),
        NGAList: 'NGA',
        PTTList: 'PTT',
        XPosts: 'X',
        RedditPosts: 'Reddit',
        NaverPosts: 'Naver',
      }
      const selected = this.settingsStore.selectedForums.filter((value) => names[value])
      return (selected.length > 0 ? selected : Object.keys(names))
        .map((value) => ({ value, text: names[value] }))
    },
    currentForum() {
      return this.forums.some(({ value }) => value === this.selectedForum)
        ? this.selectedForum
        : this.forums[0].value
    },
    status() {
      return this.appStore.status[this.currentForum === 'NaverPosts' ? 'naver' : 'forums']
    },
    items() {
      return this.appStore.forumData[this.currentForum] || []
    },
    posts() {
      return toPosts(this.currentForum, this.items)
    },
    xCards() {
      return toXCards(this.items)
    },
    hasThumbnails() {
      return FORUMS_WITH_THUMBNAILS.includes(this.currentForum)
    },
    isLoading() {
      return this.status.loading || (!this.status.fetchedAt && !this.status.error)
    },
    hasError() {
      return this.status.error
    },
  },
  watch: {
    currentForum: {
      immediate: true,
      handler(value) {
        this.selectedForum = value
      },
    },
  },
  mounted() {
    this.appStore.fetchForumData()
  },
}
</script>

<style scoped>
/* 和左邊的新聞輪播一樣高 */
.window {
  height: 300px;
}

.x-window {
  display: flex;
  flex-direction: column;
  justify-content: center;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 24px;
  overflow: hidden;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%);
}

.x-window :deep(.art-cards) {
  --size: 176px;
  --title-lines: 2;
}
</style>

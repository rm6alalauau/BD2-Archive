<template>
  <div>
    <!-- 內容區域：每個論壇各自顯示載入中、沒有資料或載入失敗 -->
    <component
      v-if="items.length > 0"
      :is="currentForum"
      :key="currentForum"
      :items="items"
    />
    <div v-else class="forum-state">
      <v-progress-circular
        v-if="isLoading"
        indeterminate
        color="primary"
        size="64"
      ></v-progress-circular>
      <template v-else>
        <v-icon color="grey" size="48" class="mb-2">mdi-forum-outline</v-icon>
        <p class="text-medium-emphasis mb-3">
          {{ hasError ? t('forums.loadFailed') : t('forums.noData') }}
        </p>
        <v-btn size="small" variant="tonal" color="primary" @click="appStore.fetchForumData(true)">
          {{ t('common.retry') }}
        </v-btn>
      </template>
    </div>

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
import Bahamut from './Bahamut.vue'
import NGAList from './Nga.vue'
import PTTList from './Ptt.vue'
import XPosts from './X.vue'
import RedditPosts from './Reddit.vue'
import NaverPosts from './Naver.vue'

export default {
  name: 'Forums',
  components: { Bahamut, NGAList, PTTList, XPosts, RedditPosts, NaverPosts },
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
.forum-state {
  height: 300px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}
</style>

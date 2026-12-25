<template>
  <v-container class="d-flex flex-column align-center justify-center text-center" style="min-height: 60vh">
    <v-icon size="48" color="grey" class="mb-4">mdi-map-marker-question-outline</v-icon>
    <h1 class="text-h6 mb-6">{{ settingsStore.t('notFound.title') }}</h1>
    <v-btn color="primary" to="/">{{ settingsStore.t('settings.actions.backToHome') }}</v-btn>
  </v-container>
</template>

<script setup>
import { onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSettingsStore } from '@/stores/settings'

const settingsStore = useSettingsStore()
const route = useRoute()

// /ja/、/ko/ 這類簡寫的語言網址：伺服器已經給了對的語言版本，這裡把簡寫拿掉就好
const [first, ...rest] = String(route.params.path || '').split('/')
if (/^(en|ja|ja-jp|ko|ko-kr|zh-cn|zh-hans)$/i.test(first)) {
  useRouter().replace(`/${rest.join('/')}`)
}

// 不存在的網址不要被搜尋引擎收錄
const robots = document.createElement('meta')
robots.name = 'robots'
robots.content = 'noindex'
document.head.appendChild(robots)
onBeforeUnmount(() => robots.remove())
</script>

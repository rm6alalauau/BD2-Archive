<template>
  <v-dialog
    v-model="showReminder"
    max-width="400"
    persistent
    scroll-strategy="none"
    scrim="#000000"
    :transition="false"
    class="daily-checkin-dialog"
  >
    <v-card
      prepend-icon="mdi-calendar-check"
      :title="t('dailyCheckin.title')"
      rounded="xl"
    >
      <template v-slot:prepend>
        <v-avatar color="primary" class="mr-3">
          <v-icon color="white">mdi-calendar-check</v-icon>
        </v-avatar>
      </template>

      <template v-slot:subtitle>
        {{ t('dailyCheckin.currentDate', { date: currentDate }) }}
      </template>

      <v-card-text class="pb-4">
        <p class="text-body-1 mb-4">
          {{ t('dailyCheckin.description') }}
        </p>
        
        <!-- 顯示時間 -->
        <div>
          <div class="text-caption text-medium-emphasis">
            {{ t('dailyCheckin.timeRemaining') }}
          </div>
          <div class="text-body-2 text-high-emphasis">
            {{ formatTimeRemaining() }}
          </div>
        </div>
      </v-card-text>

      <!-- 使用 v-card-actions 進行標準按鈕佈局 -->
      <v-card-actions class="px-6 pb-4 reminder-actions">
        <!-- "稍後提醒" 作為最低優先級，使用 text button，放在最左邊 -->
        <v-btn
          variant="text"
          data-back-close
          @click="dismissReminder"
        >
          {{ t('dailyCheckin.remindLater') }}
        </v-btn>
        
        <v-spacer></v-spacer>
        
        <!-- "已完成" 作為中等優先級，使用 tonal button -->
        <v-btn
          variant="tonal"
          @click="markAsCompleted"
          class="mr-2"
        >
          {{ t('dailyCheckin.completed') }}
        </v-btn>
        
        <!-- "前往" 作為最高優先級，使用 elevated button -->
        <v-btn
          color="primary"
          variant="elevated"
          @click="openWebshop"
        >
          {{ t('dailyCheckin.goToWebshop') }}
        </v-btn>
      </v-card-actions>

      <!-- 從 Android 主畫面開啟時的 WebShop 登入提示 -->
      <div
        v-if="showInstalledAppHint"
        class="px-6 pb-4 mt-n2 text-caption text-medium-emphasis"
        style="text-wrap: balance; word-break: keep-all; overflow-wrap: anywhere"
      >
        {{ t('webshopHint.installedApp') }}
      </div>
    </v-card>
  </v-dialog>
</template>

<script>
import { useSettingsStore } from '@/stores/settings'
import { isAndroidInstalledApp } from '@/utils/installedApp'

export default {
  name: 'DailyCheckinReminder',
  
  data() {
    return {
      showReminder: false,
      settingsStore: useSettingsStore(),
      
      now: Date.now()
    }
  },
  
  computed: {
    // 從 Android 主畫面開啟時，提示先用 Chrome 登入 WebShop
    showInstalledAppHint() {
      return isAndroidInstalledApp()
    },

    // 翻譯函數
    t() {
      return (key, params) => {
        return this.settingsStore.t(key, null, params)
      }
    },

    // 根據語言返回對應的 WebShop URL
    webshopUrl() {
      const langPathMap = {
        'en': 'en-US',
        'ko-KR': 'ko-KR',
        'ja-JP': 'ja-JP',
        'zh-Hans-CN': 'CS',
        'zh-Hant-TW': 'CT'
      }
      const langPath = langPathMap[this.settingsStore.selectedLanguage] || 'en-US'
      return `https://webshop.browndust2.global/${langPath}/`
    },
    
    // 獲取當前日期
    currentDate() {
      return new Date(this.now).toLocaleDateString(this.settingsStore.selectedLanguage, {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    },

    // 今日的唯一標識符。遊戲在台灣時間早上 8 點（UTC 0 點）換日，所以用 UTC 日期，
    // 不然半夜按了「已完成」，早上 8 點重置後就不會再提醒
    todayKey() {
      return `daily_checkin_${new Date(this.now).toISOString().slice(0, 10).replaceAll('-', '_')}`
    },

    // 是否應該顯示提醒
    shouldShowReminder() {
      // 檢查設定是否開啟
      if (!this.settingsStore.dailyCheckinReminderEnabled) {
        return false
      }
      
      const dailyStatus = this.settingsStore.dailyCheckinStatus || {}
      const todayStatus = dailyStatus[this.todayKey]
      
      // 檢查是否已完成
      if (todayStatus?.completed) {
        return false
      }
      
      // 檢查是否在暫時關閉期間
      if (todayStatus?.dismissedUntil && this.now < todayStatus.dismissedUntil) {
        return false
      }
      
      return true
    }
  },
  
  mounted() {
    this.checkAndShowReminder()
    
    // 每分鐘檢查一次是否需要顯示提醒
    this.reminderInterval = setInterval(() => {
      this.checkAndShowReminder()
    }, 60000)
  },
  
  beforeUnmount() {
    if (this.reminderInterval) {
      clearInterval(this.reminderInterval)
    }
  },
  
  methods: {
    // 檢查並顯示提醒
    checkAndShowReminder() {
      this.now = Date.now()
      if (this.shouldShowReminder && !this.showReminder) {
        // 延遲2秒顯示，讓頁面先載入完成
        setTimeout(() => {
          this.showReminder = true
        }, 2000)
      }
    },
    
    // 格式化剩餘時間
    formatTimeRemaining() {
      // 到下一個 UTC 0 點（台灣早上 8 點）還有多久
      const timeDiff = 24 * 60 * 60 * 1000 - (this.now % (24 * 60 * 60 * 1000))
      
      const hours = Math.floor(timeDiff / (1000 * 60 * 60))
      const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60))
      
      if (hours > 0) {
        return this.t('dailyCheckin.timeRemainingHours', { hours, minutes })
      } else {
        return this.t('dailyCheckin.timeRemainingMinutes', { minutes })
      }
    },
    
    // 開啟網路商店
    openWebshop() {
      window.open(this.webshopUrl, '_blank', 'noopener,noreferrer')
      this.markAsCompleted()
    },
    
    // 標記為已完成
    markAsCompleted() {
      if (!this.todayKey) return
      
      this.updateDailyStatus({
        completed: true,
        completedAt: new Date().getTime()
      })
      this.showReminder = false
    },
    
    // 暫時關閉提醒（4小時後重新顯示）
    dismissReminder() {
      if (!this.todayKey) return
      
      const dismissUntil = new Date().getTime() + (4 * 60 * 60 * 1000)
      this.updateDailyStatus({
        dismissedUntil: dismissUntil
      })
      this.showReminder = false
    },
    
    // 更新每日狀態
    updateDailyStatus(status) {
      const currentStatus = this.settingsStore.dailyCheckinStatus || {}
      const updatedStatus = {
        ...currentStatus,
        [this.todayKey]: {
          ...currentStatus[this.todayKey],
          ...status
        }
      }
      
      this.settingsStore.updateDailyCheckinStatus(updatedStatus)
    }
  }
}
</script>

<style scoped>
/* 響應式設計 */
@media (max-width: 480px) {
  .daily-checkin-dialog :deep(.v-dialog) {
    margin: 24px;
  }
}

/* 手機放不下三個按鈕時換行，不要被切掉 */
@media (max-width: 480px) {
  .reminder-actions {
    flex-wrap: wrap;
  }

  .reminder-actions .v-spacer {
    display: none;
  }

  .reminder-actions .v-btn {
    flex: 1 1 auto;
    margin: 0 !important;
  }
}
</style> 
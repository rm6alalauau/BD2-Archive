<template>
  <div class="event-list-container">
    <div class="d-flex align-center justify-space-between mb-3 px-1">
      <div class="text-subtitle-1 font-weight-bold">{{ t('events.currentEvents') }}</div>
    </div>
    
    <div class="event-items">
      <div v-for="event in activeEvents" :key="event.id" class="event-item mb-2">
        <v-card
          :color="getEventColors(event.type).light"
          class="event-card rounded-pill px-4 py-2"
          flat
        >
          <div class="d-flex align-center justify-space-between">
            <div class="event-title text-truncate mr-2">
              {{ getEventTitle(event, settingsStore.selectedLanguage) }}
            </div>
            <v-chip
              size="x-small"
              variant="flat"
              :color="getEventColors(event.type).badge"
              class="time-badge px-2 flex-shrink-0"
            >
              {{ formatRemaining(event, t, now) }}
            </v-chip>
          </div>
        </v-card>
      </div>
      
      <!-- 載入中、載入失敗、沒有活動 -->
      <div v-if="activeEvents.length === 0" class="text-center py-4 text-medium-emphasis">
        <v-progress-circular v-if="isLoading" indeterminate color="primary"></v-progress-circular>
        <template v-else-if="appStore.status.events.error">
          <p class="mb-3">{{ t('events.loadFailed') }}</p>
          <v-btn size="small" variant="tonal" color="primary" @click="appStore.fetchGameEvents(true)">
            {{ t('common.retry') }}
          </v-btn>
        </template>
        <template v-else>{{ t('events.noActiveEvents') }}</template>
      </div>
    </div>

    <!-- 查看更多按鈕 -->
    <div class="mt-4 px-1">
      <v-btn
        block
        variant="flat"
        color="primary"
        class="rounded-lg view-all-btn"
        prepend-icon="mdi-calendar-clock"
        append-icon="mdi-chevron-right"
        @click="$router.push('/events')"
      >
        {{ t('events.viewAllSchedule') }}
      </v-btn>
    </div>
  </div>
</template>

<script>
import { useSettingsStore } from '@/stores/settings'
import { useAppStore } from '@/stores/app'
import {
  EVENT_CATEGORIES,
  formatRemaining,
  getEventCategory,
  getEventColors,
  getEventTitle,
} from '@/utils/gameEvents'

export default {
  name: 'EventList',
  data() {
    return {
      settingsStore: useSettingsStore(),
      appStore: useAppStore(),
      now: Date.now(),
    }
  },
  computed: {
    t() {
      return (key, params) => this.settingsStore.t(key, null, params);
    },
    isLoading() {
      const { loading, error, fetchedAt } = this.appStore.status.events;
      return loading || (!fetchedAt && !error);
    },
    // 進行中的活動：先照分類（卡池在最前面），同一類裡快結束的排前面
    activeEvents() {
      const order = (event) => EVENT_CATEGORIES.indexOf(getEventCategory(event.type));
      return this.appStore.gameEvents
        .filter((event) =>
          new Date(event.startTime).getTime() <= this.now && new Date(event.endTime).getTime() >= this.now
        )
        .sort((a, b) => order(a) - order(b) || new Date(a.endTime) - new Date(b.endTime));
    }
  },
  mounted() {
    this.appStore.fetchGameEvents();
    this.timer = setInterval(() => { this.now = Date.now(); }, 60000);
  },
  beforeUnmount() {
    clearInterval(this.timer);
  },
  methods: { formatRemaining, getEventColors, getEventTitle }
}
</script>

<style scoped>
.event-list-container {
  height: 300px;
  display: flex;
  flex-direction: column;
}

.event-items {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden; /* Hide horizontal scrollbar */
  padding-right: 4px; /* Space for scrollbar */
}

.event-items::-webkit-scrollbar {
  width: 6px;
}

.event-items::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
}

.event-items::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 3px;
}

.event-items::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
}

.event-items::-webkit-scrollbar-button {
  display: none;
}

.event-card {
  transition: transform 0.2s;
  color: #333 !important; /* Ensure text is dark on light bars */
}

.event-card:hover {
  transform: translateX(4px);
}

.event-title {
  font-weight: 500;
  font-size: 0.9rem;
}

.time-badge {
  font-weight: bold;
  opacity: 0.9;
}

.view-all-btn {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  text-transform: none;
  letter-spacing: 0.5px;
}
</style>

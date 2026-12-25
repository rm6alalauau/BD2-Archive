<template>
  <div class="events-page d-flex flex-column">
    <!-- 篩選與控制列 -->
    <div class="events-toolbar d-flex flex-wrap align-center px-4 py-2 bg-surface elevation-1 position-relative border-b">
      <div class="filter-section d-flex flex-wrap flex-grow-1">
        <v-chip
          v-for="category in availableCategories"
          :key="category"
          :color="getEventColors(category).bar"
          :variant="selectedFilters.includes(category) ? 'flat' : 'outlined'"
          :aria-pressed="selectedFilters.includes(category)"
          label
          size="small"
          class="filter-chip justify-center"
          @click="toggleFilter(category)"
        >
          {{ t(`events.filter_${category}`) }}
        </v-chip>
      </div>

      <div class="controls-section d-flex align-center flex-shrink-0 ml-auto">
        <v-checkbox
          v-model="useLocalTime"
          :label="t('events.useLocalTime')"
          :title="useLocalTime ? t('events.localTime') : t('events.serverTime')"
          hide-details
          density="compact"
          class="mr-3"
        ></v-checkbox>
        <v-checkbox
          v-model="showEndedEvents"
          :label="t('events.showEndedEvents')"
          hide-details
          density="compact"
        ></v-checkbox>
        <v-btn
          icon
          variant="text"
          :color="sortDescending ? 'primary' : ''"
          :title="t('events.sort_reverse')"
          :aria-label="t('events.sort_reverse')"
          class="ml-2"
          @click="sortDescending = !sortDescending"
        >
          <v-icon>{{ sortDescending ? 'mdi-sort-clock-ascending-outline' : 'mdi-sort-clock-descending-outline' }}</v-icon>
        </v-btn>
        <v-btn
          icon
          variant="text"
          :title="t('events.goToday')"
          :aria-label="t('events.goToday')"
          @click="scrollToNow"
        >
          <v-icon>mdi-calendar-today</v-icon>
        </v-btn>
      </div>
    </div>

    <!-- 時間軸 -->
    <div class="gantt-wrapper position-relative flex-grow-1 px-4 px-md-8 mx-md-4 mb-4">
      <div v-if="filteredEvents.length === 0" class="d-flex flex-column align-center justify-center h-100">
        <v-progress-circular v-if="isLoading" indeterminate></v-progress-circular>
        <template v-else-if="appStore.status.events.error">
          <p class="mb-3">{{ t('events.loadFailed') }}</p>
          <v-btn variant="tonal" color="primary" @click="appStore.fetchGameEvents(true)">
            {{ t('common.retry') }}
          </v-btn>
        </template>
        <template v-else>{{ t('events.noActiveEvents') }}</template>
      </div>

      <div
        v-else
        ref="scrollContainer"
        class="gantt-scroll-container"
        @wheel="handleWheel"
      >
        <!-- 日期 -->
        <div class="timeline-header" :style="{ width: totalWidth + 'px' }">
          <div
            v-for="tick in timeTicks"
            :key="tick.timestamp"
            class="time-tick-label"
            :style="{ left: tick.left + 'px' }"
          >
            {{ tick.label }}
          </div>
          <div class="current-time-label" :style="{ left: currentTimeOffset + 'px' }">
            {{ nowLabel }}
          </div>
        </div>

        <!-- 格線：用背景畫，每天一條 -->
        <div
          class="grid-lines"
          :style="{
            width: totalWidth + 'px',
            height: trackHeight + 'px',
            backgroundSize: pixelsPerDay + 'px 100%'
          }"
        ></div>

        <!-- 現在時間 -->
        <div
          class="current-time-line"
          :style="{ left: currentTimeOffset + 'px', height: trackHeight + 'px' }"
        ></div>

        <!-- 活動 -->
        <div
          class="events-track-container"
          :style="{ width: totalWidth + 'px', height: trackHeight + 'px' }"
        >
          <div
            v-for="(event, index) in filteredEvents"
            :key="event.id"
            class="event-wrapper"
            :style="{
              top: (index * eventRowHeight + 10) + 'px',
              left: getEventLeft(event) + 'px',
              width: getEventWidth(event) + 'px',
              height: (eventRowHeight - 10) + 'px'
            }"
          >
            <v-tooltip location="top" activator="parent">
              <span>{{ getEventTitle(event, settingsStore.selectedLanguage) }}</span>
              <br/>
              <span class="text-caption">{{ formatRange(event) }}</span>
            </v-tooltip>

            <div class="event-visual" :style="{ backgroundColor: getBarColor(event) }">
              <div class="event-progress" :style="{ width: getEventProgress(event) + '%' }"></div>
            </div>

            <!-- 標題會跟著捲動停在畫面左邊 -->
            <div class="event-content-container">
              <div class="sticky-content">
                <span class="event-title text-caption font-weight-bold text-white">
                  {{ getEventTitle(event, settingsStore.selectedLanguage) }}
                </span>
                <v-chip
                  size="x-small"
                  color="white"
                  variant="elevated"
                  class="ml-2 font-weight-bold text-black flex-shrink-0"
                >
                  {{ getTimeText(event) }}
                </v-chip>
              </div>
            </div>
          </div>
        </div>
      </div>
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
  isLongTerm,
} from '@/utils/gameEvents'

const HOUR_MS = 60 * 60 * 1000
const DAY_MS = 24 * HOUR_MS
const PIXELS_PER_HOUR = 5
const PADDING_DAYS = 2 // 前後多留幾天
const SERVER_TIME_ZONE = 'Asia/Taipei' // 伺服器時間 UTC+8

export default {
  name: 'EventsPage',
  data() {
    return {
      settingsStore: useSettingsStore(),
      appStore: useAppStore(),
      useLocalTime: true,
      showEndedEvents: false,
      sortDescending: false, // 預設快結束的排前面
      now: Date.now(),
      eventRowHeight: 50,
      pixelsPerDay: 24 * PIXELS_PER_HOUR,
      selectedFilters: [...EVENT_CATEGORIES],
      viewportWidth: window.innerWidth,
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
    eventsInRange() {
      return this.showEndedEvents
        ? this.appStore.gameEvents
        : this.appStore.gameEvents.filter((event) => this.endOf(event) >= this.now);
    },
    // 只列出目前真的有活動的分類
    availableCategories() {
      const present = new Set(this.eventsInRange.map((event) => getEventCategory(event.type)));
      return EVENT_CATEGORIES.filter((category) => present.has(category));
    },
    filteredEvents() {
      const order = (event) => EVENT_CATEGORIES.indexOf(getEventCategory(event.type));
      const direction = this.sortDescending ? -1 : 1;
      return this.eventsInRange
        .filter((event) => this.selectedFilters.includes(getEventCategory(event.type)))
        .sort((a, b) => order(a) - order(b) || (this.endOf(a) - this.endOf(b)) * direction);
    },
    // 時間軸從最早的活動開始，到最晚結束的為止；長期開放的不算，不然會拉到好幾十年後
    timelineStart() {
      const earliest = Math.min(this.now, ...this.filteredEvents.map((event) => this.startOf(event)));
      return this.startOfDay(earliest - PADDING_DAYS * DAY_MS);
    },
    timelineEnd() {
      const ends = this.filteredEvents.filter((event) => !isLongTerm(event, this.now)).map((event) => this.endOf(event));
      const starts = this.filteredEvents.map((event) => this.startOf(event));
      const latest = Math.max(this.now, ...ends, ...starts);
      return this.startOfDay(latest + (PADDING_DAYS + 1) * DAY_MS);
    },
    totalWidth() {
      return Math.max(this.viewportWidth, this.toPixels(this.timelineEnd));
    },
    trackHeight() {
      return Math.max(400, this.filteredEvents.length * this.eventRowHeight + 20);
    },
    currentTimeOffset() {
      return this.toPixels(this.now);
    },
    timeTicks() {
      const ticks = [];
      const count = Math.floor(this.totalWidth / this.pixelsPerDay);
      for (let i = 0; i <= count; i++) {
        const timestamp = this.timelineStart + i * DAY_MS;
        ticks.push({
          timestamp,
          left: i * this.pixelsPerDay,
          label: this.format(timestamp, { month: 'numeric', day: 'numeric' }),
        });
      }
      return ticks;
    },
    nowLabel() {
      return this.format(this.now, { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false });
    },
  },
  watch: {
    showEndedEvents: 'scrollToNow',
    // 資料到了才有時間軸可以捲
    'appStore.gameEvents': 'scrollToNow',
    selectedFilters: {
      deep: true,
      handler(value) {
        // 記「關掉哪些」，以後多了新分類才不會被舊設定藏起來
        localStorage.setItem('events_hidden_filters', JSON.stringify(EVENT_CATEGORIES.filter((c) => !value.includes(c))));
      },
    },
  },
  mounted() {
    this.loadFilters();
    this.appStore.fetchGameEvents();
    this.scrollToNow();
    this.timer = setInterval(() => { this.now = Date.now(); }, 60000);
    window.addEventListener('resize', this.handleResize);
  },
  beforeUnmount() {
    clearInterval(this.timer);
    window.removeEventListener('resize', this.handleResize);
  },
  methods: {
    getEventColors,
    getEventTitle,
    startOf: (event) => new Date(event.startTime).getTime(),
    endOf: (event) => new Date(event.endTime).getTime(),

    loadFilters() {
      try {
        // 舊版記的是「打開哪些」，換算一次就好
        const old = JSON.parse(localStorage.getItem('events_filters') || 'null');
        const hidden = JSON.parse(localStorage.getItem('events_hidden_filters') || 'null')
          ?? (Array.isArray(old) ? ['banner', 'event', 'abyss', 'season'].filter((c) => !old.includes(c)) : []);
        this.selectedFilters = EVENT_CATEGORIES.filter((category) => !hidden.includes(category));
        localStorage.removeItem('events_filters');
      } catch (error) {
        console.error('讀取活動篩選設定失敗:', error);
      }
    },
    toggleFilter(category) {
      this.selectedFilters = this.selectedFilters.includes(category)
        ? this.selectedFilters.filter((value) => value !== category)
        : [...this.selectedFilters, category];
    },

    // 依照「使用本機時間」決定用哪個時區顯示
    format(time, options) {
      return new Intl.DateTimeFormat(this.settingsStore.selectedLanguage, {
        ...options,
        ...(this.useLocalTime ? {} : { timeZone: SERVER_TIME_ZONE }),
      }).format(time);
    },
    startOfDay(time) {
      const offset = this.useLocalTime ? -new Date(time).getTimezoneOffset() * 60 * 1000 : 8 * HOUR_MS;
      return Math.floor((time + offset) / DAY_MS) * DAY_MS - offset;
    },
    toPixels(time) {
      return ((time - this.timelineStart) / HOUR_MS) * PIXELS_PER_HOUR;
    },

    getEventLeft(event) {
      return this.toPixels(this.startOf(event));
    },
    getEventWidth(event) {
      const end = isLongTerm(event, this.now) ? this.timelineEnd : this.endOf(event);
      return this.toPixels(end) - this.getEventLeft(event);
    },
    getEventProgress(event) {
      const start = this.startOf(event);
      const end = isLongTerm(event, this.now) ? this.timelineEnd : this.endOf(event);
      return Math.min(100, Math.max(0, ((this.now - start) / (end - start)) * 100));
    },
    getBarColor(event) {
      return this.endOf(event) < this.now ? '#616161' : getEventColors(event.type).bar;
    },
    getTimeText(event) {
      if (this.startOf(event) > this.now) {
        return this.t('events.startsIn', { date: this.format(this.startOf(event), { month: 'numeric', day: 'numeric' }) });
      }
      return formatRemaining(event, this.t, this.now);
    },
    formatRange(event) {
      const options = { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
      const end = isLongTerm(event, this.now) ? this.t('events.permanent') : this.format(this.endOf(event), options);
      return `${this.format(this.startOf(event), options)} ~ ${end}`;
    },

    // 滾輪：清單比畫面高就上下捲；已經看得到全部（或滑鼠停在日期列）時改成左右捲
    handleWheel(event) {
      const el = this.$refs.scrollContainer;
      if (!el || event.shiftKey || event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const overHeader = event.target.closest('.timeline-header');
      if (!overHeader && el.scrollHeight > el.clientHeight + 1) return;
      event.preventDefault();
      el.scrollLeft += event.deltaY;
    },
    handleResize() {
      // 手機捲動時網址列收放也會觸發 resize，寬度沒變就不要把畫面拉回去
      if (window.innerWidth === this.viewportWidth) return;
      this.viewportWidth = window.innerWidth;
      this.scrollToNow();
    },
    scrollToNow() {
      this.$nextTick(() => {
        const el = this.$refs.scrollContainer;
        if (el) el.scrollLeft = Math.max(0, this.currentTimeOffset - el.clientWidth / 2);
      });
    },
  },
}
</script>

<style scoped>
.events-page {
  /* 扣掉上方 64px 的導覽列 */
  height: calc(100vh - 64px);
  height: calc(100dvh - 64px);
  overflow: hidden;
}

.events-toolbar {
  z-index: 10;
  flex-shrink: 0;
  min-height: 56px;
  border-color: rgba(255, 255, 255, 0.1) !important;
}

.filter-section {
  gap: 8px;
}

.gantt-wrapper {
    min-height: 0;
    overflow: hidden;
    display: flex;
    flex-direction: column;
}

.gantt-scroll-container {
    overflow-x: auto;
    /* Use auto to allow scrollbars if user prefers */
    overflow-y: auto; 
    flex: 1;
    position: relative;
    background-color: #1e1e1e; /* Dark background */
    scrollbar-width: thin;
    scrollbar-color: #555 #1e1e1e;
}

.timeline-header {
    height: 40px;
    background-color: #2c2c2c;
    position: sticky;
    top: 0;
    z-index: 5;
    border-bottom: 1px solid #444;
}

.time-tick-label {
    position: absolute;
    top: 8px;
    transform: translateX(-50%);
    font-size: 0.75rem;
    color: #aaa;
    white-space: nowrap;
}

.grid-lines {
    position: absolute;
    top: 40px; /* 日期列下面 */
    left: 0;
    pointer-events: none;
    z-index: 0;
    background-image: linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
}

.current-time-line {
    position: absolute;
    top: 40px;
    width: 2px;
    background-color: #ef5350; /* Red line */
    z-index: 1; /* 在長條上面、活動名稱下面 */
    pointer-events: none;
    box-shadow: 0 0 8px rgba(239, 83, 80, 0.6);
}

.current-time-label {
    position: absolute;
    top: 8px; /* 放在日期列，不要蓋到活動名稱 */
    background: #ef5350;
    color: white;
    font-size: 0.7rem;
    padding: 2px 6px;
    border-radius: 4px;
    transform: translateX(-50%);
    white-space: nowrap;
}

.events-track-container {
    position: relative;
}

.event-title {
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.8);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.event-wrapper {
    position: absolute;
    padding: 0;
    border-radius: 6px;
    /* Do NOT overflow hidden here, to allow specific children like shadows or tooltips if needed.
       But for sticky we definitely need it open or structured carefully. 
    */
    cursor: pointer;
    transition: transform 0.2s, box-shadow 0.2s;
    box-shadow: 0 2px 4px rgba(0,0,0,0.3);
}

.event-wrapper:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 8px rgba(0,0,0,0.5);
    z-index: 3;
}

/* 1. Visual Bar (Background & Progress) - Clipped */
.event-visual {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    border-radius: 6px;
    overflow: hidden; /* Clip the progress bar */
    
    background-image: linear-gradient(
        45deg, 
        rgba(255, 255, 255, 0.1) 25%, 
        transparent 25%, 
        transparent 50%, 
        rgba(255, 255, 255, 0.1) 50%, 
        rgba(255, 255, 255, 0.1) 75%, 
        transparent 75%, 
        transparent
    );
    background-size: 20px 20px; 
}

.event-progress {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    background-color: rgba(0, 0, 0, 0.3); /* Darken the passed part */
}

/* 2. Content Container - NOT Clipped, on top */
.event-content-container {
    width: 100%;
    height: 100%;
    position: relative; /* Relative to wrapper */
    pointer-events: none; /* Let clicks pass to wrapper/visual */
    z-index: 2;
    display: block; /* ensure block layout for sticky child */
}

.sticky-content {
    pointer-events: auto; /* Re-enable pointer events for chip/text if needed */
    position: sticky;
    left: 10px;
    display: inline-flex;
    align-items: center;
    height: 100%;
    /* Constrain max width so it doesn't overflow the event bar itself?
       Since it's sticky, if we scroll far right, it sticks to left of viewport.
       We want it to stop when it hits the right edge of the event bar.
       Sticky implementation does this automatically if the parent has width.
       The parent 'event-content-container' matches event width.
    */
    padding: 0 8px;
    max-width: 100%; 
}

@media (max-width: 600px) {
    .filter-section {
        flex: 0 0 100%;
        margin-bottom: 8px;
    }
    .filter-chip {
        flex: 1 1 calc(50% - 8px);
    }
    .controls-section {
        flex: 0 0 100%;
        justify-content: space-between;
    }
    .controls-section :deep(.v-label) {
        font-size: 0.8rem;
        line-height: 1.2;
        letter-spacing: 0;
    }
    .controls-section :deep(.v-btn) {
        width: 36px;
        height: 36px;
    }
}
</style>

<template>
  <v-card rounded="xl" class="report-card">
    <v-card-title class="report-card-title">
      <v-icon class="mr-3" color="primary" size="24">mdi-chart-box</v-icon>
      {{ t('title') }}
    </v-card-title>

    <v-card-text class="report-card-content">
      <SectionState
        v-if="!report"
        :loading="!error"
        :error="error"
        :error-text="t('loadFailed')"
        @retry="load"
      />
      <template v-else>
        <!-- 本月收入和目標 -->
        <div class="totals">
          <div>
            <div class="caption">{{ t('monthlyIncome') }}</div>
            <div class="income">{{ report.income }}</div>
          </div>
          <div class="text-right">
            <div class="caption">{{ t('monthlyGoal') }}</div>
            <div class="goal">{{ report.goal }}</div>
          </div>
        </div>
        <v-progress-linear
          :model-value="report.progress"
          :aria-label="t('monthlyIncome')"
          color="primary"
          bg-color="white"
          bg-opacity="0.1"
          height="8"
          rounded
          class="my-2"
        ></v-progress-linear>
        <p class="caption">{{ t('goalNote', { goal: report.goal }) }}</p>

        <!-- 網站成長基金 -->
        <div class="fund">
          <div>
            <div class="fund-title">{{ t('fund') }}</div>
            <div class="caption">{{ t('fundNote') }}</div>
          </div>
          <div class="fund-amount">{{ report.fund }}</div>
        </div>

        <!-- 收支明細 -->
        <ul class="entries">
          <li v-for="(entry, index) in shownEntries" :key="index" class="entry">
            <div class="entry-text">
              <div class="entry-label">{{ entryLabel(entry) }}</div>
              <div class="entry-detail">{{ [formatDate(entry.date), entry.notes].filter(Boolean).join(' • ') }}</div>
            </div>
            <div :class="['entry-amount', { positive: entry.isIncome }]">
              {{ entry.isIncome ? '+' : '-' }}{{ entry.amount.toFixed(2) }}
            </div>
          </li>
        </ul>
        <v-btn
          v-if="report.entries.length > COLLAPSED_ENTRIES"
          block
          variant="text"
          color="primary"
          @click="expanded = !expanded"
        >
          {{ expanded ? t('collapse') : t('showAll', { count: report.entries.length }) }}
        </v-btn>
      </template>

      <v-btn
        block
        variant="text"
        size="small"
        class="full-report"
        :href="fullReportUrl"
        target="_blank"
        rel="noopener"
        append-icon="mdi-open-in-new"
      >
        {{ t('openFull') }}
      </v-btn>
    </v-card-text>
  </v-card>
</template>

<script>
import { useSettingsStore } from '@/stores/settings'
import { cachedSponsorshipReport, fetchSponsorshipReport } from '@/utils/sponsorship'
import SectionState from './SectionState.vue'

const COLLAPSED_ENTRIES = 10

// Looker Studio 的完整報表，每種語言一頁
const FULL_REPORT_URL = 'https://lookerstudio.google.com/u/0/reporting/f7c2efb0-d1a7-4f3b-8db6-c77af20cdd5a/page/'
const FULL_REPORT_PAGES = {
  'zh-Hant-TW': 'YTdXF',
  'zh-Hans-CN': 'p_7gyadsyjxd',
  en: 'p_zviro8xjxd',
  'ja-JP': 'p_4pc7yqyjxd',
  'ko-KR': 'p_7llixryjxd',
}

// 試算表只有繁體中文的分類，簡體在這裡轉
const SIMPLIFIED_CATEGORIES = { 網站服務: '网站服务', 域名費用: '域名费用' }

export default {
  name: 'SponsorshipReport',
  components: { SectionState },
  data() {
    return {
      COLLAPSED_ENTRIES,
      settingsStore: useSettingsStore(),
      report: cachedSponsorshipReport(),
      error: false,
      expanded: false,
    }
  },
  computed: {
    language() {
      return this.settingsStore.selectedLanguage
    },
    t() {
      return (key, params) => this.settingsStore.t(`about.sponsorshipReport.${key}`, null, params)
    },
    shownEntries() {
      return this.expanded ? this.report.entries : this.report.entries.slice(0, COLLAPSED_ENTRIES)
    },
    fullReportUrl() {
      return FULL_REPORT_URL + (FULL_REPORT_PAGES[this.language] || FULL_REPORT_PAGES['zh-Hant-TW'])
    },
  },
  mounted() {
    this.load()
  },
  methods: {
    async load() {
      this.error = false
      try {
        this.report = await fetchSponsorshipReport()
      } catch (error) {
        console.error('載入贊助報表失敗:', error)
        this.error = true
      }
    },
    // 中文顯示分類，其他語言顯示英文的項目名稱
    entryLabel({ category, item }) {
      if (item === 'Donate') return this.t('donation')
      if (this.language === 'zh-Hant-TW') return category
      if (this.language === 'zh-Hans-CN') return SIMPLIFIED_CATEGORIES[category] || category
      return item
    },
    formatDate(date) {
      const parsed = new Date(`${date}T00:00:00`)
      return Number.isNaN(parsed.getTime()) ? date : parsed.toLocaleDateString(this.language)
    },
  },
}
</script>

<style scoped>
.report-card {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.report-card-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  padding: 24px 24px 16px;
}

.report-card-content {
  padding: 0 24px 16px !important;
}

.caption {
  font-size: 0.8125rem;
  line-height: 18px;
  color: rgba(255, 255, 255, 0.6);
}

.totals {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
}

.income {
  font-size: 1.75rem;
  line-height: 36px;
  font-weight: 700;
  color: #e72857;
}

.goal {
  font-size: 1.25rem;
  line-height: 36px;
  font-weight: 600;
}

.fund {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin: 16px 0 8px;
  padding: 12px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.03);
}

.fund-title {
  font-size: 0.875rem;
  line-height: 20px;
  font-weight: 500;
}

.fund-amount {
  font-size: 1.25rem;
  line-height: 28px;
  font-weight: 600;
}

.entries {
  list-style: none;
  margin: 0;
  padding: 0;
}

.entry {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
}

.entry + .entry {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.entry-text {
  flex: 1;
  min-width: 0;
}

.entry-label {
  font-size: 0.875rem;
  line-height: 20px;
  font-weight: 500;
}

.entry-detail {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.75rem;
  line-height: 16px;
  color: rgba(255, 255, 255, 0.6);
}

.entry-amount {
  flex: none;
  font-size: 0.9375rem;
  line-height: 20px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: rgba(255, 255, 255, 0.7);
}

.entry-amount.positive {
  color: #4caf50;
}

.full-report {
  margin-top: 8px;
  color: rgba(255, 255, 255, 0.6);
}

@media (max-width: 768px) {
  .report-card-title {
    padding: 20px 20px 12px;
    font-size: 1rem;
  }

  .report-card-content {
    padding: 0 20px 12px !important;
  }
}
</style>

// Utilities
import { defineStore } from 'pinia'
import { getApiUrl, customFetch } from '@/plugins/index.js'
import { useSettingsStore } from '@/stores/settings'

// 重試工具函數
const retryFetch = async (url, options = {}, maxRetries = 3, delayMs = 1000) => {
  let lastError;

  // 檢測是否為 iOS 設備
  const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  // iOS 設備使用更保守的重試策略
  const effectiveMaxRetries = isIOSDevice ? 2 : maxRetries; // iOS 減少重試次數
  const effectiveDelay = isIOSDevice ? delayMs * 0.5 : delayMs; // iOS 使用更短的延遲

  for (let attempt = 1; attempt <= effectiveMaxRetries; attempt++) {
    try {

      // 檢查是否為 Google Apps Script URL，使用不同的配置
      const isGoogleAppsScript = url.includes('script.google.com');

      // iOS 設備使用更短的超時
      const timeoutMs = isIOSDevice ? 8000 : 15000;
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

      let fetchOptions;
      if (isGoogleAppsScript) {
        // 對 Google Apps Script 使用最簡單的配置，避免觸發預檢請求
        fetchOptions = {
          ...options,
          signal: controller.signal,
          // iOS 特殊優化
          ...(isIOSDevice && {
            cache: 'no-store',
            mode: 'cors',
            credentials: 'omit',
          }),
        };
      } else {
        // 對其他 API 使用完整配置
        fetchOptions = {
          ...options,
          signal: controller.signal,
          headers: {
            'Content-Type': 'application/json',
            ...options.headers
          },
          // iOS 特殊優化
          ...(isIOSDevice && {
            cache: 'no-store',
            mode: 'cors',
            credentials: 'omit',
          }),
        };
      }

      // 根據 URL 選擇使用 customFetch 或普通 fetch
      const isThebd2pulseApi = url.includes('api.thebd2pulse.com') || url.includes('/api/db2pulse');
      const response = isThebd2pulseApi
        ? await customFetch(url, fetchOptions)
        : await fetch(url, fetchOptions);
      clearTimeout(timeoutId);

      // 檢查回應狀態
      if (response.ok) {
        return response;
      }

      // 5xx 錯誤值得重試，4xx 錯誤通常不值得重試
      if (response.status >= 500 && attempt < effectiveMaxRetries) {
        throw new Error(`Server error ${response.status}, will retry...`);
      } else if (response.status >= 400) {
        throw new Error(`Client error ${response.status}: ${response.statusText}`);
      }

      throw new Error(`HTTP error ${response.status}: ${response.statusText}`);

    } catch (error) {
      lastError = error;

      // 如果是最後一次嘗試，拋出錯誤
      if (attempt === effectiveMaxRetries) {
        throw error;
      }

      // 判斷是否值得重試
      const isRetryableError =
        error.name === 'AbortError' || // 超時
        error.message.includes('Failed to fetch') || // 網路問題
        error.message.includes('NetworkError') || // 網路問題
        error.message.includes('Server error') || // 5xx 錯誤
        error.message.includes('Load failed'); // 載入失敗

      if (!isRetryableError) {
        throw error;
      }

      // 指數退避：每次重試延遲時間加倍，iOS 使用更短的延遲
      const delay = effectiveDelay * Math.pow(2, attempt - 1);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }

  throw lastError;
};

// 論壇 API 配置映射 - 更新為新的統一 API
const FORUM_API_CONFIG = {
  'Bahamut': { name: 'baha', key: 'baha' },
  'NGAList': { name: 'nga', key: 'nga' },
  'PTTList': { name: 'ptt', key: 'ptt' },
  'RedditPosts': { name: 'reddit', key: 'reddit' },
  'XPosts': { name: 'x', key: 'x' }
};

// Naver 使用獨立的 API 端點
const NAVER_API_ENDPOINT = 'https://api.thebd2pulse.com/naver';

// 新的統一論壇 API 端點
const FORUMS_API_ENDPOINT = 'https://api.thebd2pulse.com/forums';

// 5 分鐘內抓過的資料不重抓
const CACHE_MS = 5 * 60 * 1000;

// 正在進行中的請求。同一份資料同時被好幾個元件要求時，大家等同一個請求
const pending = {};

export const useAppStore = defineStore('app', {
  state: () => ({
    // API數據
    apiData: {
      redeem: [],
      baha: [],
      nga: [],
      ptt: [],
      x: [],
      reddit: [],
      naver: [],
      pixiv: [],
      gameEvents: []
    },
    // 每一種資料各自的狀態：loading 載入中、error 上次失敗、fetchedAt 上次成功的時間
    status: {
      forums: { loading: false, error: false, fetchedAt: 0 },
      naver: { loading: false, error: false, fetchedAt: 0 },
      redeem: { loading: false, error: false, fetchedAt: 0 },
      events: { loading: false, error: false, fetchedAt: 0 },
    },
  }),

  actions: {
    // 載入一種資料：進行中就共用同一個請求，還新鮮就直接用，失敗時保留舊資料
    load(name, fetcher, force = false) {
      if (pending[name]) return pending[name];

      const status = this.status[name];
      if (!force && status.fetchedAt && Date.now() - status.fetchedAt < CACHE_MS) {
        return Promise.resolve(true);
      }

      status.loading = true;
      pending[name] = fetcher()
        .then(() => {
          status.error = false;
          status.fetchedAt = Date.now();
          return true;
        })
        .catch((error) => {
          console.error(`載入 ${name} 失敗:`, error);
          status.error = true;
          return false;
        })
        .finally(() => {
          status.loading = false;
          delete pending[name];
        });
      return pending[name];
    },

    // 首頁需要的資料一起抓，哪個先到就先顯示哪個
    async fetchAllData() {
      await Promise.all([
        this.fetchRedeemCodes(),
        this.fetchForumData(),
        this.fetchGameEvents(),
      ]);
    },

    // 遊戲活動
    fetchGameEvents(force = false) {
      return this.load('events', async () => {
        const response = await retryFetch(getApiUrl('https://api.thebd2pulse.com/events'));
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error('活動資料格式不正確');
        this.apiData.gameEvents = data;
      }, force);
    },

    // 獲取意見回饋追蹤數據
    async fetchFeedbackData() {
      try {
        const apiUrl = getApiUrl('https://api.thebd2pulse.com/feedback');
        const response = await retryFetch(apiUrl);
        const data = await response.json();

        // 返回意見回饋數據陣列
        return data || [];

      } catch (error) {
        console.error("Error fetching feedback data:", error);
        return [];
      }
    },

    // 兌換碼
    fetchRedeemCodes(force = false) {
      return this.load('redeem', async () => {
        const response = await retryFetch(getApiUrl('https://api.thebd2pulse.com/redeem'));
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error('兌換碼資料格式不正確');
        this.apiData.redeem = data;
      }, force);
    },

    // 論壇（包含 Pixiv）。Naver 是另一個 API，使用者有選才抓
    async fetchForumData(force = false) {
      const tasks = [
        this.load('forums', async () => {
          const response = await retryFetch(getApiUrl(FORUMS_API_ENDPOINT));
          const data = await response.json();
          if (!data || typeof data !== 'object') throw new Error('論壇資料格式不正確');
          Object.values(FORUM_API_CONFIG).forEach(({ key }) => {
            this.apiData[key] = data[key] || [];
          });
          this.apiData.pixiv = data.pixiv || [];
        }, force),
      ];

      if (useSettingsStore().selectedForums.includes('NaverPosts')) {
        tasks.push(this.fetchNaver(force));
      }

      const results = await Promise.all(tasks);
      return results.every(Boolean);
    },

    fetchNaver(force = false) {
      return this.load('naver', async () => {
        const response = await retryFetch(getApiUrl(NAVER_API_ENDPOINT));
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error('Naver 資料格式不正確');
        this.apiData.naver = data;
      }, force);
    },
  },

  getters: {
    // 兌換碼數據
    redeemCodes: (state) => state.apiData.redeem,
    // 論壇數據
    forumData: (state) => ({
      Bahamut: state.apiData.baha,
      NGAList: state.apiData.nga,
      PTTList: state.apiData.ptt,
      XPosts: state.apiData.x,
      RedditPosts: state.apiData.reddit,
      NaverPosts: state.apiData.naver // Naver 保持獨立
    }),
    // 遊戲活動數據
    gameEvents: (state) => state.apiData.gameEvents,
  }
})

<template>
  <!-- 新聞輪播 -->
  <v-carousel
    v-if="!loading && !error && newsList.length > 0"
    :key="carouselKey"
    height="300"
    show-arrows="hover"
    cycle
    hide-delimiter-background
    ref="carousel"
    class="news-carousel"
  >
    <v-carousel-item v-for="(newsItem, i) in newsList" :key="i">
      <v-card flat tile rounded="xl">
        <a
          :href="newsItem.link"
          target="_blank"
          rel="noopener"
        >
          <div class="custom-image-container">
            <PulseImage
              :src="newsItem.imageUrl"
              :fallbacks="[newsItem.originalImageUrl, getDefaultImageByTag(newsItem.tag)]"
              :alt="newsItem.title"
              :eager="i === 0"
              backdrop
            />

            <!-- 標題和標籤覆蓋層 -->
            <div class="overlay-content">
              <div class="overlay-row">
                <!-- 標籤 -->
                <div
                  v-if="newsItem.tag"
                  class="custom-tag"
                  :style="{ backgroundColor: getTagColor(newsItem.tag) }"
                >
                  {{ getTagText(newsItem.tag) }}
                </div>
                
                <!-- 標題 -->
                <div class="news-title">
                  {{ newsItem.title }}
                </div>
              </div>
            </div>
          </div>
        </a>
      </v-card>
    </v-carousel-item>
  </v-carousel>
  
  <!-- 載入中、載入失敗、沒有新聞 -->
  <div v-else class="news-state">
    <SectionState
      :loading="loading || !lastFetchTime && !error"
      :error="error"
      :error-text="t('news.loadFailed')"
      :empty-text="t('news.noData')"
      @retry="fetchNewsData"
    />
  </div>
</template>

<script>
import { useSettingsStore } from '@/stores/settings'
import PulseImage from './PulseImage.vue'
import SectionState from './SectionState.vue'

export default {
  name: 'NewsCarousel',
  components: { PulseImage, SectionState },
  data() {
    return {
      newsList: [],
      carouselKey: 0,
      loading: false,
      error: false,
      settingsStore: useSettingsStore(),
      lastFetchTime: null,
      cachedData: {},
    };
  },
  computed: {
    // 多語言文字
    t() {
      return (key, params) => this.$t(key, this.settingsStore.selectedLanguage, params);
    }
  },
  mounted() {
    this.fetchNewsData();
  },
  watch: {
    // 監聽語言變化，重新獲取資料
    'settingsStore.selectedLanguage'() {
      this.fetchNewsData();
    }
  },
  methods: {
    // 從 HTML 內容中提取第一個圖片 URL
    extractFirstImageUrl(htmlContent, tag) {
      if (!htmlContent) {
        return this.getDefaultImageByTag(tag);
      }
      
      const imgMatch = htmlContent.match(/<img[^>]+src=["']([^"']+)["'][^>]*>/i);
      return imgMatch ? imgMatch[1] : this.getDefaultImageByTag(tag);
    },
    
    // 根據標籤獲取預設圖片
    getDefaultImageByTag(tag) {
      const baseUrl = 'https://www.browndust2.com/img/news/banner-';
      const tagSuffix = tag || 'notice';
      return `${baseUrl}${tagSuffix}.png`;
    },
    
    // 獲取標籤顏色
    getTagColor(tag) {
      const tagColors = {
        'notice': '#ff5a21',
        'maintenance': '#1258e8',
        'event': '#e72857',
        'dev_note': '#0000EE',
        'package_deal': '#0000EE',
        'issue': '#0000EE',
        'goods': '#0000EE'
      };
      return tagColors[tag] || '#ff5a21';
    },
    
    // 獲取標籤文字
    getTagText(tag) {
      // 沒有翻譯的新標籤就顯示原本的名稱
      const key = `news.tags.${tag}`;
      const text = this.t(key);
      return text === key ? tag : text;
    },
    
    async fetchNewsData() {
      const selectedLanguage = this.settingsStore.selectedLanguage;
      const now = Date.now();
      const cacheKey = selectedLanguage;
      
      // 檢查緩存是否有效（5分鐘內）
      const cacheValid = this.lastFetchTime && 
                        this.cachedData[cacheKey] && 
                        (now - this.lastFetchTime < 5 * 60 * 1000);
      
      if (cacheValid) {
        // 使用緩存數據
        this.newsList = this.cachedData[cacheKey];
        this.loading = false;
        this.error = false;
        this.carouselKey += 1;
        return;
      }
      
      this.loading = true;
      this.error = false;
      
      try {
        // 根據語言選擇對應的API endpoint
        const languageEndpoint = this.getApiEndpoint(selectedLanguage);
        const originalUrl = `https://api.thebd2pulse.com/news/${languageEndpoint}`;
        const apiUrl = this.$getApiUrl ? this.$getApiUrl(originalUrl) : originalUrl;
        
        const response = await this.$customFetch(apiUrl);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // 處理資料：直接使用返回的資料（已經是對應語言）
        const items = data.data || data || [];

        // 過濾、排序、取最新10筆
        const sorted = items
          .filter(item => item.attributes?.createdAt) // 過濾掉沒有時間的
          .sort((a, b) =>
            new Date(b.attributes.createdAt) - new Date(a.attributes.createdAt)
          )
          .slice(0, 10); // 最新的10筆

        // 轉換資料格式以適配輪播組件
        const processedNews = sorted.map((item, index) => {
          // 直接使用 API 返回的優化圖片 URL
          const optimizedImageUrl = item.attributes?.optimizedImageUrl || 
                                   this.extractFirstImageUrl(item.attributes.content || item.attributes.NewContent, item.attributes?.tag || '');
          
          return {
            id: item.id,
            title: item.attributes?.subject || this.t('common.notFound'),
            link: `https://www.browndust2.com/${this.getWebsiteLocale()}/news/view?id=${item.id}`,
            imageUrl: optimizedImageUrl,
            originalImageUrl: item.attributes?.originalImageUrl || optimizedImageUrl, // 保留原始URL作為備用
            createdAt: item.attributes?.createdAt,
            tag: item.attributes?.tag || '',
            publishedAt: item.attributes?.publishedAt,
            locale: selectedLanguage,
          };
        });

        this.cachedData[cacheKey] = processedNews;
        // 載入途中換了語言，就留給新語言那次來更新畫面
        if (selectedLanguage !== this.settingsStore.selectedLanguage) return;

        this.newsList = processedNews;
        this.lastFetchTime = now;

        // 强制重新渲染 v-carousel
        this.carouselKey += 1;
      } catch (error) {
        console.error("Error fetching news data:", error);
        if (selectedLanguage === this.settingsStore.selectedLanguage) this.error = true;
      } finally {
        if (selectedLanguage === this.settingsStore.selectedLanguage) this.loading = false;
      }
    },

    // 根據選擇的語言返回對應的官網地區路徑
    getWebsiteLocale() {
      const localeMap = {
        'zh-Hant-TW': 'zh-tw',
        'zh-Hans-CN': 'zh-tw',
        'en': 'en-us',
        'ja-JP': 'ja-jp',
        'ko-KR': 'ko-kr'
      };
      return localeMap[this.settingsStore.selectedLanguage] || 'zh-tw';
    },

    // 根據選擇的語言返回對應的API endpoint
    getApiEndpoint(language) {
      const endpointMap = {
        'zh-Hant-TW': 'tw',
        'zh-Hans-CN': 'tw',
        'en': 'en',
        'ja-JP': 'jp',
        'ko-KR': 'kr'
      };
      return endpointMap[language] || 'tw';
    },
  },
};
</script>

<style scoped>
.news-carousel {
  height: 300px;
}

.v-carousel-item {
  height: 300px;
}

.v-card {
  height: 100%;
}

.news-state {
  height: 300px;
}

.custom-image-container {
  position: relative;
  height: 300px;
}

/* 覆蓋層內容 */
.overlay-content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 12px 16px;
  z-index: 1;
}

/* 水平排列容器 */
.overlay-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

/* 自定義標籤樣式 */
.custom-tag {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 4px;
  color: white;
  font-size: 12px;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  flex-shrink: 0; /* 防止標籤被壓縮 */
}

/* 新聞標題樣式 */
.news-title {
  font-size: 16px;
  font-weight: bold;
  flex: 1; /* 佔據剩餘空間 */
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0; /* 確保文字省略生效 */
}

/* 隱藏輪播控制按鈕 */
:deep(.v-carousel__controls) {
  display: none !important;
}
</style>

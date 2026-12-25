<template>
  <v-container class="settings-page">
    <v-row justify="center">
      <v-col cols="12" md="8" lg="6">
        <!-- 頁面標題 -->
        <div class="page-header mb-6">
          <h1 class="page-title">{{ t('settings.title') }}</h1>
          <p class="page-subtitle">{{ t('settings.subtitle') }}</p>
        </div>

        <!-- 外觀設定 -->
        <v-card rounded="xl" class="settings-card mb-4">
          <v-card-title class="settings-section-title">
            <v-icon class="mr-3" color="primary">mdi-palette</v-icon>
            {{ t('settings.display.title') }}
          </v-card-title>
          <v-card-text>
            <!-- 尤里模式 -->
            <div class="setting-item">
              <div class="setting-info">
                <div class="setting-label">{{ t('settings.display.yuriMode') }}</div>
                <div class="setting-description">{{ t('settings.display.yuriModeDescription') }}</div>
              </div>
              <v-switch
                v-model="isWalkerModeEnabled"
                @change="toggleWalkerMode"
                color="primary"
                density="compact"
                hide-details
                :aria-label="t('settings.display.yuriMode')"
              ></v-switch>
            </div>
            
            <!-- 字體縮放 -->
            <div class="setting-item">
              <div class="setting-info">
                <div class="setting-label">{{ t('settings.display.fontSize') }}</div>
                <div class="setting-description">{{ t('settings.display.fontSizeDescription') }}</div>
              </div>
              <div class="font-scale-controls">
                <v-btn
                  @click="decreaseFontScale"
                  :disabled="fontScale <= 0.8"
                  icon
                  size="small"
                  variant="outlined"
                  :aria-label="`${t('settings.display.fontSize')} -`"
                >
                  <v-icon>mdi-minus</v-icon>
                </v-btn>
                <span class="font-scale-value">{{ Math.round(fontScale * 100) }}%</span>
                <v-btn
                  @click="increaseFontScale"
                  :disabled="fontScale >= 1.3"
                  icon
                  size="small"
                  variant="outlined"
                  :aria-label="`${t('settings.display.fontSize')} +`"
                >
                  <v-icon>mdi-plus</v-icon>
                </v-btn>
              </div>
            </div>

            <!-- 網站圖示選擇 -->
            <div class="setting-item">
              <div class="setting-info">
                <div class="setting-label">{{ t('settings.display.websiteIcon') }}</div>
                <div class="setting-description">{{ t('settings.display.websiteIconDescription') }}</div>
              </div>
              <div class="icon-pager">
                <v-btn
                  icon="mdi-chevron-left"
                  size="small"
                  variant="text"
                  :disabled="currentIconPage === 0"
                  :aria-label="t('common.previous')"
                  @click="currentIconPage--"
                ></v-btn>
                <span :aria-label="`${t('settings.display.iconPage')} ${currentIconPage + 1} / ${totalIconPages}`">
                  {{ currentIconPage + 1 }} / {{ totalIconPages }}
                </span>
                <v-btn
                  icon="mdi-chevron-right"
                  size="small"
                  variant="text"
                  :disabled="currentIconPage >= totalIconPages - 1"
                  :aria-label="t('common.next')"
                  @click="currentIconPage++"
                ></v-btn>
              </div>
            </div>
            <div class="icon-grid">
              <button
                v-for="icon in currentPageIcons"
                :key="icon.id"
                type="button"
                :class="['icon-option', { selected: settingsStore.selectedIcon === icon.id }]"
                :aria-label="`${t('settings.display.websiteIcon')} ${icon.id}`"
                :aria-pressed="settingsStore.selectedIcon === icon.id"
                @click="onSelectIcon(icon.id)"
              >
                <img :src="icon.path" alt="" />
                <v-icon v-if="settingsStore.selectedIcon === icon.id" class="icon-check" size="18">
                  mdi-check-circle
                </v-icon>
                <span v-else-if="isNewIcon(icon.id)" class="icon-new">NEW</span>
              </button>
            </div>
          </v-card-text>
        </v-card>

        <!-- 通知設定 -->
        <v-card rounded="xl" class="settings-card mb-4">
          <v-card-title class="settings-section-title">
            <v-icon class="mr-3" color="primary">mdi-bell-outline</v-icon>
            {{ t('settings.notifications.title') }}
          </v-card-title>
          <v-card-text>
            <div class="setting-item">
              <div class="setting-info">
                <div class="setting-label">{{ t('settings.contentSettings.pushNotifications') }}</div>
                <div class="setting-description">{{ pushDescription }}</div>
              </div>
              <!-- iOS 還沒加入主畫面時，左邊的說明會教怎麼做，不用再放一個按不了的按鈕 -->
              <div v-if="notificationsStore.supportMessage !== 'ios_need_pwa'">
                <v-btn
                  v-if="!notificationsSupported"
                  disabled
                  variant="outlined"
                  size="small"
                >
                  {{ unsupportedText }}
                </v-btn>
                <v-btn
                  v-else-if="permissionState !== 'granted'"
                  color="primary"
                  variant="flat"
                  size="small"
                  @click="enableNotifications"
                >
                  {{ requestPermissionText }}
                </v-btn>
                <div v-else class="d-flex align-center" style="gap: 16px;">
                  <v-switch
                    :model-value="notificationsStore.isSubscribed"
                    :loading="isTogglingSubscription"
                    color="primary"
                    density="compact"
                    hide-details
                    :aria-label="t('settings.contentSettings.pushNotifications')"
                    @update:model-value="handleSubscriptionToggle"
                  ></v-switch>
                  <v-btn
                    v-if="notificationsStore.isSubscribed"
                    variant="outlined"
                    size="small"
                    :loading="isTestingNotification"
                    @click="testNotification"
                  >
                    {{ testNotificationText }}
                  </v-btn>
                </div>
              </div>
            </div>
          </v-card-text>
        </v-card>

        <!-- 內容設定 -->
        <v-card rounded="xl" class="settings-card mb-4">
          <v-card-title class="settings-section-title">
            <v-icon class="mr-3" color="primary">mdi-filter</v-icon>
            {{ t('settings.contentSettings.title') }}
          </v-card-title>
          <v-card-text>
            <!-- R18 內容顯示 -->
            <div class="setting-item">
              <div class="setting-info">
                <div class="setting-label">{{ t('settings.contentSettings.r18Content') }}</div>
                <div class="setting-description">{{ t('settings.contentSettings.r18Description') }}</div>
              </div>
              <v-switch
                v-model="showR18Content"
                color="primary"
                density="compact"
                hide-details
                :aria-label="t('settings.contentSettings.r18Content')"
              ></v-switch>
            </div>

            <!-- AI 內容顯示 -->
            <div class="setting-item">
              <div class="setting-info">
                <div class="setting-label">{{ t('settings.contentSettings.aiContent') }}</div>
                <div class="setting-description">{{ t('settings.contentSettings.aiDescription') }}</div>
              </div>
              <v-switch
                v-model="showAIContent"
                color="primary"
                density="compact"
                hide-details
                :aria-label="t('settings.contentSettings.aiContent')"
              ></v-switch>
            </div>

            <!-- 每日簽到提醒 -->
            <div class="setting-item">
              <div class="setting-info">
                <div class="setting-label">{{ t('settings.contentSettings.dailyCheckinReminder') }}</div>
                <div class="setting-description">{{ t('settings.contentSettings.dailyCheckinReminderDescription') }}</div>
              </div>
              <v-switch
                v-model="dailyCheckinReminder"
                color="primary"
                density="compact"
                hide-details
                :aria-label="t('settings.contentSettings.dailyCheckinReminder')"
              ></v-switch>
            </div>

            <!-- 桌寵小幫手推廣 (BD2 Assistant) -->
            <div class="setting-item assistant-item">
              <div class="setting-info w-100 mb-2">
                <div class="setting-label d-flex align-center">
                  <v-icon color="primary" class="mr-2" size="20">mdi-puzzle-outline</v-icon>
                  {{ t('settings.contentSettings.assistantTitle') }}
                </div>
                <div class="setting-description mt-1">{{ t('settings.contentSettings.assistantDesc') }}</div>
              </div>
              <div class="d-flex flex-wrap gap-2 w-100 mt-1">
                <v-btn
                  href="https://chromewebstore.google.com/detail/oehoeoilhngfbkblpbflljckfphdgphg"
                  target="_blank"
                  color="primary"
                  variant="tonal"
                  size="small"
                  rounded="lg"
                  class="mr-2 mb-2"
                >
                  <v-icon start size="16">mdi-google-chrome</v-icon>
                  Chrome
                </v-btn>
                <v-btn
                  href="https://microsoftedge.microsoft.com/addons/detail/bd2-assistant/famjnidglcmgfleijneljeobkipndkaf"
                  target="_blank"
                  color="primary"
                  variant="tonal"
                  size="small"
                  rounded="lg"
                  class="mr-2 mb-2"
                >
                  <v-icon start size="16">mdi-microsoft-edge</v-icon>
                  Edge
                </v-btn>
                <v-btn
                  href="https://github.com/rm6alalauau/BD2-Assistant"
                  target="_blank"
                  color="primary"
                  variant="tonal"
                  size="small"
                  rounded="lg"
                  class="mr-2 mb-2"
                >
                  <v-icon start size="16">mdi-github</v-icon>
                  GitHub
                </v-btn>
                <v-btn
                  @click="showAssistantSecurityDialog = true"
                  variant="text"
                  size="small"
                  rounded="lg"
                  class="mb-2"
                >
                  <v-icon start size="16">mdi-shield-check-outline</v-icon>
                  {{ t('settings.contentSettings.assistantSecurity') }}
                </v-btn>
              </div>
            </div>

            <!-- 贊助支持（開啟 R18 時顯示） -->
            <div v-if="showR18Content" class="mt-4">
              <v-divider class="mb-4"></v-divider>
              
              <!-- 多語系贊助感謝訊息 -->
              <v-alert
                color="primary"
                variant="tonal"
                rounded="lg"
                icon="mdi-hand-heart"
                class="mb-4"
              >
                <div class="text-body-2">
                  <strong>{{ t('settings.supportTitle') }}</strong>
                </div>
                <div class="text-body-2 mt-2" v-for="(line, idx) in supportContentLines" :key="idx">
                  {{ line }}
                </div>
              </v-alert>

              <!-- 贊助按鈕 -->
              <div class="donate-buttons">
                <v-row>
                  <v-col cols="12" sm="6">
                    <v-btn
                      color="primary"
                      variant="flat"
                      size="large"
                      rounded="lg"
                      block
                      @click="openKofi"
                      class="donate-btn"
                    >
                      <v-icon class="mr-2">mdi-coffee</v-icon>
                      {{ getKofiButtonText() }}
                    </v-btn>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-btn
                      color="secondary"
                      variant="flat"
                      size="large"
                      rounded="lg"
                      block
                      @click="openGank"
                      class="donate-btn"
                    >
                      <v-icon class="mr-2">mdi-gift</v-icon>
                      {{ getGankButtonText() }}
                    </v-btn>
                  </v-col>
                </v-row>
              </div>
            </div>

            <v-divider class="mt-5"></v-divider>

            <!-- 論壇顯示設定 -->
            <div class="setting-item">
              <div class="setting-info">
                <div class="setting-label">{{ t('settings.forumSettings.title') }}</div>
                <div class="setting-description">{{ t('settings.forumSettings.description') }}</div>
              </div>
            </div>
            
            <div class="forum-checkboxes mt-3">
              <v-checkbox
                v-for="forum in forumOptions"
                :key="forum.value"
                v-model="selectedForums"
                :value="forum.value"
                :label="forum.label"
                :disabled="selectedForums.length === 1 && selectedForums.includes(forum.value)"
                color="primary"
                density="compact"
                hide-details
              ></v-checkbox>
            </div>
            
            <v-alert
              v-if="selectedForums.length === 1"
              type="info"
              variant="tonal"
              class="mt-3"
              density="compact"
            >
              {{ t('settings.forumSettings.minRequired') }}
            </v-alert>
          </v-card-text>
        </v-card>

        <!-- 資料管理 -->
        <v-card rounded="xl" class="settings-card mb-4">
          <v-card-title class="settings-section-title">
            <v-icon class="mr-3" color="primary">mdi-database</v-icon>
            {{ t('settings.dataManagement.title') }}
          </v-card-title>
          <v-card-text>
            <!-- 清除使用者資料 -->
            <div class="setting-item">
              <div class="setting-info">
                <div class="setting-label">{{ t('settings.dataManagement.clearUserData') }}</div>
                <div class="setting-description">{{ t('settings.dataManagement.clearDescription') }}</div>
              </div>
              <v-btn
                @click="showClearDataDialog = true"
                color="warning"
                variant="outlined"
                size="small"
              >
                <v-icon class="mr-2">mdi-delete-sweep</v-icon>
                {{ t('settings.dataManagement.clearButton') }}
              </v-btn>
            </div>
          </v-card-text>
        </v-card>

        <!-- 重置設定 -->
        <v-card rounded="xl" class="settings-card mb-6">
          <v-card-text class="text-center py-6">
            <v-btn
              @click="showResetDialog = true"
              color="error"
              variant="outlined"
              size="large"
            >
              <v-icon class="mr-2">mdi-restore</v-icon>
              {{ t('settings.dataManagement.resetButton') }}
            </v-btn>
            <div class="mt-2 text-caption text-medium-emphasis">
              {{ t('settings.dataManagement.resetHint') }}
            </div>
          </v-card-text>
        </v-card>


        <!-- 導航按鈕 -->
        <div class="navigation-buttons">
          <v-btn
            @click="goToHome"
            color="primary"
            variant="flat"
            size="large"
            rounded="lg"
            class="home-btn"
          >
            <v-icon class="mr-2">mdi-home</v-icon>
            {{ t('settings.actions.backToHome') }}
          </v-btn>
        </div>
      </v-col>
    </v-row>

    <!-- 清除資料確認對話框 -->
    <v-dialog v-model="showClearDataDialog" max-width="400">
      <v-card rounded="xl">
        <v-card-title class="text-h6">
          <v-icon class="mr-2" color="warning">mdi-alert</v-icon>
          {{ t('settings.confirmDialog.clearDataTitle') }}
        </v-card-title>
        <v-card-text>
          <p>{{ t('settings.confirmDialog.clearDataMessage') }}</p>
          <ul class="mt-2 pl-5">
            <li v-for="item in t('settings.confirmDialog.clearDataItems')" :key="item">{{ item }}</li>
          </ul>
          <p class="mt-3 text-warning">{{ t('settings.confirmDialog.clearDataWarning') }}</p>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn @click="showClearDataDialog = false" variant="text">{{ t('settings.confirmDialog.cancel') }}</v-btn>
          <v-btn @click="clearUserData" color="warning" variant="flat">{{ t('settings.confirmDialog.confirm') }}</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- 重置設定確認對話框 -->
    <v-dialog v-model="showResetDialog" max-width="400">
      <v-card rounded="xl">
        <v-card-title class="text-h6">
          <v-icon class="mr-2" color="error">mdi-restore</v-icon>
          {{ t('settings.confirmDialog.resetTitle') }}
        </v-card-title>
        <v-card-text>
          <p>{{ t('settings.confirmDialog.resetMessage') }}</p>
          <ul class="mt-2 pl-5">
            <li v-for="item in t('settings.confirmDialog.resetItems')" :key="item">{{ item }}</li>
          </ul>
          <p class="mt-3 text-error">{{ t('settings.confirmDialog.resetWarning') }}</p>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn @click="showResetDialog = false" variant="text">{{ t('settings.confirmDialog.cancel') }}</v-btn>
          <v-btn @click="resetToDefaults" color="error" variant="flat">{{ t('settings.confirmDialog.confirm') }}</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- 小幫手安全與權限聲明對話框 -->
    <v-dialog v-model="showAssistantSecurityDialog" max-width="500">
      <v-card rounded="xl">
        <v-card-title class="text-h6 pt-4 px-4 pb-2">
          <v-icon class="mr-2" color="primary">mdi-shield-check-outline</v-icon>
          {{ t('settings.assistantSecurityDialog.title') }}
        </v-card-title>
        <v-card-text class="px-4 py-2">
          <div class="mb-4">
            <h3 class="text-subtitle-1 font-weight-bold mb-1 text-primary">
              {{ t('settings.assistantSecurityDialog.section1Title') }}
            </h3>
            <div class="text-body-2 text-medium-emphasis">
              {{ t('settings.assistantSecurityDialog.section1Content') }}
            </div>
          </div>
          <div class="mb-4">
            <h3 class="text-subtitle-1 font-weight-bold mb-1 text-primary">
              {{ t('settings.assistantSecurityDialog.section2Title') }}
            </h3>
            <div class="text-body-2 text-medium-emphasis">
              {{ t('settings.assistantSecurityDialog.section2Content') }}
            </div>
          </div>
          <div>
            <h3 class="text-subtitle-1 font-weight-bold mb-1 text-warning">
              {{ t('settings.assistantSecurityDialog.section3Title') }}
            </h3>
            <div class="text-body-2 text-medium-emphasis">
              {{ t('settings.assistantSecurityDialog.section3Content') }}
            </div>
          </div>
        </v-card-text>
        <v-card-actions class="px-4 pb-4 pt-2 justify-end">
          <v-btn color="primary" variant="flat" @click="showAssistantSecurityDialog = false">
            {{ t('common.close') }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- 成功提示 -->
    <v-snackbar
      v-model="showSuccessMessage"
      :timeout="3000"
      color="success"
      location="top"
    >
      {{ successMessage }}
      <template v-slot:actions>
        <v-btn @click="showSuccessMessage = false" icon="mdi-close" variant="text" :aria-label="t('common.close')"></v-btn>
      </template>
    </v-snackbar>

    <!-- 浮動返回按鈕（手機版） -->
    <v-btn
      v-show="showFloatingButton"
      @click="goToHome"
      icon
      color="primary"
      :aria-label="t('settings.actions.backToHome')"
      class="floating-home-btn"
      :style="{ bottom: fabBottom + 'px' }"
    >
      <v-icon>mdi-home</v-icon>
      <v-tooltip activator="parent" location="left" :aria-label="t('settings.actions.backToHome')">{{ t('settings.actions.backToHome') }}</v-tooltip>
    </v-btn>
  </v-container>
</template>

<script>
import { useSettingsStore, availableIcons, getAvailableIcons } from '@/stores/settings'
import { useNotificationsStore } from '@/stores/notifications'

export default {
  name: "SettingsPage",
  setup() {
    const settingsStore = useSettingsStore()
    const notificationsStore = useNotificationsStore()
    return { settingsStore, availableIcons, getAvailableIcons, notificationsStore }
  },
  data() {
    return {
      // 對話框狀態
      showClearDataDialog: false,
      showResetDialog: false,
      showAssistantSecurityDialog: false,
      
      // 成功訊息
      showSuccessMessage: false,
      successMessage: '',
      
      // 浮動按鈕控制
      showFloatingButton: false,
      fabBottom: 24,
      
      // 圖標分頁控制
      currentIconPage: 0,
      iconsPerPage: 6, // 一頁一排
      newIconCount: 3, // 最新的幾個圖標會顯示 NEW 標籤
      // 推播狀態
      permissionState: 'default',
      isTogglingSubscription: false, // 控制開關 loading 狀態
      isTestingNotification: false, // 控制測試按鈕 loading 狀態
    };
  },
  computed: {
    // 多語言文字
    t() {
      return (key, params) => this.$t(key, this.settingsStore.selectedLanguage, params);
    },
    
    // 使用 store 的狀態（移除主題相關）
    fontScale: {
      get() { return this.settingsStore.fontScale },
      set(value) { this.settingsStore.updateFontScale(value) }
    },
    showR18Content: {
      get() { return this.settingsStore.showR18Content },
      set(value) { this.settingsStore.updateR18Setting(value) }
    },
    showAIContent: {
      get() { return this.settingsStore.showAIContent },
      set(value) { this.settingsStore.updateAISetting(value) }
    },
    selectedForums: {
      get() { return this.settingsStore.selectedForums },
      set(value) { this.settingsStore.updateForumSelection(value) }
    },
    dailyCheckinReminder: {
      get() { return this.settingsStore.dailyCheckinReminderEnabled },
      set(value) { this.settingsStore.updateDailyCheckinReminder(value) }
    },

    // ++ 新增尤里模式計算屬性 ++
    isWalkerModeEnabled: {
      get() { return this.settingsStore.activeEasterEggMode === 'walker_mode' },
      set(value) { 
        this.settingsStore.setEasterEggMode(value ? 'walker_mode' : 'default')
      }
    },

    forumOptions() {
      return [
        { label: this.t('forums.bahamut'), value: 'Bahamut' },
        { label: this.t('forums.nga'), value: 'NGAList' },
        { label: this.t('forums.ptt'), value: 'PTTList' },
        { label: this.t('forums.x'), value: 'XPosts' },
        { label: this.t('forums.reddit'), value: 'RedditPosts' },
        { label: this.t('forums.naver'), value: 'NaverPosts' },
      ]
    },
    supportContentLines() {
      return this.t('settings.supportContent').split('\n');
    },

    // 圖標分頁相關計算屬性
    totalIconPages() {
      const icons = this.getAvailableIcons(this.settingsStore.activeEasterEggMode);
      return Math.ceil(icons.length / this.iconsPerPage);
    },
    currentPageIcons() {
      const icons = this.getAvailableIcons(this.settingsStore.activeEasterEggMode);
      const startIndex = this.currentIconPage * this.iconsPerPage;
      const endIndex = startIndex + this.iconsPerPage;
      // 保持原順序，因為 availableIcons 已經是從新到舊排列
      return icons.slice(startIndex, endIndex);
    },
    
            // 推播相關文字與支援狀態
        notificationsSupported() {
          return this.notificationsStore.isNotificationSupported
        },
        requestPermissionText() {
          return this.t('settings.contentSettings.enablePush') || '啟用通知'
        },
        unsupportedText() {
          return this.t('settings.contentSettings.pushUnsupported') || '瀏覽器不支援'
        },
        pushDescription() {
          const message = this.notificationsStore.supportMessage
          if (message === 'ios_need_pwa') {
            return this.t('settings.contentSettings.iosInstallGuide') || '在 iOS 上需要先將網站「加入主畫面」才能使用推播通知'
          }
          return this.t('settings.contentSettings.pushDescription') || '啟用後將於有新的兌換碼時通知你'
        },
        testNotificationText() {
          return this.t('settings.contentSettings.testNotification') || '測試通知'
        },
  },
  methods: {
    // 判斷是否為新圖標
    isNewIcon(iconId) {
      const icons = this.getAvailableIcons(this.settingsStore.activeEasterEggMode);
      // 找到圖標對象
      const icon = icons.find(icon => icon.id === iconId);
      if (!icon) return false;
      
      // 彩蛋模式下，所有 Yuri favicon 都顯示為 NEW
      if (this.settingsStore.activeEasterEggMode === 'walker_mode') {
        return icon.id.startsWith('yuri-favicon-');
      }
      
      // 正常模式：根據 order 值判斷，order 值最大的幾個是最新的
      const allOrders = icons.map(icon => icon.order).sort((a, b) => b - a);
      const minOrderForNew = allOrders[this.newIconCount - 1] || 0;
      
      return icon.order >= minOrderForNew;
    },

    // 字體縮放控制
    increaseFontScale() {
      if (this.fontScale < 1.3) {
        const newScale = Math.round((this.fontScale + 0.1) * 10) / 10;
        this.fontScale = newScale;
      }
    },
    
    decreaseFontScale() {
      if (this.fontScale > 0.8) {
        const newScale = Math.round((this.fontScale - 0.1) * 10) / 10;
        this.fontScale = newScale;
      }
    },
    
    // ++ 新增尤里模式切換方法 ++
    toggleWalkerMode() {
      // 使用 isWalkerModeEnabled 的值來判斷，因為 v-switch 已經更新了這個值
      if (this.isWalkerModeEnabled) {
        // 開啟尤里模式，顯示 load.gif
        this.showYuriBootAnimation('load.gif');
        
        // 延遲設置圖標，等待動畫開始
        setTimeout(() => {
          // 動畫還沒開始就又關掉了
          if (!this.isWalkerModeEnabled) return;
          this.settingsStore.setIcon('yuri-favicon-1');
          // 重新初始化圖標頁面
          this.$nextTick(() => {
            this.initializeIconPage();
          });
        }, 500);
      } else {
        // 關閉尤里模式，顯示 close.gif
        this.showYuriBootAnimation('close.gif');
        // 圖示已經還原，跳到它所在的那一頁
        this.initializeIconPage();
      }
    },

    // 顯示尤里啟動/關閉動畫
    showYuriBootAnimation(gifFileName) {
      // 創建全屏覆蓋層
      const overlay = document.createElement('div');
      overlay.id = 'yuri-boot-overlay';
      overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background: rgba(0, 0, 0, 0.95);
        z-index: 99999;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.5s ease-in-out;
      `;

      // 創建圖片元素
      const img = document.createElement('img');
      img.src = `/yuri/effects/${gifFileName}`;
      img.alt = gifFileName === 'load.gif' ? 'Yuri Loading' : 'Yuri Closing';
      
      // 根據不同的 GIF 設置不同的尺寸
      const isLoadGif = gifFileName === 'load.gif';
      const isMobile = window.innerWidth <= 768;
      
      img.style.cssText = `
        ${isLoadGif ? `
          ${isMobile ? `
            width: 95vw;
            height: auto;
            max-height: 80vh;
          ` : `
            width: 80vw;
            height: 80vh;
          `}
          object-fit: contain;
        ` : `
          width: 100vw;
          height: 100vh;
          object-fit: cover;
        `}
        opacity: 0;
        transition: opacity 1s ease-in-out;
        filter: drop-shadow(0 0 20px rgba(231, 40, 87, 0.3));
      `;

      overlay.appendChild(img);
      document.body.appendChild(overlay);

      // 淡入效果
      requestAnimationFrame(() => {
        overlay.style.opacity = '1';
        setTimeout(() => {
          img.style.opacity = '1';
        }, 200);
      });

      // 3秒後淡出
      setTimeout(() => {
        overlay.style.opacity = '0';
        img.style.opacity = '0';
        setTimeout(() => {
          if (document.getElementById('yuri-boot-overlay')) {
            document.body.removeChild(overlay);
          }
        }, 500);
      }, 3000);
    },

    // 導航功能
    goToHome() {
      this.$router.push('/');
    },
    
    // 處理滾動事件
    handleScroll() {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      // 當滾動超過一定距離時顯示浮動按鈕（僅手機版）
      if (window.innerWidth <= 768) {
        this.showFloatingButton = scrollY > 200;
        
        // 調整浮動按鈕位置，避免被底部內容遮擋
        const distanceFromBottom = documentHeight - scrollY - windowHeight;
        this.fabBottom = distanceFromBottom < 100 ? 100 : 24;
      } else {
        this.showFloatingButton = false;
      }
    },
    
    // 清除使用者資料
    clearUserData() {
      try {
        // 儲存過的暱稱、每個暱稱的兌換記錄、選過的頭像
        Object.keys(localStorage)
          .filter((key) => /^(nickname$|savedNicknames$|claimedCodes_|selectedAvatarId$)/.test(key))
          .forEach((key) => localStorage.removeItem(key));

        this.showClearDataDialog = false;
        this.showSuccess(this.t('settings.success.cleared'));
      } catch (error) {
        console.error('清除資料時發生錯誤:', error);
      }
    },
    
    // 重置所有設定
    resetToDefaults() {
      this.settingsStore.resetToDefaults();
      this.showResetDialog = false;
      this.showSuccess(this.t('settings.success.reset'));
    },
    

    
    // 顯示成功訊息
    showSuccess(message) {
      this.successMessage = message;
      this.showSuccessMessage = true;
    },

    // 贊助相關方法
    openKofi() {
      // 直接打開 Ko-fi 頁面
      window.open('https://ko-fi.com/thebd2pulse', '_blank');
    },

    openGank() {
      // 打開 Gank 贊助頁面
      window.open('https://ganknow.com/thebd2pulse/tip', '_blank');
    },

    // 多語言按鈕文字
    getKofiButtonText() {
      const lang = this.settingsStore.selectedLanguage;
      const texts = {
        'zh-Hant-TW': 'Ko-fi 請喝咖啡',
        'zh-Hans-CN': 'Ko-fi 请喝咖啡',
        'en': 'Buy me a coffee',
        'ja-JP': 'コーヒーをおごる',
        'ko-KR': '커피 한 잔 사주세요'
      };
      return texts[lang] || texts['zh-Hant-TW'];
    },

    getGankButtonText() {
      const lang = this.settingsStore.selectedLanguage;
      const texts = {
        'zh-Hant-TW': 'Gank 小額贊助',
        'zh-Hans-CN': 'Gank 小额赞助',
        'en': 'Support via Gank',
        'ja-JP': 'Gankで支援',
        'ko-KR': 'Gank으로 후원'
      };
      return texts[lang] || texts['zh-Hant-TW'];
    },

    // icon 切換方法
    onSelectIcon(iconId) {
      if (this.settingsStore.selectedIcon !== iconId) {
        this.settingsStore.setIcon(iconId)
        this.showSuccess(this.t('settings.success.iconChanged'))
        
        // 如果已訂閱推播，更新 Service Worker 的 icon 偏好
        this.updateServiceWorkerPreferences()
      }
    },

    // 初始化圖標頁面，確保選中的圖標在當前頁面
    initializeIconPage() {
      const icons = this.getAvailableIcons(this.settingsStore.activeEasterEggMode);
      // availableIcons 已經按 order 排序，直接查找索引即可
      const selectedIconIndex = icons.findIndex(icon => icon.id === this.settingsStore.selectedIcon);
      if (selectedIconIndex !== -1) {
        const targetPage = Math.floor(selectedIconIndex / this.iconsPerPage);
        this.currentIconPage = targetPage;
      }
    },
    
    // 推播：初始化與狀態同步
    async initNotifications() {
      try {
        await this.notificationsStore.initialize()
        this.permissionState = this.notificationsStore.permissionState
      } catch (e) {
        // ignore
      }
    },
    async enableNotifications() {
      try {
        await this.notificationsStore.requestPermissionAndSubscribe()
        this.permissionState = this.notificationsStore.permissionState
        this.showSuccess(this.t('settings.success.enabled') || '已啟用通知')
      } catch (e) {
        this.showSuccess(e?.message || '啟用通知失敗')
      }
    },
    async handleSubscriptionToggle(val) {
      this.isTogglingSubscription = true
      try {
        if (val) {
          await this.notificationsStore.requestPermissionAndSubscribe()
        } else {
          await this.notificationsStore.unsubscribe()
        }
        this.permissionState = this.notificationsStore.permissionState
      } catch (e) {
        // 錯誤時顯示訊息
        this.showSuccess(e?.message || '操作失敗')
      } finally {
        this.isTogglingSubscription = false
      }
    },

    // 更新 Service Worker 的使用者偏好
    updateServiceWorkerPreferences() {
      if (this.notificationsStore.isSubscribed && this.notificationsStore.registration?.active) {
        this.notificationsStore.registration.active.postMessage({
          type: 'SET_USER_PREFERENCES',
          preferences: {
            language: this.settingsStore.selectedLanguage,
            icon: this.notificationsStore.getFaviconPath(this.settingsStore.selectedIcon)
          }
        })
      }
    },

    // 測試通知
    async testNotification() {
      this.isTestingNotification = true
      try {
        await this.notificationsStore.sendTestNotification()
        this.showSuccess(this.t('settings.success.testNotification') || '測試通知已發送')
      } catch (e) {
        this.showSuccess(e?.message || '發送測試通知失敗')
      } finally {
        this.isTestingNotification = false
      }
    },
  },
  
  watch: {
    selectedForums(newForums, oldForums) {
      if (JSON.stringify(newForums) !== JSON.stringify(oldForums)) {
        this.showSuccess(this.t('settings.success.forumsUpdated'));
      }
    },
  },
  
  mounted() {
    this.settingsStore.loadSettings();
    
    // 初始化圖標分頁，確保選中的圖標在當前頁面
    this.initializeIconPage();
    
    // 添加滾動監聽
    window.addEventListener('scroll', this.handleScroll);
    window.addEventListener('resize', this.handleScroll);

    // 推播初始化
    this.initNotifications();
  },
  
  beforeUnmount() {
    // 移除事件監聽
    window.removeEventListener('scroll', this.handleScroll);
    window.removeEventListener('resize', this.handleScroll);
  },
};
</script>

<style scoped>
.settings-page {
  min-height: calc(100vh - 64px);
  padding-top: 32px;
  padding-bottom: 32px;
}

/* 頁面標題 */
.page-header {
  text-align: center;
}

.page-title {
  font-size: 2rem;
  font-weight: 700;
  color: #e72857;
  margin-bottom: 8px;
}

.page-subtitle {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
}

/* 設定卡片 */
.settings-card {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.settings-section-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  padding: 24px 24px 16px;
}

.settings-card > :deep(.v-card-text) {
  padding: 0 24px 24px;
}

/* 設定項目：說明在左、開關或按鈕在右；右邊太寬放不下時才換行 */
.setting-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
}

/* 每一項之間的間距 */
.setting-item:not(:first-child) {
  margin-top: 20px;
}

.setting-info {
  flex: 1 1 110px;
  min-width: 0;
}

.setting-item .v-switch {
  flex: none;
}

/* 關著的開關用灰色，主題預設會變成淡紫色 */
.setting-item :deep(.v-selection-control:not(.v-selection-control--dirty) .v-switch__thumb) {
  background: #bdbdbd;
}

.setting-label {
  font-size: 1rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2px;
}

.setting-description {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.6);
  line-height: 1.4;
}

.assistant-item .setting-info {
  flex-basis: 100%;
}

/* 字體縮放控制 */
.font-scale-controls {
  display: flex;
  align-items: center;
  flex: none;
  gap: 8px;
}

.font-scale-value {
  font-weight: 600;
  color: #e72857;
  min-width: 50px;
  text-align: center;
}

/* 論壇選項 */
.forum-checkboxes {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px 8px;
}

/* 網站圖示：一頁一排 6 個 */
.icon-pager {
  display: flex;
  align-items: center;
  flex: none;
  gap: 4px;
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.7);
  font-variant-numeric: tabular-nums;
}

.icon-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 8px;
  margin-top: 12px;
}

.icon-option {
  position: relative;
  aspect-ratio: 1;
  min-width: 0;
  padding: 0;
  border: 2px solid transparent;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.05);
}

.icon-option:hover {
  background: rgba(255, 255, 255, 0.12);
}

.icon-option:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}

.icon-option.selected {
  border-color: #e72857;
}

/* 疊在格子裡，不讓圖片大小撐開格子（Safari 會把格子拉長） */
.icon-option img {
  position: absolute;
  inset: 4px;
  width: calc(100% - 8px);
  height: calc(100% - 8px);
  object-fit: contain;
  border-radius: 8px;
}

.icon-check,
.icon-new {
  position: absolute;
  top: -6px;
  right: -6px;
}

.icon-check {
  color: #e72857;
  background: #fff;
  border-radius: 50%;
}

.icon-new {
  padding: 1px 5px;
  border-radius: 8px;
  background: #e72857;
  color: #fff;
  font-size: 0.5625rem;
  line-height: 14px;
  font-weight: 700;
}

/* 導航按鈕 */
.navigation-buttons {
  display: flex;
  justify-content: center;
  margin-top: 16px;
}

.home-btn {
  min-width: 160px;
  height: 48px;
  font-weight: 600;
  text-transform: none;
  letter-spacing: 0.5px;
}

/* 浮動按鈕 */
.floating-home-btn {
  position: fixed;
  right: 16px;
  z-index: 1000;
  transition: bottom 0.3s ease;
}

/* 贊助按鈕樣式 */
.donate-buttons {
  margin-top: 16px;
}

.donate-btn {
  height: 48px;
  font-weight: 600;
  text-transform: none;
  letter-spacing: 0.5px;
  transition: all 0.3s ease;
}

.donate-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.donate-btn :deep(.v-btn__content) {
  font-size: 0.95rem;
}

/* 響應式設計 */
@media (max-width: 768px) {
  .settings-section-title {
    padding: 20px 20px 12px;
  }

  .settings-card > :deep(.v-card-text) {
    padding: 0 20px 20px;
  }

  .page-title {
    font-size: 1.75rem;
  }
  
  .donate-buttons .v-col {
    padding: 4px 8px;
  }
  
  .donate-btn {
    margin-bottom: 8px;
  }
  
  /* 手機版隱藏固定導航按鈕，使用浮動按鈕 */
  .navigation-buttons {
    display: none;
  }
}

@media (min-width: 769px) {
  /* 桌面版隱藏浮動按鈕 */
  .floating-home-btn {
    display: none !important;
  }
}

@media (max-width: 480px) {
  .settings-page {
    padding-top: 16px;
  }
  
  .page-title {
    font-size: 1.5rem;
  }
}
</style> 
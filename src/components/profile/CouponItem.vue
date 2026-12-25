<template>
  <div class="coupon-item" :class="{ 'coupon-item--claimed': coupon.claimed }">
    <div class="coupon-main-row" :class="{ 'coupon-main-row--copy': !canClaim }">
      <v-icon
        v-if="canClaim"
        :color="coupon.claimed ? 'success' : 'grey-lighten-1'"
        :icon="coupon.claimed ? 'mdi-check-circle' : 'mdi-circle-outline'"
        size="20"
        class="coupon-status-icon"
      ></v-icon>

      <div class="coupon-code-section">
        <div class="coupon-code-row">
          <div class="coupon-code-left">
            <!-- 有暱稱：點代碼會開官方兌換頁；沒暱稱：點了就複製 -->
            <a
              href="#"
              class="coupon-code coupon-code-link"
              @click.prevent="canClaim ? $emit('open-official', coupon.code) : copy()"
              :title="canClaim ? t('profile.couponLink.tooltip', null, { code: coupon.code }) : t('profile.actions.copy')"
            >
              {{ coupon.code }}
            </a>
            <v-btn
              v-if="canClaim"
              icon
              size="x-small"
              variant="text"
              class="coupon-image-btn"
              :aria-label="copied ? t('profile.actions.copied') : t('profile.actions.copy')"
              @click="copy"
            >
              <v-icon size="16" :color="copied ? 'success' : undefined">
                {{ copied ? 'mdi-check' : 'mdi-content-copy' }}
              </v-icon>
            </v-btn>
            <!-- 圖片預覽圖示 -->
            <v-btn
              v-if="coupon.image_url"
              icon
              size="x-small"
              variant="text"
              class="coupon-image-btn"
              @click="$emit('show-image', coupon)"
            >
              <v-icon size="16" color="primary">mdi-image-outline</v-icon>
            </v-btn>
          </div>
          <v-chip
            v-if="coupon.status"
            size="x-small"
            :color="statusColor"
            variant="flat"
            class="coupon-status-chip"
          >
            {{ statusText }}
          </v-chip>
        </div>

        <div
          v-if="(getLocalizedReward(coupon.reward) || coupon.description) || getDateDisplayText(coupon.expiry_date)"
          class="coupon-description"
        >
          <span v-if="getLocalizedReward(coupon.reward) || coupon.description">{{
            getLocalizedReward(coupon.reward) || coupon.description
          }}</span>
          <span
            v-if="
              (getLocalizedReward(coupon.reward) || coupon.description) && getDateDisplayText(coupon.expiry_date)
            "
            class="coupon-description-separator"
          >
            •
          </span>
          <span
            v-if="getDateDisplayText(coupon.expiry_date)"
            class="coupon-date-text"
            >{{ getDateDisplayText(coupon.expiry_date) }}</span
          >
        </div>
      </div>

      <v-btn
        v-if="!canClaim"
        size="small"
        variant="tonal"
        :color="copied ? 'success' : 'primary'"
        class="coupon-action-btn"
        :aria-label="copied ? t('profile.actions.copied') : t('profile.actions.copy')"
        @click="copy"
      >
        <v-icon size="16">{{ copied ? 'mdi-check' : 'mdi-content-copy' }}</v-icon>
        <span class="coupon-copy-text ml-1">{{ copied ? t('profile.actions.copied') : t('profile.actions.copy') }}</span>
      </v-btn>
      <v-btn
        v-else
        :loading="coupon.claiming"
        :disabled="coupon.claimed || expired"
        @click="$emit('claim', coupon, index, $event)"
        :color="getButtonColor(coupon)"
        size="small"
        variant="flat"
        class="coupon-action-btn"
      >
        {{ getButtonText(coupon) }}
      </v-btn>
    </div>

    <div v-if="coupon.messageType" class="coupon-message-row">
      <div class="coupon-message-spacer"></div>
      <div class="coupon-message-content">
        <div
          :class="[
            'coupon-message',
            `coupon-message--${coupon.messageType}`,
          ]"
        >
          <v-icon
            size="14"
            :color="coupon.messageType"
            :icon="
              coupon.messageType === 'error'
                ? 'mdi-alert-circle'
                : 'mdi-check-circle'
            "
          ></v-icon>
          <span>{{ coupon.statusMessage || coupon.errorMessage }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, ref } from "vue";
import { useSettingsStore } from "@/stores/settings";
import { copyText } from "@/utils/clipboard";
import { daysUntilExpiry, isExpired } from "@/utils/redeemDate";

const props = defineProps({
  coupon: {
    type: Object,
    required: true
  },
  index: {
    type: Number,
    required: true
  },
  // 有設定暱稱才能直接兌換，沒有的話只提供複製
  canClaim: Boolean
});

defineEmits(['claim', 'open-official', 'show-image']);

const settingsStore = useSettingsStore();
const t = computed(() => settingsStore.t);

const expired = computed(() => isExpired(props.coupon));

const copied = ref(false);
let copiedTimer = null;
const copy = async () => {
  try {
    await copyText(props.coupon.code);
    copied.value = true;
    clearTimeout(copiedTimer);
    copiedTimer = setTimeout(() => { copied.value = false; }, 2000);
  } catch (error) {
    console.error("複製兌換碼失敗:", error);
  }
};
onBeforeUnmount(() => clearTimeout(copiedTimer));

const getLocalizedReward = (reward) => {
  if (!reward) return null;
  if (typeof reward === 'string') return reward;
  if (typeof reward === 'object' && reward !== null) {
    const currentLanguage = settingsStore.selectedLanguage;
    return reward[currentLanguage] || reward['zh-Hant-TW'] || reward['en'] || Object.values(reward)[0];
  }
  return null;
};

// 狀態標籤：有到期日就看到期日，沒有就用 API 給的狀態
const statusKey = computed(() => {
  if (expired.value) return 'expired';
  return daysUntilExpiry(props.coupon.expiry_date) === null ? props.coupon.status : 'limited';
});

const statusText = computed(() => {
  const text = t.value(`profile.status.${statusKey.value}`);
  return daysUntilExpiry(props.coupon.expiry_date) === 0 ? `${text} (${t.value('common.today')})` : text;
});

const statusColor = computed(() => ({
  active: "success",
  available: "success",
  expired: "error",
  limited: "warning",
  permanent: "info",
}[statusKey.value] || "default"));

const getDateDisplayText = (expiryDate) => {
  if (daysUntilExpiry(expiryDate) === null) return null;
  const [, month, day] = expiryDate.split('/').map(Number);
  return `${month}/${day} ${t.value('profile.expiryDate')}`;
};

const getButtonColor = (coupon) => {
  if (coupon.claimed) return "success";
  if (coupon.errorMessage) return "error";
  return "primary";
};

const getButtonText = (coupon) => {
  if (coupon.claimed) return t.value("profile.actions.claimed");
  if (coupon.errorMessage) return t.value("common.retry");
  return t.value("profile.actions.claim");
};
</script>

<style scoped>
.coupon-item {
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  background-color: rgba(255, 255, 255, 0.03);
  transition: all 0.2s ease-in-out;
}

.coupon-item:hover {
  background-color: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.2);
}

.coupon-item--claimed {
  background-color: rgba(76, 175, 80, 0.08);
  border-color: rgba(76, 175, 80, 0.25);
}

.coupon-main-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
}

.coupon-status-icon {
  flex-shrink: 0;
}

.coupon-code-section {
  flex: 1;
  min-width: 0;
}

.coupon-code-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2px;
}

.coupon-code-left {
  display: flex;
  align-items: center;
  gap: 4px;
}

.coupon-code {
  font-weight: 600;
  font-size: 1rem;
  color: #e72857;
}

.coupon-code-link {
  text-decoration: none;
  transition: all 0.2s ease-in-out;
  border-radius: 6px;
  padding: 2px 6px;
  margin: -2px -6px;
  position: relative;
}

.coupon-code-link:hover {
  color: #ffffff;
  background-color: rgba(231, 40, 87, 0.2);
  text-decoration: none;
  transform: translateY(-1px);
}

.coupon-code-link:active {
  transform: translateY(0);
}

.coupon-status-chip {
  flex-shrink: 0;
}

.coupon-image-btn {
  opacity: 0.7;
  transition: opacity 0.2s ease;
}

.coupon-image-btn:hover {
  opacity: 1;
}

.coupon-status-chip.v-chip--color-warning {
  animation: pulse-warning 2s infinite;
}

@keyframes pulse-warning {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.coupon-description {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.2;
  margin-top: 2px;
}

.coupon-description-separator {
  color: rgba(255, 255, 255, 0.4);
  margin: 0 4px;
}

.coupon-date-text {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.8rem;
}

.coupon-action-btn {
  flex-shrink: 0;
  min-width: 72px;
}

.coupon-message-row {
  display: flex;
  padding: 8px 16px 12px 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  background-color: rgba(255, 255, 255, 0.02);
}

.coupon-message-spacer {
  width: 32px; /* Icon width + gap */
  flex-shrink: 0;
}

.coupon-message-content {
  flex: 1;
  min-width: 0;
}

.coupon-message {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.85rem;
  padding: 8px 12px;
  border-radius: 8px;
  margin-top: 4px;
}

.coupon-message--success {
  color: #4caf50;
  background-color: rgba(76, 175, 80, 0.15);
  border: 1px solid rgba(76, 175, 80, 0.3);
}

.coupon-message--error {
  color: #f44336;
  background-color: rgba(244, 67, 54, 0.15);
  border: 1px solid rgba(244, 67, 54, 0.3);
}

.coupon-message--warning {
  color: #fb8c00;
  background-color: rgba(251, 140, 0, 0.15);
  border: 1px solid rgba(251, 140, 0, 0.3);
}

@media (max-width: 768px) {
  .coupon-main-row {
    padding: 10px 12px;
    gap: 8px;
  }

  .coupon-code {
    font-size: 0.9rem;
  }

  .coupon-description {
    font-size: 0.8rem;
  }

  .coupon-action-btn {
    min-width: 60px;
  }
}

@media (max-width: 480px) {
  .coupon-main-row {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
    padding: 12px;
  }

  /* 圓圈自己佔一行太浪費；是否已兌換看按鈕和底色就知道 */
  .coupon-status-icon {
    display: none;
  }

  /* 只有複製的時候一個碼一行就好，按鈕只留圖示 */
  .coupon-main-row--copy {
    flex-direction: row;
    align-items: center;
  }

  .coupon-main-row--copy .coupon-action-btn {
    min-width: 40px;
    height: 40px;
    padding: 0;
  }

  .coupon-copy-text {
    display: none;
  }

  .coupon-code-row {
    justify-content: space-between;
    flex-wrap: wrap;
    row-gap: 4px;
  }

  .coupon-status-chip {
    margin-left: auto;
  }

  .coupon-message-row {
    padding: 8px 12px 10px 12px;
  }

  .coupon-message-spacer {
    display: none;
  }
}
</style>

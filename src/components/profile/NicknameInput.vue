<template>
  <div class="nickname-input-area">
    <div class="nickname-input-container">
      <v-text-field
        v-model="modelValue"
        :label="t('profile.nicknameToClaim')"
        variant="outlined"
        density="compact"
        hide-details="auto"
        @keyup.enter="submit"
        @focus="onFocus"
        @blur="onBlur"
        :rules="[rules.maxLength(20)]"
        :append-inner-icon="
          savedNicknames.length > 0 ? 'mdi-account-multiple' : null
        "
        @click:append-inner="$emit('open-dialog')"
        :placeholder="t('profile.nicknameInputPlaceholder')"
      ></v-text-field>

      <!-- 暱稱建議列表 -->
      <v-card
        v-if="showSuggestions && savedNicknames.length > 0"
        class="nickname-suggestions"
        elevation="8"
      >
        <v-list density="compact">
          <v-list-item
            v-for="savedNickname in savedNicknames"
            :key="savedNickname"
            class="nickname-suggestion-item"
            @click="$emit('select', savedNickname)"
          >
            <template #prepend>
              <v-icon size="16" color="primary">mdi-account</v-icon>
            </template>

            <v-list-item-title class="nickname-suggestion-text">
              {{ savedNickname }}
            </v-list-item-title>

            <template #append>
              <v-btn
                @click.stop="$emit('remove', savedNickname)"
                icon="mdi-close"
                size="x-small"
                variant="text"
                color="grey"
                class="nickname-delete-btn"
                :aria-label="`${t('common.delete')} ${savedNickname}`"
              ></v-btn>
            </template>
          </v-list-item>
        </v-list>
      </v-card>
    </div>

    <v-btn
      color="primary"
      height="40"
      :disabled="!modelValue.trim()"
      @click="submit"
    >
      {{ t("common.confirm") }}
    </v-btn>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { useSettingsStore } from "@/stores/settings";

const props = defineProps({
  modelValue: String,
  savedNicknames: {
    type: Array,
    default: () => []
  }
});

const emit = defineEmits([
  'update:modelValue', 
  'submit', 
  'select', 
  'remove', 
  'open-dialog'
]);

const settingsStore = useSettingsStore();
const t = computed(() => settingsStore.t);

const showSuggestions = ref(false);

const rules = computed(() => ({
  maxLength: (max) => (value) =>
    !value ||
    value.length <= max ||
    t.value("feedback.validation.maxLength", null, { limit: max }),
}));

const submit = () => {
  if (modelValue.value.trim()) emit('submit');
};

const onFocus = () => {
  if (props.savedNicknames.length > 0) {
    showSuggestions.value = true;
  }
};

const onBlur = () => {
  // 延遲隱藏建議，讓用戶有時間點擊建議項目
  setTimeout(() => {
    showSuggestions.value = false;
  }, 200);
};

// Watch modelValue to emit update
const modelValue = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
});
</script>

<style scoped>
.nickname-input-area {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 0 12px;
}

.nickname-input-container {
  position: relative;
  flex: 1;
  min-width: 0;
}

.nickname-suggestions {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 100;
  max-height: 200px;
  overflow-y: auto;
  margin-top: 4px;
}

.nickname-suggestion-item {
  cursor: pointer;
  transition: background-color 0.2s;
}

.nickname-suggestion-item:hover {
  background-color: rgba(var(--v-theme-primary), 0.1);
}

.nickname-suggestion-text {
  font-size: 0.9rem;
}

.nickname-delete-btn {
  opacity: 0.6;
}

.nickname-delete-btn:hover {
  opacity: 1;
  color: rgb(var(--v-theme-error)) !important;
}
</style>

/**
 * plugins/vuetify.js
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Styles
import 'vuetify/styles'

// Composables
import { h } from 'vue'
import { createVuetify } from 'vuetify'
import { VSvgIcon } from 'vuetify/lib/composables/icons.mjs'
import { aliases } from 'vuetify/iconsets/mdi'
import getIconPath from 'virtual:mdi-icons'

// 圖示用 SVG 顯示（只打包有用到的），名稱照舊寫 mdi- 開頭的名稱；做法見 scripts/mdi-icons.mjs
const mdi = {
  component: (props) => h(VSvgIcon, { ...props, icon: getIconPath(props.icon) }),
}

// BD2 Dark Theme
const bd2DarkTheme = {
  dark: true,
  colors: {
    background: '#0a0a0a',
    surface: '#1a1a1a',
    'on-surface': '#e7e7e7',
    'surface-container': '#2a2a2a',
    'on-surface-container': '#d1d1d1',
    'outline': '#797979',
    'on-surface-variant': '#e7e7e7',
    primary: '#e72857',
    'on-primary': '#ffffff',
    'primary-container': '#c41e47',
    'on-primary-container': '#ffffff',
    secondary: '#424242',
    'on-secondary': '#ffffff',
    error: '#ff5252',
    'on-error': '#ffffff',
    info: '#2196f3',
    success: '#4caf50',
    warning: '#ffc107',
  },
  variables: {
    'border-color': '#797979',
    'border-opacity': 1,
    'high-emphasis-opacity': 0.87,
    'medium-emphasis-opacity': 0.60,
    'disabled-opacity': 0.38,
    'idle-opacity': 0.04,
    'hover-opacity': 0.04,
    'focus-opacity': 0.12,
    'selected-opacity': 0.08,
    'activated-opacity': 0.12,
    'pressed-opacity': 0.12,
    'dragged-opacity': 0.08,
    'theme-kbd': '#212529',
    'theme-on-kbd': '#ffffff',
    'theme-code': '#f5f5f5',
    'theme-on-code': '#000000',
  }
}

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: {
      mdi,
    },
  },
  theme: {
    defaultTheme: 'bd2DarkTheme',
    themes: {
      bd2DarkTheme,
    },
  },
  defaults: {
    // 禁用自動字型載入
    global: {
      ripple: false,
    },
    // 沒打開的提示框不要先放進頁面，不然手機的螢幕報讀會摸到看不見的提示
    VTooltip: {
      eager: false,
    },
    // 深色主題的遮罩預設是淺色，後面會變成一片灰白；統一改成變暗
    VDialog: {
      scrim: '#000000',
      opacity: 0.6,
    },
  },
})

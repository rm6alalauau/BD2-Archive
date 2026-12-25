const HOUR_MS = 60 * 60 * 1000
const DAY_MS = 24 * HOUR_MS

// 結束時間比這更遠的（例如 2099 年）當成長期開放，不拿來決定時間軸長度
const LONG_TERM_MS = 180 * DAY_MS

// API 的活動類型對應到網站上的分類
const CATEGORY_BY_TYPE = {
  banner: 'banner',
  banner_character: 'banner',
  event: 'event',
  minigame: 'event',
  abyss: 'abyss',
  season: 'season',
  season_pass: 'season',
}

// 每個分類的顏色：light 是首頁的底色，badge 是首頁的時間標籤，bar 是時間軸上的長條
const COLORS = {
  banner: { light: '#FFE082', badge: '#5D4037', bar: '#FF8F00' },
  event: { light: '#EF9A9A', badge: '#C62828', bar: '#D32F2F' },
  abyss: { light: '#E6EE9C', badge: '#558B2F', bar: '#388E3C' },
  season: { light: '#80DEEA', badge: '#006064', bar: '#0097A7' },
  other: { light: '#E0E0E0', badge: '#424242', bar: '#757575' },
}

export const EVENT_CATEGORIES = ['banner', 'event', 'abyss', 'season', 'other']

export const getEventCategory = (type) => CATEGORY_BY_TYPE[type] || 'other'

export const getEventColors = (type) => COLORS[getEventCategory(type)]

export const isLongTerm = (event, now = Date.now()) =>
  new Date(event.endTime).getTime() - now > LONG_TERM_MS

export function getEventTitle(event, language) {
  const title = event.title
  if (!title) return ''
  if (typeof title === 'string') return title
  return title[language] || title.en || Object.values(title)[0] || ''
}

// 剩餘時間的文字，t 是翻譯函數
export function formatRemaining(event, t, now = Date.now()) {
  const diff = new Date(event.endTime).getTime() - now
  if (diff <= 0) return t('events.ended')
  if (isLongTerm(event, now)) return t('events.permanent')

  const days = Math.floor(diff / DAY_MS)
  const hours = Math.floor((diff % DAY_MS) / HOUR_MS)
  if (days > 0) return t('events.remainDays', { days, hours })
  return hours > 0 ? t('events.remainHours', { hours }) : t('events.remainUnderHour')
}

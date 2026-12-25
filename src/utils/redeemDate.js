const DAY_MS = 24 * 60 * 60 * 1000

// 到期日是台灣時間的日期（例如 2027/01/31）
export const isDateStatus = (value) => /^\d{4}\/\d{1,2}\/\d{1,2}$/.test(value || '')

// 離到期還有幾天（用台灣時間算）：0 是今天到期，負數是已經過期，沒有到期日是 null
export function daysUntilExpiry(value, now = Date.now()) {
  if (!isDateStatus(value)) return null
  const [year, month, day] = value.split('/').map(Number)
  const today = Math.floor((now + 8 * 60 * 60 * 1000) / DAY_MS)
  return Date.UTC(year, month - 1, day) / DAY_MS - today
}

export function isExpired(coupon) {
  const days = daysUntilExpiry(coupon.expiry_date)
  return days === null ? coupon.status === 'expired' : days < 0
}

// 過期超過一天就不再列出來
export function isLongExpired(coupon) {
  const days = daysUntilExpiry(coupon.expiry_date)
  return days !== null && days < -1
}

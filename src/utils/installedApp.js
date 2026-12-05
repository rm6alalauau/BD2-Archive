/**
 * 是否為「從 Android 主畫面圖示開啟」的網站（已安裝的 PWA）。
 * 這種模式下打開的 WebShop 會留在 App 視窗內，Google / Apple 登入無法完成；
 * 但 Chrome 與 App 共用登入資料，先在 Chrome 登入一次即可。
 */
export function isAndroidInstalledApp() {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false
  const mm = (q) => (window.matchMedia ? window.matchMedia(q).matches : false)
  const standalone =
    mm('(display-mode: standalone)') ||
    mm('(display-mode: fullscreen)') ||
    mm('(display-mode: minimal-ui)')
  return standalone && /Android/i.test(navigator.userAgent)
}

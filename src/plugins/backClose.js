// Android 的返回鍵／返回手勢：有彈窗或選單開著時，先關掉最上面那一個，而不是離開網站。
// 用瀏覽器的 CloseWatcher；沒有這個功能的瀏覽器維持原本的行為。
// 只在 Android 啟用：電腦的 Esc 由 Vuetify 自己處理，兩邊都接會一次關掉兩層。

const OPEN = '.v-overlay--active.v-dialog, .v-overlay--active.v-menu'

const supported = () => 'CloseWatcher' in window && /Android/i.test(navigator.userAgent)

// 接住下一次返回；回傳的函式用來取消（東西已經從別的地方關掉時）
export function onNextBack(close) {
  if (!supported()) return () => {}
  const watcher = new CloseWatcher()
  watcher.onclose = close
  return () => watcher.destroy()
}

export function installBackClose() {
  if (!supported()) return

  // Vuetify 會沿用已經存在的容器，先放好就只需要盯著這一塊
  let container = document.body.querySelector(':scope > .v-overlay-container')
  if (!container) {
    container = document.createElement('div')
    container.className = 'v-overlay-container'
    document.body.append(container)
  }

  let cancel = null

  const closeTop = () => {
    cancel = null
    const open = [...container.querySelectorAll(OPEN)]
    const top = open.sort((a, b) => zIndex(a) - zIndex(b)).pop()
    // 不能點外面關掉的提醒視窗，返回鍵等於按「稍後提醒」
    const button = top?.querySelector('[data-back-close]')
    if (button) button.click()
    else window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    setTimeout(sync, 300)
  }

  const sync = () => {
    const isOpen = !!container.querySelector(OPEN)
    if (isOpen && !cancel) {
      cancel = onNextBack(closeTop)
    } else if (!isOpen && cancel) {
      cancel()
      cancel = null
    }
  }

  new MutationObserver(sync).observe(container, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['class'],
  })
}

function zIndex(el) {
  return Number(getComputedStyle(el).zIndex) || 0
}

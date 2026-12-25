// 複製文字到剪貼簿；舊瀏覽器或非 https 時改用傳統做法
export async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text)
    return
  }

  const textArea = document.createElement('textarea')
  textArea.value = text
  textArea.style.position = 'absolute'
  textArea.style.left = '-9999px'
  document.body.appendChild(textArea)
  textArea.select()
  const ok = document.execCommand('copy')
  textArea.remove()
  if (!ok) throw new Error('copy failed')
}

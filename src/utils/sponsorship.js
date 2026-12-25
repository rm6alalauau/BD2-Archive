// 贊助報表的資料：站長公開發布的 Google 試算表，App 也是讀同一份
const SHEET_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vSO5L1s0OhibqWJ48_b-_ZyR97-dB-q0FUG7DsscAVnKdPFsR-jUEIGq4BOn_Z2HBw4VvtVlDQsRO5s/pub?output=csv&gid='
const LOG_GID = '0'
const SUMMARY_GID = '1977888799'
const CACHE_KEY = 'sponsorship_report'

export function parseCsv(text) {
  const rows = [[]]
  let field = ''
  let quoted = false
  const endField = () => {
    rows[rows.length - 1].push(field.trim())
    field = ''
  }
  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    if (quoted) {
      if (char !== '"') field += char
      else if (text[i + 1] === '"') { field += '"'; i++ }
      else quoted = false
    } else if (char === '"') quoted = true
    else if (char === ',') endField()
    else if (char === '\n') { endField(); rows.push([]) }
    else if (char !== '\r') field += char
  }
  endField()

  const [header, ...body] = rows
  const names = header.map((name) => name.replace(/^\uFEFF/, ''))
  return body
    .filter((row) => row.some(Boolean))
    .map((row) => Object.fromEntries(names.map((name, i) => [name, row[i] ?? ''])))
}

async function fetchSheet(gid) {
  const response = await fetch(SHEET_URL + gid, { signal: AbortSignal.timeout?.(20000) })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return parseCsv(await response.text())
}

// 試算表一陣子沒人讀時，Google 第一次要 4 到 5 秒才回應，所以先給上次看到的內容
export function cachedSponsorshipReport() {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY))
  } catch {
    return null
  }
}

export async function fetchSponsorshipReport() {
  const [[summary], log] = await Promise.all([fetchSheet(SUMMARY_GID), fetchSheet(LOG_GID)])
  const goal = summary?.['每月目標 (USD)']
  if (!goal) throw new Error('贊助報表格式不正確')
  const report = {
    goal,
    income: summary['本月收入 (USD)'],
    fund: summary['網站成長基金 (USD)'],
    progress: Math.min(Math.max(parseFloat(summary['進度 (%)']) || 0, 0), 100),
    // 新的在前面。看不懂的列直接略過，不讓整張報表壞掉
    entries: log
      .filter(({ Date: date, Amount, Type }) =>
        date && Amount !== '' && Number.isFinite(Number(Amount)) && ['income', 'expenditure'].includes(Type))
      .map((row) => ({
        date: row.Date,
        item: row.Item,
        category: row.Category,
        notes: row.Notes,
        isIncome: row.Type === 'income',
        amount: Number(row.Amount),
      }))
      .sort((a, b) => b.date.localeCompare(a.date)),
  }
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(report))
  } catch {
    // 存不了就算了，下次重新讀
  }
  return report
}

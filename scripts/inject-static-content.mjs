/**
 * 首頁在程式跑起來之前先顯示的兌換碼清單（給搜尋引擎和剛打開的那一瞬間看）。
 * 建置時抓一次兌換碼，直接寫進輸出的 HTML，不會改到專案裡的原始 HTML。
 */

const REDEEM_API_URL = 'https://api.thebd2pulse.com/redeem';
const PLACEHOLDER = '<!--static-codes-->';

const TEXTS = {
  'index.html': { lang: 'zh-Hant-TW', title: '最新兌換碼', until: '到期', loading: '載入中...' },
  'en.html': { lang: 'en', title: 'Latest Coupon Codes', until: 'Expires', loading: 'Loading...' },
  'ja-JP.html': { lang: 'ja-JP', title: '最新シリアルコード', until: '期限', loading: '読み込み中...' },
  'ko-KR.html': { lang: 'ko-KR', title: '최신 쿠폰 코드', until: '만료', loading: '로딩 중...' },
  'zh-CN.html': { lang: 'zh-Hans-CN', title: '最新兑换码', until: '到期', loading: '加载中...' },
};

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// 台灣時間的今天，格式和 API 的到期日一樣可以直接比大小（YYYY/MM/DD）
const todayInTaipei = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei' }).format(new Date()).replace(/-/g, '/');

const normalizeDate = (value) => {
  const match = /^(\d{4})\/(\d{1,2})\/(\d{1,2})$/.exec(value || '');
  return match ? `${match[1]}/${match[2].padStart(2, '0')}/${match[3].padStart(2, '0')}` : null;
};

export async function fetchRedeemCodes(apiKey) {
  if (!apiKey) {
    console.warn('未設定 VITE_API_KEY，略過靜態兌換碼');
    return [];
  }
  try {
    const response = await fetch(REDEEM_API_URL, { headers: { 'X-API-Key': apiKey } });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const today = todayInTaipei();
    return data
      .map((item) => ({ ...item, expires: normalizeDate(item.expiry_date) }))
      .filter((item) => item.code && item.status !== 'expired' && (!item.expires || item.expires >= today));
  } catch (error) {
    console.warn('取得兌換碼失敗，略過靜態兌換碼:', error.message);
    return [];
  }
}

export function renderStaticContent(codes, fileName) {
  const text = TEXTS[fileName] || TEXTS['index.html'];
  const rows = codes.slice(0, 20).map((item) => {
    const reward = typeof item.reward === 'object' && item.reward
      ? item.reward[text.lang] || item.reward['zh-Hant-TW'] || item.reward.en
      : item.reward;
    const detail = [reward, item.expires && `${item.expires} ${text.until}`].filter(Boolean).join(' • ');
    return `<li data-expires="${item.expires || ''}" style="padding:12px 16px;margin-bottom:8px;border:1px solid rgba(255,255,255,.1);border-radius:12px;background:rgba(255,255,255,.03)"><strong style="color:#e72857">${escapeHtml(item.code)}</strong><div style="font-size:.85rem;color:rgba(255,255,255,.7)">${escapeHtml(detail)}</div></li>`;
  }).join('');

  const list = rows && `<h2 style="margin:0 0 16px;font-size:1rem;color:#e72857">${text.title}</h2><ul style="list-style:none;margin:0;padding:0">${rows}</ul>`;
  // 建置之後才過期的碼，打開頁面時先拿掉
  const cleanup = rows && `<script>(function(){var d=new Date(Date.now()+288e5).toISOString().slice(0,10).replace(/-/g,'/');document.querySelectorAll('#static-fallback-content [data-expires]').forEach(function(e){var x=e.getAttribute('data-expires');if(x&&x<d)e.remove()})})()</script>`;
  return `<div id="static-fallback-content" style="max-width:600px;margin:20px auto;padding:20px;color:#e7e7e7;font-family:Roboto,sans-serif">${list || ''}<p style="text-align:center;font-size:.85rem;color:#9e9e9e">${text.loading}</p></div>${cleanup || ''}`;
}

export function staticCodes() {
  let codes = [];
  let apiKey;

  return {
    name: 'static-codes',
    configResolved(config) {
      apiKey = config.env.VITE_API_KEY || process.env.VITE_API_KEY;
    },
    async buildStart() {
      codes = await fetchRedeemCodes(apiKey);
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html, { path }) {
        return html.replace(PLACEHOLDER, () => renderStaticContent(codes, path.split('/').pop() || 'index.html'));
      },
    },
  };
}

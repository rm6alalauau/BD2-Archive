// 每個論壇 API 給的欄位都不一樣，這裡整理成畫面用的同一種格式

const isVideo = (url) => /\.(mp4|webm|ogg)$/i.test((url || '').split(/[?#]/)[0])

// 巴哈沒有圖的文章會給一張灰色盾牌，當成沒有圖
const isBahamutShield = (url) => url.includes('protection-') && url.includes('.svg')

// PTT 的推文數顏色：爆紅、熱門、一般
const popularityColor = (count) => (count > 100 ? '#ff5252' : count >= 10 ? '#ffc107' : '#e72857')

const FORMATS = {
  Bahamut: (item) => ({
    image: isBahamutShield(item.imgSrc || '') ? '' : item.imgSrc,
    stats: [{ icon: 'mdi-thumb-up', value: item.gp }],
  }),
  NGAList: (item) => ({ count: item.replies, countColor: 'rgba(255, 255, 255, 0.7)' }),
  PTTList: (item) => ({ count: item.popularity, countColor: popularityColor(item.popularity) }),
  RedditPosts: (item) => ({
    image: item.image,
    stats: [
      { icon: 'mdi-arrow-up-bold', value: item.upvotes },
      { icon: 'mdi-comment', value: item.comments },
    ],
  }),
  NaverPosts: (item) => ({
    image: item.imageUrl,
    author: item.author,
    authorLink: item.userIdHash && `https://game.naver.com/profile/${item.userIdHash}/BrownDust2`,
    stats: [
      { icon: 'mdi-thumb-up', value: item.buffs },
      { icon: 'mdi-comment', value: item.comments },
    ],
  }),
}

export const FORUMS_WITH_THUMBNAILS = ['Bahamut', 'RedditPosts', 'NaverPosts']

export function toPosts(forum, items) {
  return items.map((item) => {
    const post = { title: item.title, link: item.link, ...FORMATS[forum](item) }
    // 影片沒有封面圖，縮圖的位置放播放圖示
    const video = isVideo(post.image)
    return {
      ...post,
      image: video ? '' : post.image || '',
      video,
      stats: post.stats?.filter(({ value }) => value !== undefined && value !== null),
    }
  })
}

export const toXCards = (items) =>
  items.map((item) => ({
    key: item.link,
    title: item.title,
    link: item.link,
    image: isVideo(item.image) ? '' : item.image || '',
    author: item.author,
    authorLink: item.authorProfile || item.link,
  }))

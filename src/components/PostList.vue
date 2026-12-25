<template>
  <!-- 論壇文章清單：巴哈、NGA、PTT、Reddit、Naver 共用，排法和 App 一樣 -->
  <div class="post-list">
    <article v-for="(post, index) in posts" :key="`${index}-${post.link}`" class="post">
      <div v-if="thumbnails" class="thumbnail">
        <v-icon v-if="post.video" class="play" size="28">mdi-play</v-icon>
        <PulseImage v-else :src="post.image" />
      </div>
      <span v-if="post.count !== undefined" class="count" :style="{ color: post.countColor }">
        {{ post.count }}
      </span>
      <div class="body">
        <a :href="post.link" target="_blank" rel="noopener" class="title">{{ post.title }}</a>
        <div v-if="post.author || post.stats" class="meta">
          <a
            v-if="post.author"
            :href="post.authorLink"
            target="_blank"
            rel="noopener"
            class="author"
          >{{ post.author }}</a>
          <span v-for="stat in post.stats" :key="stat.icon" class="stat">
            <v-icon size="14">{{ stat.icon }}</v-icon>{{ stat.value }}
          </span>
        </div>
      </div>
    </article>
  </div>
</template>

<script>
import PulseImage from './PulseImage.vue'

export default {
  name: 'PostList',
  components: { PulseImage },
  props: {
    posts: { type: Array, required: true },
    thumbnails: { type: Boolean, default: false },
  },
}
</script>

<style scoped>
.post-list {
  height: 300px;
  overflow-y: auto;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 24px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%);
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.3) transparent;
}

.post {
  position: relative;
  display: flex;
  gap: 12px;
  padding: 12px 16px;
}

.post:nth-child(odd) {
  background: rgba(255, 255, 255, 0.03);
}

.post:hover {
  background: rgba(255, 255, 255, 0.08);
}

.thumbnail {
  position: relative;
  flex: none;
  width: 96px;
  height: 72px;
  border-radius: 8px;
  overflow: hidden;
  background: #2a2a2a;
}

.play {
  position: absolute;
  inset: 0;
  margin: auto;
  color: #fff;
}

.count {
  flex: none;
  align-self: center;
  width: 40px;
  text-align: center;
  font-size: 0.9375rem;
  font-weight: 600;
}

.body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
}

.count + .body {
  align-self: center;
}

.title {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  overflow: hidden;
  overflow-wrap: anywhere;
  font-size: 0.875rem;
  line-height: 20px;
  color: inherit;
  text-decoration: none;
}

/* 整列都可以點，作者的連結疊在上面 */
.title::after {
  content: '';
  position: absolute;
  inset: 0;
}

.title:focus-visible {
  outline: none;
}

.title:focus-visible::after {
  outline: 2px solid #e72857;
  outline-offset: -2px;
}

.meta {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  font-size: 0.75rem;
  line-height: 16px;
  color: rgba(255, 255, 255, 0.6);
}

.author {
  position: relative;
  z-index: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: inherit;
  text-decoration: none;
}

.author:hover {
  text-decoration: underline;
}

.stat {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
</style>

<template>
  <v-row>
    <v-col>
      <!-- 使用虛擬滾動代替普通列表 -->
      <v-virtual-scroll
        :items="items"
        :item-height="64"
        height="300"
        class="virtual-scrollable-list"
      >
        <template v-slot:default="{ item, index }">
          <v-list-item
            :key="index"
            :href="item.link"
            target="_blank"
            rel="noopener"
            :class="['nga-list-item', { 'odd-item': index % 2 === 0, 'even-item': index % 2 !== 0 }]"
          >
            <v-list-item-title class="nga-text">{{ item.title }}</v-list-item-title>
          </v-list-item>
        </template>
      </v-virtual-scroll>
    </v-col>
  </v-row>
</template>

<script>
export default {
  name: "NGAList",
  props: {
    items: {
      type: Array,
      required: true,
    },
  },
};
</script>

<style scoped>
/* 虛擬滾動容器樣式 */
.virtual-scrollable-list {
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background-color: rgba(255, 255, 255, 0.02);
}

/* 自定義滾動條樣式 */
.virtual-scrollable-list :deep(.v-virtual-scroll__container) {
  scrollbar-width: thin;
  scrollbar-color: #5c8a10 transparent;
}

.virtual-scrollable-list :deep(.v-virtual-scroll__container)::-webkit-scrollbar {
  width: 6px;
}

.virtual-scrollable-list :deep(.v-virtual-scroll__container)::-webkit-scrollbar-track {
  background: transparent;
}

.virtual-scrollable-list :deep(.v-virtual-scroll__container)::-webkit-scrollbar-thumb {
  background-color: #5c8a10;
  border-radius: 3px;
}

.virtual-scrollable-list :deep(.v-virtual-scroll__container)::-webkit-scrollbar-thumb:hover {
  background-color: #7ba633;
}

/* 列表項目樣式 */
.nga-list-item {
  cursor: pointer;
  transition: background-color 0.2s ease;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.nga-list-item:hover {
  background-color: rgba(255, 255, 255, 0.1) !important;
}

.nga-list-item:last-child {
  border-bottom: none;
}

/* NGA 特有的交替背景色 */
.odd-item {
  background-color: #fff0cd;
}

.even-item {
  background-color: #fff8e7;
}

/* NGA 文字顏色 */
.nga-text {
  color: #1a3959;
}

</style>

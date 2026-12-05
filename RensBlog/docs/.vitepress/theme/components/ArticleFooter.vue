<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { articles } from '../data/articles'

const { page } = useData()

// 阅读顺序：My Life → 文章列表 → VitePress 示例文档
const readingOrder = [
  { title: 'My Life', link: '/MyLife' },
  ...articles.map((article) => ({
    title: article.title,
    link: article.link
  })),
  { title: 'Runtime API Examples', link: '/api-examples' },
  { title: 'Runtime API Examples', link: '/API-Examplr' }
]

const currentIndex = computed(() => {
  const path = '/' + (page.value.relativePath || '').replace(/\.md$/, '')
  return readingOrder.findIndex((item) => item.link === path)
})

const prev = computed(() =>
  currentIndex.value > 0 ? readingOrder[currentIndex.value - 1] : null
)

const next = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < readingOrder.length - 1
    ? readingOrder[currentIndex.value + 1]
    : null
)
</script>

<template>
  <footer v-if="prev || next" class="article-pager">
    <span v-if="!prev" class="article-pager__spacer" aria-hidden="true" />

    <a v-if="prev" class="article-pager__card" :href="withBase(prev.link)">
      <span>← 上一篇</span>
      <strong>{{ prev.title }}</strong>
    </a>

    <a
      v-if="next"
      class="article-pager__card article-pager__card--next"
      :href="withBase(next.link)"
    >
      <span>下一篇 →</span>
      <strong>{{ next.title }}</strong>
    </a>
  </footer>
</template>

<style scoped>
.article-pager {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-top: 44px;
  padding-top: 24px;
  border-top: 1px solid var(--kb-border);
}

.article-pager__card {
  display: block;
  padding: 16px;
  border: 1px solid var(--kb-border);
  border-radius: var(--kb-radius);
  background: var(--kb-surface);
  text-decoration: none;
  transition: border-color 0.18s ease, transform 0.18s ease;
}

.article-pager__card:hover {
  border-color: var(--kb-border-hover);
  transform: translateY(-1px);
}

.article-pager__card span {
  display: block;
  margin-bottom: 5px;
  font-size: 12px;
  color: var(--kb-text-3);
}

.article-pager__card strong {
  font-size: 14px;
  font-weight: 600;
  color: var(--kb-text);
}

.article-pager__card--next {
  text-align: right;
}

@media (max-width: 720px) {
  .article-pager {
    grid-template-columns: 1fr;
  }

  .article-pager__spacer {
    display: none;
  }

  .article-pager__card--next {
    text-align: left;
  }
}
</style>

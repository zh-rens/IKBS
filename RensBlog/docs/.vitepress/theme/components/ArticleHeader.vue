<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useData } from 'vitepress'
import { articles, categories } from '../data/articles'

const { page, frontmatter } = useData()

// aside 被关闭的页面（如文章归档页）不套用阅读页头部
const isReadingPage = computed(() => frontmatter.value.aside !== false)

const title = computed(() => frontmatter.value.title || page.value.title || '')

const relativePath = computed(() => (page.value.relativePath || '').replace(/\.md$/, ''))

const article = computed(() =>
  articles.find((item) => item.link === `/${relativePath.value}`)
)

const tags = computed<string[]>(() => {
  const raw = frontmatter.value.tags
  let parsed: string[] = []

  if (Array.isArray(raw)) {
    parsed = raw.map((tag) => String(tag).trim()).filter(Boolean)
  } else if (typeof raw === 'string') {
    parsed = raw
      .split(/[,，]/)
      .map((tag) => tag.trim())
      .filter(Boolean)
  }

  if (parsed.length) return parsed

  // 没有手写标签时按文章分类兜底，保证元信息行始终有内容
  const category = article.value
    ? categories.find((item) => item.key === article.value!.category)?.name
    : ''
  if (category) return [category]
  return ['文章']
})

// 服务端未注入预估时长时，用正文做一次兜底估算
const estimatedMinutes = ref(0)

const hasOwnReadingTime = computed(() => {
  const raw = frontmatter.value.readingTime ?? frontmatter.value.reading_time
  return raw !== undefined && raw !== null && String(raw).trim() !== ''
})

const readingTime = computed(() => {
  const raw = frontmatter.value.readingTime ?? frontmatter.value.reading_time
  if (raw !== undefined && raw !== null && String(raw).trim() !== '') {
    const text = String(raw).trim()
    if (/^约/.test(text)) return text
    if (/分钟|min/i.test(text)) return `约 ${text}`
    return `约 ${text} 分钟阅读`
  }
  return `约 ${estimatedMinutes.value || 1} 分钟阅读`
})

onMounted(() => {
  if (hasOwnReadingTime.value) return
  const root = document.querySelector('.VPDoc .vp-doc')
  const text = root?.textContent || ''
  const cjk = (text.match(/[\u3400-\u9fff]/g) || []).length
  const words = (text.match(/[A-Za-z0-9]+/g) || []).length
  estimatedMinutes.value = Math.max(1, Math.ceil(cjk / 350 + words / 200))
})

const date = computed(() => {
  const raw = frontmatter.value.date
  if (!raw) return ''
  if (typeof raw === 'string' && /^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10)
  const value = raw instanceof Date ? raw : new Date(String(raw))
  if (Number.isNaN(value.getTime())) return String(raw)
  const pad = (number: number) => String(number).padStart(2, '0')
  return `${value.getFullYear()}-${pad(value.getMonth() + 1)}-${pad(value.getDate())}`
})

const breadcrumb = computed(() => {
  const raw = frontmatter.value.breadcrumb
  if (typeof raw === 'string' && raw.trim()) return raw.trim()
  if (Array.isArray(raw)) return raw.filter(Boolean).join(' / ')

  const category = article.value
    ? categories.find((item) => item.key === article.value!.category)?.name
    : ''

  if (relativePath.value === 'MyLife') return 'My Life'
  if (category) return `Articles / ${category}`
  return 'Articles'
})
</script>

<template>
  <header v-if="isReadingPage" class="article-header">
    <div class="article-breadcrumb">{{ breadcrumb }}</div>
    <h1 class="article-title">{{ title }}</h1>
    <div class="article-meta">
      <span v-for="tag in tags" :key="tag" class="article-meta__pill">{{ tag }}</span>
      <span>{{ readingTime }}</span>
      <span v-if="date">{{ date }}</span>
      <span class="article-meta__sep">·</span>
      <span class="article-meta__site">RENSBLOG</span>
    </div>
  </header>
</template>

<style scoped>
.article-header {
  margin-bottom: 30px;
}

.article-breadcrumb {
  font-size: 13px;
  line-height: 1.6;
  color: var(--kb-text-3);
}

.article-title {
  margin: 14px 0 16px;
  font-size: clamp(30px, 4vw, 42px);
  line-height: 1.25;
  letter-spacing: -0.03em;
  font-weight: 800;
  color: var(--kb-text);
}

.article-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  line-height: 1.6;
  color: var(--kb-text-2);
}

.article-meta__pill {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--kb-selected);
  color: var(--kb-primary);
  font-weight: 600;
}

.article-meta__sep {
  color: var(--kb-text-3);
}

.article-meta__site {
  color: var(--kb-text-2);
}

@media (max-width: 720px) {
  .article-title {
    font-size: 30px;
  }
}
</style>

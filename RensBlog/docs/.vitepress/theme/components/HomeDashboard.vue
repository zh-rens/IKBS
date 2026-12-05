<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { articles, categories } from '../data/articles'
import myLifeRaw from '../../../MyLife.md?raw'

const active = ref('all')

const counts = computed<Record<string, number>>(() =>
  Object.fromEntries(
    categories.map((category) => [
      category.key,
      category.key === 'all'
        ? articles.length
        : articles.filter((article) => article.category === category.key).length
    ])
  )
)

const visibleArticles = computed(() =>
  active.value === 'all'
    ? articles
    : articles.filter((article) => article.category === active.value)
)

function resetFilter() {
  active.value = 'all'
}

// 首页 My Life 两张卡片的内容直接读取 MyLife.md，避免重复维护
function extractSection(source: string, id: string) {
  const marker = `{#${id}}`
  const markerIndex = source.indexOf(marker)
  if (markerIndex === -1) return ''

  const body = source.slice(source.indexOf('\n', markerIndex) + 1)
  const nextHeading = body.search(/^##\s/m)
  return (nextHeading === -1 ? body : body.slice(0, nextHeading)).trim()
}

const diaryEntries = extractSection(myLifeRaw, 'diary')
  .split(/^###\s+/m)
  .slice(1)
  .map((chunk) => {
    const lines = chunk.trim().split('\n')
    const date = (lines.shift() ?? '').trim()
    const text = lines.join(' ').replace(/\s+/g, ' ').replace(/\*\*/g, '').trim()
    return { date, text }
  })
  .filter((entry) => entry.date)
  .slice(0, 3)

const lifeGoals = extractSection(myLifeRaw, 'goals')
  .split('\n')
  .map((line) => line.trim())
  .filter((line) => /^[-*]\s+/.test(line))
  .map((line) => line.replace(/^[-*]\s+/, '').replace(/\*\*/g, ''))
  .slice(0, 5)
</script>

<template>
  <div class="kb-dashboard">
    <aside class="kb-sidebar">
      <nav class="kb-panel" aria-label="知识库目录">
        <p class="kb-panel__title">知识库目录</p>
        <ul class="kb-catalog">
          <li v-for="category in categories" :key="category.key">
            <button
              type="button"
              class="kb-catalog__item"
              :class="{ 'is-active': active === category.key }"
              :aria-current="active === category.key ? 'true' : undefined"
              @click="active = category.key"
            >
              <span>{{ category.name }}</span>
              <span class="kb-catalog__count">{{ counts[category.key] }}</span>
            </button>
          </li>
        </ul>
      </nav>

      <div class="kb-panel kb-hint">
        <p class="kb-panel__title">阅读提示</p>
        <p class="kb-hint__text">按 ⌘/Ctrl + K 快速搜索。</p>
        <button type="button" class="kb-hint__reset" @click="resetFilter">重置筛选</button>
      </div>
    </aside>

    <main class="kb-main">
      <header class="kb-section-head">
        <div>
          <h2 class="kb-section-title">最新文章</h2>
          <p class="kb-section-desc">按知识库方式组织，优先展示标题、摘要与分类。</p>
        </div>
        <span class="kb-section-count">共 {{ visibleArticles.length }} 篇</span>
      </header>

      <ul class="kb-article-list">
        <li v-for="article in visibleArticles" :key="article.link">
          <a class="kb-article-card" :href="withBase(article.link)">
            <div class="kb-article-card__text">
              <h3 class="kb-article-card__title">{{ article.title }}</h3>
              <p class="kb-article-card__desc">{{ article.description }}</p>
            </div>
            <span class="kb-article-card__arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M5 12h13M13 7l5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
          </a>
        </li>
      </ul>

      <section class="kb-showcase">
        <header class="kb-showcase__head">
          <div>
            <h2 class="kb-section-title">My Life</h2>
            <p class="kb-section-desc">日记与人生目标，记录阶段性的思考与长期方向。</p>
          </div>
          <a class="kb-copy" :href="withBase('/MyLife')">查看全部</a>
        </header>

        <div class="kb-code-grid">
          <a class="kb-code-card kb-life-card" :href="withBase('/MyLife#diary')" aria-label="查看全部日记">
            <div class="kb-code-card__tab">
              <span class="kb-code-card__dots" aria-hidden="true"><i /><i /><i /></span>
              <span class="kb-code-card__name">MyLife.md · 日记</span>
            </div>
            <div class="kb-life-body">
              <div v-for="entry in diaryEntries" :key="entry.date" class="kb-diary-entry">
                <p class="kb-diary-date">{{ entry.date }}</p>
                <p class="kb-diary-text">{{ entry.text }}</p>
              </div>
            </div>
          </a>

          <a class="kb-code-card kb-life-card" :href="withBase('/MyLife#goals')" aria-label="查看人生目标">
            <div class="kb-code-card__tab">
              <span class="kb-code-card__dots" aria-hidden="true"><i /><i /><i /></span>
              <span class="kb-code-card__name">MyLife.md · 人生目标</span>
            </div>
            <ul class="kb-goal-list">
              <li v-for="(goal, index) in lifeGoals" :key="index">{{ goal }}</li>
            </ul>
          </a>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.kb-dashboard {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  gap: 32px;
  max-width: 1056px;
  margin: 0 auto;
  padding: 40px 24px 80px;
}

.kb-sidebar {
  position: sticky;
  top: calc(var(--vp-nav-height) + 24px);
  align-self: start;
}

.kb-panel {
  padding: 14px 12px 12px;
  background: var(--kb-surface);
  border: 1px solid var(--kb-border);
  border-radius: var(--kb-radius);
}

.kb-panel + .kb-panel {
  margin-top: 16px;
}

.kb-panel__title {
  margin: 2px 8px 10px;
  padding: 0;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--kb-text-3);
}

.kb-catalog {
  margin: 0;
  padding: 0;
  list-style: none;
}

.kb-catalog__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  padding: 9px 10px;
  border: none;
  border-radius: calc(var(--kb-radius) - 2px);
  background: transparent;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  color: var(--kb-text-2);
  text-align: left;
  cursor: pointer;
  transition: background-color 0.18s ease, color 0.18s ease;
}

.kb-catalog__item:hover {
  background: var(--kb-surface-soft);
  color: var(--kb-text);
}

.kb-catalog__item.is-active {
  background: var(--kb-selected);
  color: var(--kb-primary);
  font-weight: 600;
}

.kb-catalog__count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 20px;
  padding: 0 7px;
  border-radius: 999px;
  background: var(--kb-surface-soft);
  font-size: 11px;
  font-weight: 800;
  color: var(--kb-text-3);
}

.kb-catalog__item.is-active .kb-catalog__count {
  background: var(--kb-surface);
  color: var(--kb-primary);
}

.kb-hint {
  padding: 16px;
}

.kb-hint .kb-panel__title {
  margin: 0 0 8px;
  padding: 0;
}

.kb-hint__text {
  margin: 0 0 14px;
  font-size: 12.5px;
  line-height: 1.65;
  color: var(--kb-text-2);
}

.kb-hint__reset {
  width: 100%;
  height: 34px;
  border: 1px solid var(--kb-border-strong);
  border-radius: calc(var(--kb-radius) - 2px);
  background: var(--kb-surface);
  font-family: inherit;
  font-size: 13px;
  color: var(--kb-primary);
  cursor: pointer;
  transition: border-color 0.18s ease, background-color 0.18s ease;
}

.kb-hint__reset:hover {
  border-color: var(--kb-accent);
  background: var(--kb-surface-soft);
}

.kb-main {
  min-width: 0;
}

.kb-section-head,
.kb-showcase__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
}

.kb-section-title {
  margin: 0;
  font-size: 23px;
  line-height: 1.25;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--kb-title);
}

.kb-section-desc {
  margin: 5px 0 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--kb-text-2);
}

.kb-section-count {
  flex-shrink: 0;
  padding-bottom: 2px;
  font-size: 13px;
  color: var(--kb-text-3);
}

.kb-article-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 18px 0 0;
  padding: 0;
  list-style: none;
}

.kb-article-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 20px 22px;
  background: var(--kb-surface);
  border: 1px solid var(--kb-border);
  border-radius: var(--kb-radius);
  box-shadow: var(--kb-shadow);
  text-decoration: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.kb-article-card:hover {
  border-color: var(--kb-border-hover);
  box-shadow: var(--kb-shadow-hover);
  transform: translateY(-1px);
}

.kb-article-card__text {
  min-width: 0;
}

.kb-article-card__title {
  margin: 0;
  font-size: 17px;
  font-weight: 800;
  line-height: 1.4;
  letter-spacing: -0.012em;
  color: var(--kb-text);
}

.kb-article-card__desc {
  margin: 6px 0 0;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  font-size: 14px;
  line-height: 1.72;
  color: var(--kb-text-2);
}

.kb-article-card__arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border: 1px solid var(--kb-border-strong);
  border-radius: 50%;
  color: var(--kb-primary);
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.kb-article-card__arrow svg {
  width: 18px;
  height: 18px;
}

.kb-article-card:hover .kb-article-card__arrow {
  background: var(--kb-primary);
  border-color: var(--kb-primary);
  color: var(--kb-on-primary);
}

.kb-showcase {
  margin-top: 44px;
}

.kb-copy {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  height: 34px;
  padding: 0 14px;
  border: 1px solid var(--kb-border-strong);
  border-radius: calc(var(--kb-radius) - 2px);
  background: var(--kb-surface);
  font-family: inherit;
  font-size: 13px;
  color: var(--kb-primary);
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.18s ease, border-color 0.18s ease;
}

.kb-copy:hover {
  border-color: var(--kb-accent);
  background: var(--kb-surface-soft);
}

.kb-code-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-top: 16px;
}

.kb-code-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  background: var(--kb-code-bg);
  border: 1px solid var(--kb-code-border);
  border-radius: var(--kb-radius);
}

.kb-code-card__tab {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 38px;
  padding: 0 14px;
  border-bottom: 1px solid var(--kb-code-border);
  background: var(--kb-code-tab-bg);
}

.kb-code-card__dots {
  display: inline-flex;
  gap: 5px;
}

.kb-code-card__dots i {
  display: block;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: rgba(200, 214, 232, 0.22);
}

.kb-code-card__name {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  color: #9fb4cd;
}

.kb-life-card {
  color: inherit;
  text-decoration: none;
  transition: border-color 0.2s ease;
}

.kb-life-card:hover {
  border-color: #2e4a70;
}

.kb-life-body {
  flex: 1;
  padding: 16px 18px;
  font-size: 12.5px;
  line-height: 1.8;
  color: #c8d6e8;
}

.kb-diary-entry + .kb-diary-entry {
  margin-top: 14px;
}

.kb-diary-date {
  margin: 0 0 3px;
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  color: #9cc7ee;
}

.kb-diary-text {
  display: -webkit-box;
  margin: 0;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  font-size: 13px;
  line-height: 1.7;
  color: #c8d6e8;
}

.kb-goal-list {
  flex: 1;
  margin: 0;
  padding: 16px 18px;
  list-style: none;
  font-size: 13px;
  line-height: 1.7;
}

.kb-goal-list li {
  position: relative;
  padding-left: 16px;
  color: #c8d6e8;
}

.kb-goal-list li + li {
  margin-top: 10px;
}

.kb-goal-list li::before {
  content: '';
  position: absolute;
  top: 8px;
  left: 2px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #7fb2e5;
}

@media (max-width: 900px) {
  .kb-dashboard {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    padding-top: 32px;
  }

  .kb-sidebar {
    position: static;
  }

  .kb-code-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 640px) {
  .kb-section-title {
    font-size: 19px;
  }

  .kb-article-card {
    padding: 16px 16px;
  }

  .kb-section-head,
  .kb-showcase__head {
    align-items: flex-start;
  }
}
</style>

<script setup lang="ts">
interface Article {
  date: string
  title: string
  link: string
}

interface Category {
  key: string
  name: string
  articles: Article[]
}

const categories: Category[] = [
  {
    key: 'personal',
    name: '个人想法',
    articles: [
      { date: '2026-10-30', title: '关于我对同性恋的思考', link: '/homosex' },
      { date: '2026-09-29', title: '留学信息汇总', link: '/StudyAbroad/留学信息汇总' },
      { date: '2026-09-16', title: '关于我接到的第一起投诉', link: '/First-Complaint' },
      { date: '2026-09-09', title: '我的学习生涯', link: '/My-Study-career' }
    ]
  },
  {
    key: 'tech',
    name: '技术文章',
    articles: [
      { date: '2026-09-10', title: '如何用 VitePress 搭建博客', link: '/Workflow-about-Establishing-Blog' }
    ]
  },
  {
    key: 'teaching',
    name: '教学资料',
    articles: [
      { date: '2026-10-01', title: '初中物理易错点汇总', link: '/Teacher/易错点汇总' },
      { date: '2026-10-01', title: '初中物理考点汇总', link: '/Teacher/考点汇总' },
      { date: '2026-09-13', title: 'Static-Electricty：静电', link: '/Static-Electricty' }
    ]
  }
]
</script>

<template>
  <div class="article-categories">
    <div v-for="cat in categories" :key="cat.key" class="cat-card">
      <div class="cat-title">{{ cat.name }}</div>
      <table class="cat-table">
        <thead>
          <tr>
            <th class="col-date">日期</th>
            <th class="col-title">标题</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="art in cat.articles" :key="art.link">
            <td class="col-date">{{ art.date }}</td>
            <td class="col-title">
              <a :href="art.link">{{ art.title }}</a>
            </td>
          </tr>
          <tr v-if="cat.articles.length === 0">
            <td colspan="2" class="empty">暂无文章</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.article-categories {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-top: 24px;
}

.cat-card {
  border: 1px solid var(--vp-c-divider);
  display: flex;
  flex-direction: column;
  background-color: var(--vp-c-bg);
  overflow: hidden;
}

.cat-title {
  padding: 14px 16px;
  font-size: 16px;
  font-weight: 600;
  text-align: center;
  color: var(--vp-c-text-1);
  background-color: var(--vp-c-bg-soft);
  border-bottom: 1px solid var(--vp-c-divider);
}

.cat-table {
  display: table;
  width: 100%;
  margin: 0;
  overflow-x: visible;
  border-collapse: collapse;
  font-size: 14px;
}

.cat-table thead th {
  text-align: left;
  padding: 10px 16px;
  background-color: var(--vp-c-bg-soft);
  border-bottom: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
  font-weight: 700;
}

.cat-table tbody tr {
  height: 52px;
}

.cat-table tbody td {
  padding: 10px 16px;
  border-bottom: 1px solid var(--vp-c-divider);
  vertical-align: middle;
}

.cat-table tbody tr:last-child td {
  border-bottom: none;
}

.cat-table tbody tr:hover {
  background-color: var(--vp-c-bg-soft);
}

.col-date {
  width: 96px;
  white-space: nowrap;
  color: var(--vp-c-text-2);
  font-size: 13px;
}

.col-title a {
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.col-title a:hover {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
}

.empty {
  text-align: center;
  color: var(--vp-c-text-3);
  padding: 24px 16px !important;
}

@media (max-width: 768px) {
  .article-categories {
    grid-template-columns: 1fr;
  }
}
</style>
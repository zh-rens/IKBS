import { data } from './articles.data'

export interface Article {
  title: string
  description: string
  link: string
  date: string
  category: string
}

export interface Category {
  key: string
  name: string
}

export const categories: Category[] = [
  { key: 'all', name: '全部文章' },
  { key: 'personal', name: '个人思想' },
  { key: 'tech', name: '技术文章' },
  { key: 'teaching', name: '教学资料' }
]

// 构建期由 articles.data.ts 扫描 docs 下的 Markdown 自动生成
export const articles: Article[] = data.map((article: Article) => ({ ...article }))

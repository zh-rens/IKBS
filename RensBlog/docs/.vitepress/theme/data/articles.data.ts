import { createContentLoader } from 'vitepress'

// 不进入文章列表的固定页面（文章统一放在三个分类目录下）
const EXCLUDED = new Set(['/', '/Articles', '/MyLife'])

function stripFrontmatter(source: string): string {
  return source.replace(/^---[\s\S]*?\n---\s*/, '')
}

function firstHeading(source: string): string {
  const match = stripFrontmatter(source).match(/^#\s+(.+)$/m)
  return match ? match[1].replace(/[#*_`]/g, '').trim() : ''
}

function buildExcerpt(source: string): string {
  const text = stripFrontmatter(source)
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~|\-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  return text.slice(0, 80)
}

function inferCategory(url: string): string {
  const folder = url.split('/')[1]
  if (folder === 'personal' || folder === 'tech' || folder === 'teaching') {
    return folder
  }
  return 'personal'
}

function normalizeUrl(url: string): string {
  return url.replace(/\.html$/, '').replace(/\/index$/, '/')
}

const CATEGORY_ALIASES: Record<string, string> = {
  personal: 'personal',
  个人思想: 'personal',
  tech: 'tech',
  技术文章: 'tech',
  teaching: 'teaching',
  教学资料: 'teaching'
}

function normalizeCategory(value: unknown, url: string): string {
  const raw = String(value || '').trim()
  return CATEGORY_ALIASES[raw] || inferCategory(url)
}

function formatDate(value: unknown): string {
  if (!value) return ''
  const date = value instanceof Date ? value : new Date(String(value))
  if (Number.isNaN(date.getTime())) return String(value)
  const pad = (number: number) => String(number).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export default createContentLoader(
  ['personal/*.md', 'tech/*.md', 'teaching/*.md'],
  {
    includeSrc: true,
    transform(raw: any[]) {
      return raw
        .filter(({ url, frontmatter }) => {
          const link = normalizeUrl(url)
          return !EXCLUDED.has(link) &&
            frontmatter.layout !== 'home' &&
            frontmatter.aside !== false &&
            frontmatter.draft !== true
        })
        .map(({ url, src, frontmatter }) => {
          const link = normalizeUrl(url)
          return {
            title: String(frontmatter.listTitle || frontmatter.title || firstHeading(src || '') || link),
            description: String(frontmatter.description || buildExcerpt(src || '')),
            link,
            date: formatDate(frontmatter.date),
            category: normalizeCategory(frontmatter.category, link)
          }
        })
        .sort((a, b) => b.date.localeCompare(a.date))
    }
  }
)

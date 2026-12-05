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
  { key: 'blog', name: '博客搭建' },
  { key: 'physics', name: '物理科普' },
  { key: 'teaching', name: '教学记录' },
  { key: 'essay', name: '个人随笔' },
  { key: 'md', name: 'Markdown 示例' }
]

export const articles: Article[] = [
  {
    title: '关于我对同性恋的思考',
    description: '欲望与身份：性取向议题中的生物基底与话语建构',
    link: '/homosex',
    date: '2026-10-30',
    category: 'essay'
  },
  {
    title: '初中物理考点汇总',
    description: '第十一章《机械功与机械能》考点与题型速览',
    link: '/Teacher/考点汇总',
    date: '2026-10-01',
    category: 'teaching'
  },
  {
    title: '初中物理易错点汇总',
    description: '按考点整理的易错清单与对照纠偏',
    link: '/Teacher/易错点汇总',
    date: '2026-10-01',
    category: 'teaching'
  },
  {
    title: '留学信息汇总',
    description: '在职教师身份与 CSC 申请的政策梳理',
    link: '/StudyAbroad/留学信息汇总',
    date: '2026-09-29',
    category: 'essay'
  },
  {
    title: 'The First Complaint',
    description: '教学途接到的第一起投诉',
    link: '/First-Complaint',
    date: '2026-09-16',
    category: 'essay'
  },
  {
    title: 'Static-Electricty',
    description: '静电：身边看不见的“小闪电”',
    link: '/Static-Electricty',
    date: '2026-09-13',
    category: 'physics'
  },
  {
    title: 'How to create Blog',
    description: '创建这个博客的流程，以及遇到的一些坑~',
    link: '/Workflow-about-Establishing-Blog',
    date: '2026-09-10',
    category: 'blog'
  },
  {
    title: '我的学习生涯',
    description: '人生规划与阶段目标的一些记录',
    link: '/My-Study-career',
    date: '2026-09-09',
    category: 'essay'
  },
  {
    title: 'Markdown Examples',
    description: 'Markdown 语法、代码高亮与自定义容器示例',
    link: '/markdown-examples',
    date: '2026-09-01',
    category: 'md'
  }
]

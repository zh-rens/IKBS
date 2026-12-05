// https://vitepress.dev/guide/custom-theme
import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import './style.css'
import Comment from './components/Comment.vue'
import HomeHero from './components/HomeHero.vue'
import HomeDashboard from './components/HomeDashboard.vue'
import ArticleHeader from './components/ArticleHeader.vue'
import ArticleAsideNote from './components/ArticleAsideNote.vue'
import ArticleFooter from './components/ArticleFooter.vue'
import ReadingProgress from './components/ReadingProgress.vue'

// 只负责注入阅读页插槽，顶部导航始终常驻
const CustomLayout = {
  setup() {
    return () =>
      h(DefaultTheme.Layout, null, {
        'doc-before': () => h(ArticleHeader),
        'aside-outline-after': () => h(ArticleAsideNote),
        'doc-after': () => [h(ArticleFooter), h(Comment), h(ReadingProgress)]
      })
  }
}

export default {
  extends: DefaultTheme,
  Layout: CustomLayout,
  enhanceApp({ app }) {
    app.component('HomeHero', HomeHero)
    app.component('HomeDashboard', HomeDashboard)
  }
} satisfies Theme

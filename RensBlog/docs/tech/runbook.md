---
title: RENSBLOG 使用说明书
description: 从新建文章、frontmatter 规范、预览构建到关键文件说明的完整操作手册
date: 2026-12-05
category: tech
tags: [VitePress, 使用说明, 写作流程]
outline: [2, 3]
---
# RENSBLOG 使用说明书

这份手册面向日常写作与站点维护，记录文章应该放在哪里、frontmatter 怎么写、如何预览和发布，以及改代码时最常接触的文件。

## 1. 快速开始

### 环境要求

- Node.js 18 或更高版本
- npm（随 Node.js 安装）

首次拉取项目后，在 `RensBlog` 目录执行：

```bash
npm install
```

### 常用命令

| 命令                     | 作用                                                             |
| ------------------------ | ---------------------------------------------------------------- |
| `npm run docs:dev`     | 启动本地开发服务器，默认 `http://localhost:5173`，修改会热更新 |
| `npm run docs:build`   | 生产构建，输出到 `docs/.vitepress/dist`                        |
| `npm run docs:preview` | 预览构建产物，默认 `http://localhost:4173`                     |

日常写作只需要 `docs:dev`；提交或部署前再跑一次 `docs:build`。

## 2. 项目结构

```text
RensBlog/
├── docs/
│   ├── personal/                  # 个人思想类文章
│   │   ├── homosex.md
│   │   ├── First-Complaint.md
│   │   ├── My-Study-career.md
│   │   ├── 留学信息汇总.md
│   │   └── image/                 # 文章配图，按文章分文件夹
│   ├── tech/                      # 技术文章
│   │   ├── Workflow-about-Establishing-Blog.md
│   │   └── runbook.md             # 本文
│   ├── teaching/                  # 教学资料
│   │   ├── Static-Electricty.md
│   │   ├── 考点汇总.md
│   │   └── 易错点汇总.md
│   ├── index.md                   # 首页入口
│   ├── Articles.md                # 文章归档页入口
│   ├── MyLife.md                  # My Life 页面，同时被首页两张卡片读取
│   ├── public/                    # 静态资源，如 logo.svg
│   └── .vitepress/                # 配置、主题、构建产物
├── package.json
└── node_modules/
```

文章必须放在 `personal`、`tech`、`teaching` 三个目录之一，首页和归档页会自动扫描，不需要手工登记。

## 3. 写一篇新文章

### 3.1 先选分类和目录

| 分类     | frontmatter 写法                                 | 目录               |
| -------- | ------------------------------------------------ | ------------------ |
| 个人思想 | `category: personal` 或 `category: 个人思想` | `docs/personal/` |
| 技术文章 | `category: tech` 或 `category: 技术文章`     | `docs/tech/`     |
| 教学资料 | `category: teaching` 或 `category: 教学资料` | `docs/teaching/` |

分类名会显示在首页「知识库目录」、Articles 页分组和文章标签中。目录名与分类 key 对应，建议保持一致。

### 3.2 创建文件

在对应目录下新建 `.md` 文件，例如：

```text
docs/tech/how-to-use-vitepress.md
```

生成的文章地址就是文件路径去掉 `.md`：

```text
/tech/how-to-use-vitepress
```

文件名可以使用中文，但 URL 中会被编码；如果希望链接更干净，建议用英文或拼音命名。文件名一旦改变，文章 URL 也会改变。

### 3.3 frontmatter 规范

文件开头必须是一段 YAML frontmatter，基础模板如下：

```yaml
---
title: 文章标题
listTitle: 首页卡片短标题
description: 一句话说明这篇文章讲什么
date: 2026-12-05
category: tech
tags: [VitePress, 使用说明]
readingTime: 8
outline: [2, 3]
draft: false
---
```

字段说明：

| 字段            | 是否必填 | 作用                                                     |
| --------------- | -------- | -------------------------------------------------------- |
| `title`       | 建议必填 | 文章页标题、搜索结果标题；不写时取正文第一个 H1          |
| `listTitle`   | 可选     | 首页和 Articles 页卡片显示的短标题；不写时用 `title`   |
| `description` | 建议必填 | 首页卡片摘要；不写时自动截取正文前 80 个字符             |
| `date`        | 必填     | 发布日期，格式 `YYYY-MM-DD`，用于首页和归档排序        |
| `category`    | 必填     | `personal` / `tech` / `teaching`，也支持中文分类名 |
| `tags`        | 可选     | 标签数组；不写时自动使用分类名作为标签                   |
| `readingTime` | 可选     | 预估阅读分钟数；不写时按正文自动估算                     |
| `outline`     | 可选     | 目录层级，默认只收 H2；写 `[2, 3]` 可同时收 H3         |
| `draft`       | 可选     | `true` 时不出现在首页、Articles 和上一篇/下一篇中      |
| `breadcrumb`  | 可选     | 自定义面包屑；默认是 `Articles / 分类名`               |

三个分类的完整示例：

```yaml
---
title: 我对某个问题的思考
description: 一段个人经历的记录与反思
date: 2026-12-05
category: personal
tags: [随笔, 思考]
---
```

```yaml
---
title: 用 VitePress 搭建知识库
description: 从目录结构到自动文章列表的实践记录
date: 2026-12-05
category: tech
tags: [VitePress, 前端]
---
```

```yaml
---
title: 初中物理易错点整理
description: 按考点归纳的易错清单与对照纠偏
date: 2026-12-05
category: teaching
tags: [物理, 初中]
outline: [2, 3]
---
```

### 3.4 正文格式

推荐结构：

```markdown
# 文章标题

开头一段说明这篇文章要解决什么问题。

## 第一节

正文……

### 子小节

需要出现在目录里时，在 frontmatter 写 `outline: [2, 3]`。

## 第二节

正文……
```

约定：

- 一篇只用一个 `#` 作为文章 H1，与 `title` 保持一致。
- `##` 是目录的默认层级；`###` 默认不进目录。
- 代码块标注语言，例如 ` ```ts `、` ```bash `、` ```yaml `，代码高亮主题已统一。
- 行内公式用 `$E=mc^2$`，独立公式用 `$$ ... $$`，渲染由 KaTeX 处理。
- 表格、引用、任务列表等 VitePress 原生 Markdown 语法都可以直接使用。
- 站内链接建议使用绝对路径，例如 `/tech/runbook`，移动文章后记得同步更新。

### 3.5 文章配图

图片放在文章同级的 `images/` 或 `image/` 目录中，用相对路径引用：

```text
docs/tech/images/example.png
```

```markdown
![示例图](images/example.png)
```

注意事项：

- 不要使用 `/images/example.png` 这种站根路径，除非图片确实放在 `docs/public/`。
- 移动或重命名文章时，图片目录要一起移动，否则相对路径会失效。
- 构建后图片会被复制并自动加哈希，不需要手动处理资源路径。

### 3.6 本地预览与检查

```bash
npm run docs:dev
```

打开浏览器后检查：

- 首页「最新文章」是否出现新文章，分类计数是否加 1。
- Articles 页是否进入对应分类表格。
- 文章页面包屑、标题、标签、阅读时长、日期是否正确。
- 左侧「本页目录」是否包含预期的小节。
- 图片、公式、代码块是否正常。
- 文末上一篇/下一篇是否指向预期文章。

## 4. 自动生效的部分

新增文章后不需要修改任何数组或页面，构建期会自动完成以下工作：

| 功能                   | 数据来源                                                        |
| ---------------------- | --------------------------------------------------------------- |
| 首页最新文章、分类数量 | 扫描三个分类目录下的 Markdown                                   |
| Articles 页分类表格    | 同一份扫描结果，按 `category` 分组                            |
| 文章面包屑、标签兜底   | frontmatter 与分类名映射                                        |
| 预估阅读时长           | 未写 `readingTime` 时按中文 350 字/分钟、英文 200 词/分钟估算 |
| 本页目录               | Markdown 标题层级与 `outline` 配置                            |
| 上一篇 / 下一篇        | 按日期倒序的文章列表，前面固定接 My Life                        |
| 本地搜索               | VitePress 构建时自动索引所有页面                                |
| 阅读进度条             | 文章页自动显示，无需配置                                        |

排序规则是 `date` 倒序；没有写 `date` 的文章会排在最后。

## 5. 重要文件说明

| 文件                                                       | 作用                                                                   |
| ---------------------------------------------------------- | ---------------------------------------------------------------------- |
| `docs/.vitepress/config.mts`                             | 站点标题、导航、本地搜索、KaTeX 公式、目录层级、阅读时长估算           |
| `docs/.vitepress/theme/index.ts`                         | 主题入口，继承默认主题并注入文章头部、目录说明、文末导航、进度条和评论 |
| `docs/.vitepress/theme/style.css`                        | 全站设计变量、科研风配色、首页布局、文章阅读版式和深色模式             |
| `docs/.vitepress/theme/data/articles.data.ts`            | 构建期扫描三个文章目录，生成标题、摘要、链接、日期、分类               |
| `docs/.vitepress/theme/data/articles.ts`                 | 导出文章数据，并维护三个分类的显示名称与顺序                           |
| `docs/.vitepress/theme/components/HomeHero.vue`          | 首页首屏标题、诗句、搜索框和入口按钮                                   |
| `docs/.vitepress/theme/components/HomeDashboard.vue`     | 首页知识库目录、最新文章列表、My Life 两张卡片                         |
| `docs/.vitepress/theme/components/ArticleHeader.vue`     | 文章面包屑、标题、标签、阅读时长、日期                                 |
| `docs/.vitepress/theme/components/ArticleFooter.vue`     | 文末上一篇 / 下一篇                                                    |
| `docs/.vitepress/theme/components/ArticleAsideNote.vue`  | 左侧目录下方的作者与版权说明                                           |
| `docs/.vitepress/theme/components/ReadingProgress.vue`   | 文章顶部阅读进度条                                                     |
| `docs/.vitepress/theme/components/ArticleCategories.vue` | Articles 归档页的分类表格                                              |
| `docs/.vitepress/theme/components/Comment.vue`           | 文章底部 Giscus 评论                                                   |
| `docs/index.md`                                          | 首页入口，挂载 `HomeHero` 和 `HomeDashboard`                       |
| `docs/Articles.md`                                       | 文章归档页入口，挂载 `ArticleCategories`                             |
| `docs/MyLife.md`                                         | My Life 正文，同时被首页两张卡片通过 `?raw` 读取                     |
| `docs/public/logo.svg`                                   | 站点 logo                                                              |
| `package.json`                                           | 依赖与 `docs:dev`、`docs:build`、`docs:preview` 脚本             |
| `docs/.vitepress/dist/`                                  | 构建产物，自动生成，不要手工修改                                       |

## 6. 注意事项

- 文章只能放在 `personal`、`tech`、`teaching` 三个目录下；放在 `docs/` 根目录不会被文章扫描器收录。
- `category` 不要写错。写错时会按目录兜底，但首页筛选、Articles 分组和标签可能不符合预期。
- `date` 使用 `YYYY-MM-DD`，不要写 `2026/12/05` 或中文日期，避免排序异常。
- `title` 决定文章页标题，`listTitle` 只影响列表卡片；两者可以不同，但建议语义一致。
- 移动或重命名文章会改变 URL。站外链接、收藏和分享链接需要同步更新。
- 一篇只写一个 H1；目录默认只收 H2，需要 H3 时写 `outline: [2, 3]`。
- 图片使用相对路径，并随文章目录一起移动。
- `draft: true` 只会把文章从首页、归档和上一篇/下一篇中隐藏，页面本身仍会被构建并可通过 URL 访问；需要完全下线时请删除或移出文章目录。
- 不要直接编辑 `docs/.vitepress/dist/`，它是构建产物，下次构建会被覆盖。
- 公式样式通过 CDN 加载 KaTeX CSS；离线预览时公式可能没有完整样式，但渲染本身由本地 KaTeX 完成。
- 首页、分类计数、上一篇/下一篇都依赖同一份构建期扫描结果，不要手工维护文章列表。

## 7. 常见问题

| 现象                 | 排查方向                                                                                                             |
| -------------------- | -------------------------------------------------------------------------------------------------------------------- |
| 新文章没有出现在首页 | 是否放在三个分类目录下；`category` 是否合法；`date` 是否存在；是否写了 `draft: true`；开发服务器是否已重新加载 |
| 左侧目录为空         | 正文是否只有 H1 和 H3；补 H2，或写 `outline: [2, 3]`                                                               |
| 标签显示成「文章」   | 文章未被扫描，或所在目录/分类不在三类之中                                                                            |
| 图片不显示           | 相对路径是否以文章所在目录为基准；移动文章时图片是否一起移动                                                         |
| 旧链接 404           | 文章被移动或重命名，使用新的文件路径 URL                                                                             |
| 构建失败             | 检查 frontmatter 的 `---` 是否闭合、YAML 缩进、代码块是否闭合、Node 版本是否满足要求                               |
| 分类数量不对         | 检查 `category` 拼写，确认是 `personal`、`tech`、`teaching` 或对应中文名                                     |
| 日期显示异常         | 统一使用 `YYYY-MM-DD`，避免时区和斜杠格式                                                                          |

## 8. 发布前检查清单

- 本地运行 `npm run docs:dev`，完整读一遍新文章。
- 首页最新文章、分类计数、Articles 页表格都已包含新文章。
- 文章页标题、标签、阅读时长、日期、面包屑正确。
- 本页目录能高亮当前小节，文末上一篇/下一篇正确。
- 图片、代码块、公式、外链均可正常打开。
- 手机宽度和深色模式下排版正常。
- 执行 `npm run docs:build` 无报错。
- 执行 `npm run docs:preview` 抽查构建产物。
- 提交源码时不要把临时文件、草稿或无关图片一起提交。

## 9. 维护建议

- 只改配色或间距：优先改 `docs/.vitepress/theme/style.css` 中的 CSS 变量。
- 改导航、站点标题、搜索文案：改 `docs/.vitepress/config.mts`。
- 改首页结构：改 `HomeHero.vue` 和 `HomeDashboard.vue`。
- 改文章头部或文末导航：改 `ArticleHeader.vue` 和 `ArticleFooter.vue`。
- 增加新分类：需要同时修改 `articles.ts` 的分类表、`articles.data.ts` 的扫描目录和分类兜底；如果只是写文章，保持现有三类即可。
- `docs/.vitepress/dist` 目前是构建产物；如果后续改为 CI 自动构建部署，建议把该目录加入忽略列表，避免提交生成文件。

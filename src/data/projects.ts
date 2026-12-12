import type { ApproachStep, Project } from '@/types'

/**
 * 作品数据。
 *
 * 事实来源（2026-12-12 通过 GitHub API / 站点 metadata 核对）：
 * - DeepTouch          https://deeptouch.space/  <meta name="description">
 * - Card-Preview       https://github.com/xiangsxuan2/Card-Preview （仓库 description + 在线 demo）
 * - Code2LlmPrompt     https://github.com/xiangsxuan2/Code2LlmPrompt （README）
 * - ListMyStarts       https://github.com/xiangsxuan2/ListMyStarts （README）
 * - WinLauncher        https://github.com/xiangsxuan2/WinLauncher （README）
 *
 * 刻意没有放进来的两个（详见 README「内容取舍说明」）：
 * - IntelliSenseLocalizer：仓库 fork 自 stratosblue/IntelliSenseLocalizer，不是团队原创。
 * - BaiNiLanCheck：仓库 404，无法确认是否存在，产品描述也无从核实。
 * 需要展示时，补上事实依据后按同样的结构加一条。
 */
export const featuredProjects: Project[] = [
  {
    id: 'deeptouch',
    title: 'DeepTouch',
    subtitle: '一个关于自己与关系的地方',
    tagline: '先答一题，看见自己的一个模式。',
    description:
      '一个关于自我认知与关系的轻量产品。按友情、亲密、自我、沟通、家庭分类，每道题只回答一个问题就能看见自己的一个行为模式；也可以发给对方，看看两个人哪里不一样。不用注册、不上传、全站免费，答完即看。',
    year: '2026',
    role: 'Product & Engineering',
    tags: ['Product', 'Mobile Web', 'Privacy-first'],
    status: 'live',
    cover: 'shots/deeptouch.webp',
    coverAlt: 'DeepTouch 首屏界面',
    monogram: 'DT',
    links: [{ label: 'Open DeepTouch', href: 'https://deeptouch.space/', kind: 'site' }],
  },
  {
    id: 'card-preview',
    title: '五张牌',
    subtitle: '竖屏扑克 Roguelite',
    tagline: '五张牌一局，在手牌与牌型之间做取舍。',
    description:
      '一款竖屏扑克 Roguelite 小游戏，浏览器打开即玩，单手也能打一局。正式版 12 关加无尽模式，每 4 轮一个章节，带商店与关底 Boss；另有新手辅助降低前几关难度。当前线上是 v0.2.0 的可玩构建。',
    year: '2026',
    role: 'Engineering',
    tags: ['Game', 'Roguelite', 'Mobile Web'],
    status: 'live',
    cover: 'shots/card-preview.webp',
    coverAlt: '五张牌游戏截图',
    monogram: '5C',
    links: [
      {
        label: 'Play Now',
        href: 'https://xiangsxuan2.github.io/Card-Preview/',
        kind: 'demo',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/xiangsxuan2/Card-Preview',
        kind: 'github',
      },
    ],
  },
]

export const exploringProject: Project = {
  id: 'global-trade',
  title: 'Global Trade',
  subtitle: '外贸方向的新项目',
  tagline: '把产品开发能力放进真实的商业场景。',
  description:
    '正在规划和准备中的方向。我们想把过去在产品与技术上的积累，用到真实的外贸业务场景里 —— 具体产品形态还在验证中，等做出可以看的东西再放上来。',
  year: '2026',
  role: 'In Progress',
  tags: ['Exploring', 'B2B'],
  status: 'exploring',
  monogram: 'GT',
  links: [],
}

/**
 * 轻量工具集：只放原创、且能给出仓库依据的项目。
 * 展示原则见原文档：一句介绍 + 技术标签 + 入口，不占大版面。
 */
export const utilityProjects: Project[] = [
  {
    id: 'code2llmprompt',
    title: 'Code2LlmPrompt',
    subtitle: '代码转 LLM 提示词',
    tagline: '把整个代码目录一键变成 AI 能读懂的提示词。',
    description:
      'code2prompt 的可视化外壳：选择目录、配置过滤规则，一键生成保留目录结构与注释的 Markdown / JSON / XML 提示词，并实时估算 token。',
    year: '2025',
    role: 'Windows · .NET 8',
    tags: ['C#', 'WPF', 'MIT'],
    status: 'live',
    monogram: 'CL',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/xiangsxuan2/Code2LlmPrompt',
        kind: 'github',
      },
    ],
  },
  {
    id: 'listmystarts',
    title: 'ListMyStarts',
    subtitle: 'Star 列表自动备份',
    tagline: '让 GitHub Action 每天替你整理 Star 过的仓库。',
    description:
      '定时抓取自己 Star 过的仓库并生成 Markdown 汇总文件，方便阅读与备份；部署方式是 fork 后改一行用户名。',
    year: '2026',
    role: 'GitHub Action',
    tags: ['C#', 'Automation'],
    status: 'live',
    monogram: 'LM',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/xiangsxuan2/ListMyStarts',
        kind: 'github',
      },
    ],
  },
  {
    id: 'winlauncher',
    title: 'WinLauncher',
    subtitle: 'Windows 应用启动器',
    tagline: '把 macOS Launchpad 的手感带到 Windows。',
    description:
      '面向 Windows 的现代化应用启动器：多策略扫描已安装应用、拼音与模糊搜索、Fluent Design 与毛玻璃视觉，MVVM + 依赖注入结构。',
    year: '2025',
    role: 'Windows · .NET 8',
    tags: ['C#', 'WPF', 'Fluent'],
    status: 'live',
    monogram: 'WL',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/xiangsxuan2/WinLauncher',
        kind: 'github',
      },
    ],
  },
]

export const approachSteps: ApproachStep[] = [
  {
    id: 'discover',
    label: 'Discover',
    labelZh: '发现问题',
    detail: '先弄清楚真实场景里到底卡在哪，而不是先想功能。',
  },
  {
    id: 'define',
    label: 'Define',
    labelZh: '定义需求',
    detail: '把问题收敛成一句可以被判断的产品定义。',
  },
  {
    id: 'design',
    label: 'Design',
    labelZh: '设计体验',
    detail: '用最小可行的交互把核心流程跑通。',
  },
  {
    id: 'build',
    label: 'Build',
    labelZh: '工程实现',
    detail: '直接写、直接跑，把设计变成可点击的东西。',
  },
  {
    id: 'deliver',
    label: 'Deliver',
    labelZh: '上线交付',
    detail: '部署到公网，用真实链接代替提案。',
  },
]

import type { Member, NavItem, SiteLink } from '@/types'

/**
 * 站点级配置：改这里就能改全站。
 *
 * 中英分工（见原文档「中英文排版规范」）：
 * 中文承担信息，英文只负责气质，只允许出现在四类位置 ——
 * 首屏主标语、章节小号副标、成员姓名与职位副标、专有名词。
 * 团队名「丞象组合」只出现中文，不配英文副标。
 */
export const site = {
  name: '丞象组合',
  tagline: 'BUILD IDEAS. MAKE THINGS REAL.',
  heroLineOne: 'BUILD IDEAS.',
  heroLineTwo: 'MAKE THINGS',
  heroLineTwoEmphasis: 'real.',
  /**
   * 首屏副标题：中文说清做什么，英文降级成一行小字。
   * 中文拆成两段，是为了让窄屏在逗号处换行，而不是从「想法」中间劈开。
   */
  subtitleZhLead: '用产品思维与工程能力，',
  subtitleZhRest: '把想法一步步做成能用的产品。',
  subtitleEn:
    'We turn ideas into products through product thinking, engineering, and continuous exploration.',
  aboutTitle: '好的产品始于对问题的理解',
  aboutParagraphs: [
    '我们相信，好的产品始于对问题的理解。',
    '从产品构思、需求分析到技术实现，我们尝试用更直接的方式，把想法变成真正可以使用的产品。',
    '两个人，两条互补的能力线：一端负责看清问题、定义产品；一端负责把定义变成可以运行的东西。中间没有传话的损耗。',
  ],
  worksTitle: '两个从 0 到上线的产品',
  worksIntro: '两个产品都是从第一个问题一路做到上线链接，中间没有提案环节。',
  exploringTitleLead: '把产品能力，',
  exploringTitleRest: '带进真实的',
  exploringTitleEmphasis: '外贸场景',
  exploringBadge: '开发中',
  toolsTitle: '小工具，真问题',
  toolsLine: 'Small Tools. Practical Ideas.',
  approachTitle: '我们怎么做',
  contactLine: '想法到处都是，',
  contactLineEmphasis: '我们一起把它做出来。',
  contactLineEn: "Ideas are everywhere. Let's build something real.",
  footerNote: '两个人的产品工作室，产品与工程在同一间屋子里。',
  year: '2026',
} as const

export const nav: NavItem[] = [
  { id: 'about', label: '关于', labelEn: 'About' },
  { id: 'team', label: '团队', labelEn: 'Team' },
  { id: 'works', label: '作品', labelEn: 'Works' },
  { id: 'exploring', label: '探索', labelEn: 'Exploring' },
  { id: 'tools', label: '工具', labelEn: 'Tools' },
  { id: 'approach', label: '方式', labelEn: 'Approach' },
  { id: 'contact', label: '联系', labelEn: 'Contact' },
]

export const members: Member[] = [
  {
    id: 'william',
    name: '威廉陈',
    latin: 'William Chen',
    role: '产品经理',
    roleEn: 'PRODUCT / STRATEGY',
    monogram: 'WC',
    focus: ['问题发现', '产品定义', '体验设计'],
    duties: [
      '产品构思与创意探索',
      '需求分析与问题识别',
      '产品定位与功能规划',
      '产品体验与交互设计',
      '推动产品从想法走向实际应用',
    ],
    statement:
      '把模糊的需求收敛成一个可以被判断的产品问题，再把它翻译成清晰的功能与体验。',
  },
  {
    id: 'blaze',
    name: '大象',
    latin: 'Blaze Xiang',
    role: '技术开发',
    roleEn: 'ENGINEERING / DEVELOPMENT',
    monogram: 'BX',
    focus: ['架构设计', '全栈实现', 'AI 集成'],
    duties: [
      '技术架构设计',
      '前后端开发',
      'AI 模型与 API 集成',
      '数据处理与自动化',
      '产品工程实现与部署',
    ],
    statement:
      '从需求到技术方案，从原型到实际产品，独立完成产品的工程实现与上线。',
  },
]

/**
 * 联系方式：GitHub / DeepTouch / 邮箱，三个已经确认可用的入口。
 * 需要加微信或飞书时，在这里追加一条即可（Contact 区块会自动渲染）。
 * 不要填未经确认的地址 —— 宁可少一个入口，也不要给访问者一个死链。
 */
export const contacts: SiteLink[] = [
  { label: 'GitHub', href: 'https://github.com/xiangsxuan2', kind: 'github' },
  { label: 'DeepTouch', href: 'https://deeptouch.space/', kind: 'site' },
  {
    label: '邮箱',
    href: 'mailto:xiangshouxuan@foxmail.com',
    display: 'xiangshouxuan@foxmail.com',
    kind: 'mail',
  },
]

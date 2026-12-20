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
    '好的产品不是想法多，而是把一个真实问题收得足够窄，再把它做完整。',
    '从产品构思、需求分析到技术实现，我们尝试用更直接的方式，把想法变成真正可以使用的产品。',
    '我们更愿意用能跑的东西说话：可点开的链接、可下载的安装包、能复现的演示。',
  ],
  worksTitle: '四件从 0 到上线的产品',
  worksIntro: '四件都是从第一个问题一路做到上线链接，中间没有提案环节。',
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
  { id: 'case', label: '案例', labelEn: 'Case study' },
  { id: 'approach', label: '方式', labelEn: 'Approach' },
  { id: 'contact', label: '联系', labelEn: 'Contact' },
]

export const members: Member[] = [
  {
    id: 'william',
    name: '威廉陈',
    latin: 'William Chen',
    role: '产品经理',
    roleEn: 'Product & Strategy',
    monogram: 'WC',
    focus: ['国际贸易背景', '产品规划', '需求分析', '体验设计'],
    duties: [
      '产品构思与创意探索',
      '需求分析与问题识别',
      '产品定位与功能规划',
      '产品体验与交互设计',
      '推动产品从想法走向实际应用',
    ],
    statement:
      '国际贸易专业背景，拥有多年外贸企业从业经验，熟悉外贸业务流程与实际业务场景。擅长从业务需求出发，挖掘用户痛点，将行业经验转化为产品设计与解决方案。',
  },
  {
    id: 'blaze',
    name: '大象',
    latin: 'Blaze Xiang',
    role: '核心开发工程师',
    roleEn: 'Engineering & Development',
    monogram: 'BX',
    focus: ['大型项目经验', '系统架构', '全栈开发', 'AI 集成'],
    duties: [
      '技术架构设计',
      '前后端开发',
      'AI 模型与 API 集成',
      '数据处理与自动化',
      '产品工程实现与部署',
    ],
    statement:
      '拥有多年大型项目研发经验，曾担任核心开发工程师，具备扎实的系统架构设计与全栈开发能力。擅长复杂业务系统的设计与实现，能够独立完成从技术选型、架构设计到开发部署的全过程。',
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

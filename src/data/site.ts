import type { Member, NavItem, SiteLink } from '@/types'

/**
 * 站点级配置：改这里就能改全站。
 * 团队名目前是占位，等确定后只改 name / nameEn 两个字段。
 */
export const site = {
  name: 'MAKEREAL',
  nameZh: '造物二人组',
  tagline: 'BUILD IDEAS. MAKE THINGS REAL.',
  heroLineOne: 'BUILD IDEAS.',
  heroLineTwo: 'MAKE THINGS',
  heroLineTwoEmphasis: 'real.',
  subtitle:
    'We turn ideas into products through product thinking, engineering, and continuous exploration.',
  subtitleZh:
    '我们不只讨论想法，也不只编写代码。我们关注真实问题，理解产品，并且有能力把想法变成实际作品。',
  aboutTitle: '好的产品始于对问题的理解',
  aboutParagraphs: [
    '我们相信，好的产品始于对问题的理解。',
    '从产品构思、需求分析到技术实现，我们尝试用更直接的方式，把想法变成真正可以使用的产品。',
    '两个人，两条互补的能力线：一端负责看清问题、定义产品；一端负责把定义变成可以运行的东西。中间没有传话的损耗。',
  ],
  worksTitle: 'Selected Works',
  worksIntro:
    'Two products, built end to end — from the first question to the deployed link.',
  exploringTitle: 'Exploring',
  exploringLine: 'Exploring New Possibilities in Global Trade.',
  toolsTitle: 'Small Tools',
  toolsLine: 'Small Tools. Practical Ideas.',
  approachTitle: 'How We Work',
  contactLine: 'Ideas are everywhere.',
  contactLineEmphasis: "Let's build something real.",
  footerNote: 'A two-person product studio. Design and engineering in the same room.',
  year: '2026',
} as const

export const nav: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'team', label: 'Team' },
  { id: 'works', label: 'Works' },
  { id: 'exploring', label: 'Exploring' },
  { id: 'tools', label: 'Tools' },
  { id: 'approach', label: 'Approach' },
  { id: 'contact', label: 'Contact' },
]

export const members: Member[] = [
  {
    id: 'william',
    name: '威廉陈',
    latin: 'William Chen',
    role: '产品经理',
    roleEn: 'PRODUCT / STRATEGY',
    monogram: 'WC',
    focus: ['Problem finding', 'Product definition', 'Experience design'],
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
    id: 'elephant',
    name: '大象',
    latin: 'Elephant',
    role: '技术开发',
    roleEn: 'ENGINEERING / DEVELOPMENT',
    monogram: 'EL',
    focus: ['Architecture', 'Full-stack build', 'AI integration'],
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
 * 联系方式：目前只用已经确认可用的两个入口。
 * 需要加邮箱/微信/飞书时，在这里追加一条即可（Contact 区块会自动渲染）。
 * 不要填未经确认的邮箱地址 —— 宁可少一个入口，也不要给访问者一个死链。
 */
export const contacts: SiteLink[] = [
  { label: 'GitHub', href: 'https://github.com/xiangsxuan2', kind: 'github' },
  { label: 'DeepTouch', href: 'https://deeptouch.space/', kind: 'site' },
]

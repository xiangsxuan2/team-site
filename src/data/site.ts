import type { Member, SiteLink } from '@/types'

export const site = {
  name: '丞象组合',
  heroLineOne: 'BUILD IDEAS.',
  heroLineTwo: 'MAKE THINGS',
  heroLineTwoEmphasis: 'real.',
  tagline: '懂业务，也能把 AI 产品做出来。',
  intro: ['一位拥有多年外贸经验的产品经理，', '一位拥有大型项目研发经验的全栈工程师。'],
  mission: ['我们从真实业务中发现问题，设计解决方案，', '独立完成从原型到上线的全过程。'],
  teamTitle: '两个人，两种互补的经验',
  worksTitle: '我们既用 AI 创造产品，也用 AI 改进创造产品的过程。',
  contactLine: '期待在现场，',
  contactLineEmphasis: '碰撞出一些有趣的想法。',
} as const

export const nav = [
  { id: 'team', label: '团队', labelEn: 'Team' },
  { id: 'works', label: '作品', labelEn: 'Selected works' },
  { id: 'hackathon', label: '黑客松', labelEn: 'Hackathon' },
  { id: 'contact', label: '联系', labelEn: 'Contact' },
] as const

export const members: Member[] = [
  {
    name: '威廉陈',
    latin: 'William Chen',
    role: '产品经理',
    monogram: 'WC',
    experience: '国际贸易专业背景，多年外贸企业从业经验，熟悉一线业务流程与痛点。',
    expertise: '擅长从真实场景中找出值得解决的问题，把复杂的业务要求拆成清晰的产品功能和交互流程。',
    focus: ['国际贸易', '业务洞察', '产品规划', '体验设计'],
    assignment: '识别问题、定义最小可行产品、验证需求、组织路演。',
  },
  {
    name: '大象',
    latin: 'Blaze Xiang',
    role: '全栈工程师',
    monogram: 'BX',
    experience: '曾从事同花顺行情终端研发，主导相关产品从 0 到 1 的建设，产品最终覆盖',
    highlight: '26 家券商',
    expertise: '完成自动化打包平台研发，经验涵盖客户端交互、后端系统和工程自动化。专注 AI 应用，能独立完成从架构设计到开发部署的全过程。',
    focus: ['金融科技', '全栈开发', '系统架构', '工程自动化', 'AI 应用'],
    assignment: '技术选型、系统设计、AI 集成、开发部署和演示保障。',
  },
]

export const github: SiteLink = {
  label: 'GitHub', href: 'https://github.com/xiangsxuan2', kind: 'github',
}

export const contacts: SiteLink[] = [
  github,
  { label: '邮箱', href: 'mailto:xiangshouxuan@foxmail.com', kind: 'mail' },
]

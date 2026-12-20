import { tradeProject } from '@/data/trade'
import type { IllustratedProject } from '@/types'

export const deepTouch: IllustratedProject = {
  id: 'deeptouch',
  title: 'DeepTouch',
  subtitle: '了解自己，也理解关系里的彼此。',
  description: '独自回答问题，发现自己的行为模式。也可以邀请朋友或伴侣一起答，看看彼此的答案有何不同。无需注册，答案留在本地。',
  tags: ['移动 Web', 'AI 联合审查', '组合枚举', '计分模拟'],
  cover: 'shots/deeptouch.webp',
  coverAlt: 'DeepTouch 的问卷大厅，可按友情、亲密、自我、沟通或家庭选择话题',
  monogram: 'DT',
  links: [{ label: '体验 DeepTouch', href: 'https://deeptouch.space/', kind: 'site' }],
}

// 2026-12-20 的问卷配置数。类型与文案量为估算，示例为公开讲解编写。
export const quality = {
  scale: ['26 份问卷配置', '200 多种结果类型', '每种约 20 条文案', '合计数千条'],
  question: '数千条文案，如何组成一份自洽的解读？',
  challenge: '每句话单独看都很顺，合在一起，建议却可能给错了人。为了兼顾发布速度和内容质量，我们开发了一套问卷质检工具。',
  example: [
    { label: '行为特征', text: '发生矛盾时，你倾向于暂时退开，独自消化情绪。' },
    { label: '原因解释', text: '你希望先整理自己的感受，避免冲突升级。' },
    { label: '待复核建议', text: '试着别在第一时间追问对方，给对方更多独处空间。' },
  ],
  finding: '前两句能解释为什么要退开，建议却假设你会持续追问，缺少依据。',
  revision: '需要暂停时，可以告诉对方你想先静一静，并约好何时回来继续聊。',
  tools: [
    { title: 'AI 联合审查', detail: '按逻辑关系组合文案，检查原因能否解释行为、建议是否贴合特征。AI 提出疑点和改写稿，由人复核定稿。' },
    { title: '类型分布验证', detail: '程序精确枚举全部答案组合，找出无法命中或过度集中的结果类型。占比反映计分规则下的组合分布，和真实用户比例无关。' },
    { title: '计分模拟', detail: '模拟调整期望点、匹配策略和类型开关，观察命中率、平局率与分界点如何变化，再决定是否修改规则。' },
  ],
}

export const games: IllustratedProject[] = [
  {
    id: 'card-preview',
    title: '五张牌',
    subtitle: '在线可玩',
    description: '单手可玩的竖屏扑克 Roguelite。取舍手牌、组合牌型，挑战章节和关底 Boss。',
    tags: ['Roguelite', '移动 Web', '游戏机制'],
    cover: 'shots/card-preview.webp',
    coverAlt: '五张牌的竖屏牌桌与开始游戏入口',
    monogram: '5C',
    links: [
      { label: '立即体验', href: 'https://xiangsxuan2.github.io/Card-Preview/', kind: 'demo' },
      { label: 'GitHub', href: 'https://github.com/xiangsxuan2/Card-Preview', kind: 'github' },
    ],
  },
  {
    id: 'animal-lineup',
    title: '动物排排站',
    subtitle: 'Web 试玩版',
    description: '拖拽、旋转并吸附动物形拼块，互不重叠地填满目标网格。',
    tags: ['Cocos Creator', '益智拼图', '移动交互'],
    cover: 'shots/miao.webp',
    coverAlt: '动物排排站的动物拼块和关卡入口',
    monogram: 'AL',
    links: [
      { label: '在线试玩', href: 'https://xiangsxuan2.github.io/Miao/', kind: 'demo' },
      { label: 'GitHub', href: 'https://github.com/xiangsxuan2/Miao', kind: 'github' },
    ],
  },
]

export const featuredProjects = [tradeProject, deepTouch, ...games]

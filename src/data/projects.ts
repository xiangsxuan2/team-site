import type { ApproachStep, Project } from '@/types'
import { tradeProject } from '@/data/trade'

/**
 * 作品数据。
 *
 * 事实来源（2026-12-12 通过 GitHub API / 站点 metadata 核对）：
 * - DeepTouch          https://deeptouch.space/  <meta name="description">
 * - Card-Preview       https://github.com/xiangsxuan2/Card-Preview （仓库 description + 在线 demo）
 * - Code2LlmPrompt     https://github.com/xiangsxuan2/Code2LlmPrompt （README）
 * - 外贸通             https://xiangsxuan2.github.io/ForeignTradeWebsite/ （产品站，见 data/trade.ts）
 * - 动物排排站         https://xiangsxuan2.github.io/Miao/ 与仓库 README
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
    role: '产品 & 工程',
    tags: ['Product', 'Mobile Web', 'Privacy-first'],
    status: 'live',
    cover: 'shots/deeptouch.webp',
    coverAlt: 'DeepTouch 首屏界面',
    monogram: 'DT',
    links: [{ label: '打开 DeepTouch', href: 'https://deeptouch.space/', kind: 'site' }],
  },
  {
    id: 'card-preview',
    title: '五张牌',
    subtitle: '竖屏扑克 Roguelite',
    tagline: '五张牌一局，在手牌与牌型之间做取舍。',
    description:
      '一款竖屏扑克 Roguelite 小游戏，浏览器打开即玩，单手也能打一局。正式版 12 关加无尽模式，每 4 轮一个章节，带商店与关底 Boss；另有新手辅助降低前几关难度。当前线上是 v0.2.0 的可玩构建。',
    year: '2026',
    role: '工程',
    tags: ['Game', 'Roguelite', 'Mobile Web'],
    status: 'live',
    cover: 'shots/card-preview.webp',
    coverAlt: '五张牌游戏截图',
    monogram: '5C',
    links: [
      {
        label: '立即体验',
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
  {
    id: 'animal-lineup',
    title: '动物排排站',
    subtitle: '动物方块拼图',
    tagline: '把一群动物形方块不重叠地塞进目标网格，填满地形即过关。',
    description:
      '一款以动物形方块为拼块的益智小游戏：拖拽、吸附、旋转，把不规则的动物方块不重叠地塞进目标网格，全部放完并填满地形即过关。带撤销、提示、星级、体力和关卡系统；Cocos Creator 3.8.8 Web Mobile 构建，浏览器打开即玩。当前是 Web 试玩版，不是正式发行版本。',
    year: '2026',
    role: '工程',
    tags: ['Game', 'Puzzle', 'Cocos Creator'],
    status: 'live',
    cover: 'shots/miao.webp',
    coverAlt: '动物排排站游戏开始界面',
    monogram: 'AL',
    links: [
      {
        label: '在线试玩',
        href: 'https://xiangsxuan2.github.io/Miao/',
        kind: 'demo',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/xiangsxuan2/Miao',
        kind: 'github',
      },
    ],
  },
  tradeProject,
]

export const approachSteps: ApproachStep[] = [
  {
    id: 'discover',
    label: 'Discover',
    labelZh: '发现问题',
    detail: '先弄清楚真实场景里到底卡在哪，而不是先想功能。',
    example: '外贸通的起点：合规检查散在群聊、表格和平台后台之间，没有一处是干净的。',
  },
  {
    id: 'define',
    label: 'Define',
    labelZh: '定义需求',
    detail: '把问题收敛成一句可以被判断的产品定义。',
    example: '不是再做一个 AI 聊天框，而是「岗位」—— 有职责、有红线、有交付物。',
  },
  {
    id: 'design',
    label: 'Design',
    labelZh: '设计体验',
    detail: '用最小可行的交互把核心流程跑通。',
    example: '一个工作台只做一件事；最后一步永远由人拍板，草稿从不自动发送。',
  },
  {
    id: 'build',
    label: 'Build',
    labelZh: '工程实现',
    detail: '直接写、直接跑，把设计变成可点击的东西。',
    example: '13 个岗位档案、89 条规则条款、一条命令跑通的逐帧录制流水线。',
  },
  {
    id: 'deliver',
    label: 'Deliver',
    labelZh: '上线交付',
    detail: '部署到公网，用真实链接代替提案。',
    example: '可下载的 Windows 安装包，加三段能复现的演示片。',
  },
]

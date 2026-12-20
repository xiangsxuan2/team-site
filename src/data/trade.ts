import type { Project, TradeEmployee } from '@/types'

// 数据来源为外贸通官网与各员工说明。一个岗位对应同名的 WebP 封面和 MP4 演示。
const version = '1.3.0'
const installer = `https://github.com/xiangsxuan2/ForeignTradeWebsite/releases/download/v${version}/ForeignTrade-Setup-${version}.exe`
export const tradeProject: Project = {
  id: 'trade-ai',
  title: '外贸通',
  subtitle: '为外贸企业组建一支 AI 员工团队。',
  description: '从审查商品合规到处理海外客户的消息，我们把外贸团队的日常工作拆成不同岗位。每位 AI 员工都有独立的工作台、职责和交付标准，企业按需选择。',
  tags: ['.NET', 'AI Agent', '授权页面读取', '规则校验', '人工确认'],
  links: [
    { label: '产品官网', href: 'https://xiangsxuan2.github.io/ForeignTradeWebsite/', kind: 'site' },
    { label: '下载 Windows 版', href: installer, kind: 'download' },
  ],
}

export const employees: TradeEmployee[] = [
  {
    id: 'compliance', name: '合规', media: 'compliance', duration: '0:24',
    task: '按平台、地区和商品类别审查规则',
    output: '风险报告与条款原文',
    coverAlt: '合规工作台将每项商品风险关联到原文条款',
  },
  {
    id: 'customer-service', name: '客服', media: 'customer-service', duration: '0:14',
    task: '翻译客户消息，识别意图与风险',
    output: '回复草稿或人工接管工单',
    coverAlt: '客服工作台标出海外客户的高风险投诉，转交人工接管',
  },
  {
    id: 'operations', name: '运营日报', media: 'ops-daily', duration: '0:13',
    task: '汇总多个平台的经营数据',
    output: '经营日报与异常提示',
    coverAlt: '运营工作台将三个平台的数据汇总为日报',
  },
  {
    id: 'radar', name: '商业雷达', media: 'radar-feed', duration: '0:23',
    task: '按用户指定来源扫描公开信息',
    output: '商业线索与关键词命中',
    coverAlt: '商业雷达按指定顺序扫描公开来源并标记关键词',
  },
  {
    id: 'forex', name: '外汇', media: 'forex-brief', duration: '0:14',
    task: '分析汇率变化与外币敞口',
    output: '外汇简报与结汇建议',
    coverAlt: '外汇工作台结合账户、应收应付与公开汇率计算外币敞口',
  },
]

const positions = 13
export const tradeCase = {
  scale: [`${positions} 个已定义岗位`, `${employees.length} 个已实现`, `${positions - employees.length} 个规划中`, '89 条人工整理的规则样本', '17 种语言本地识别'],
  eyes: '用户授权后，客服员工可以直接从指定聊天页面读取客户消息，省去在业务系统与 AI 工具之间来回复制的步骤。',
  steps: ['授权读取', '建立工单', '翻译与风险分级'],
  routine: '用客户的语言拟稿，回填输入框，由用户确认发送。',
  urgent: '退款、破损、赔偿等诉求转人工，保留风险理由和处理记录。',
  permission: '只读明确授权的聊天站点，不读 Cookie、密码或浏览历史。无需接入平台账号与 API，不自动发送。真实站点适配仍处于小样本阶段。',
  collaboration: '我们正在开发岗位间的信息互通能力。比如，收到商品投诉后，客服能否请合规员工核对条款，再把处理结果交给运营汇总？',
  scenario: ['客服收到投诉', '合规核查条款', '客服拟定建议', '日报汇总影响', '人工决策'],
  principles: [
    { title: '有职责', detail: '每个岗位都有明确的交付物。客服交付草稿或工单，合规员工交付附有条款原文的风险报告。' },
    { title: '有依据', detail: '关键数字可追到原始数据或规则阈值。引用不存在的条款时，系统丢弃并重试，仍无法核实就标记为审查未完成。' },
    { title: '有边界', detail: '只在授权范围内读取信息。高风险任务转人工，关键操作由人决定，每次判断和处理都可回看。' },
  ],
}

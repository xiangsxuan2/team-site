import type { Project, TradeCase } from '@/types'

/**
 * 外贸通（ForeignTradeWebsite）—— 团队第三件上线产品，也是「案例」区块的全部素材。
 *
 * 事实来源（2026-12-14 从产品站 https://xiangsxuan2.github.io/ForeignTradeWebsite/ 逐条核对）：
 * - 12 个岗位、3 位在岗（合规 / 客服 / 运营日报）、9 个岗位规划中
 * - 规则语料 89 条条款，人工整理，引用必须真实存在
 * - 17 种语言本地识别；演示时长 0:24 / 0:14 / 0:13
 * - Windows 桌面版 v1.1.0，安装包 34.03 MB，自带 .NET 运行时，不需要管理员权限
 * - 演示由一条命令无头逐帧录制；首页宣传片由程序同一份绘制代码渲染，不是录屏
 *
 * 数字只写产品站上写明的，不要为了好看加精度；改产品版本时这里也要跟着改。
 */

export const WINDOWS_INSTALLER =
  'https://github.com/xiangsxuan2/ForeignTradeWebsite/releases/download/v1.1.0/ForeignTrade-Setup-1.1.0.exe'

export const tradeProject: Project = {
  id: 'trade-ai',
  title: '外贸通',
  subtitle: '把 AI 员工写进岗位档案',
  tagline: '选一个岗位入职，它就在自己的工作台上把活干完。',
  description:
    '一个给外贸团队的 AI 员工平台。12 个岗位先写成档案 —— 职责、能力、交付物、红线、边界；今天有 3 位到岗，各有自己的工作台和真实界面演示。底盘共用：89 条人工整理的规则条款、17 种语言的本地识别、全程留痕。Windows 桌面版 v1.1.0，34.03 MB，不需要管理员权限。',
  year: '2026',
  role: '产品 & 工程',
  tags: ['Product', 'Desktop', 'AI Agent'],
  status: 'live',
  coverVariant: 'trade-wall',
  monogram: 'FT',
  links: [
    { label: '打开产品官网', href: 'https://xiangsxuan2.github.io/ForeignTradeWebsite/', kind: 'site' },
    { label: '下载 Windows 版', href: WINDOWS_INSTALLER, kind: 'demo' },
  ],
}

export const tradeCase: TradeCase = {
  positions: [
    { name: '合规', role: '跨境电商合规审查专员', status: 'live' },
    { name: '客服', role: '多语言工单处理专员', status: 'live' },
    { name: '日报', role: '运营数据整理与决策中枢', status: 'live' },
    { name: '采购', role: '供应商比价与成本专员', status: 'queued' },
    { name: '内容', role: '多语种内容运营专员', status: 'queued' },
    { name: '跟单', role: '订单履约跟单专员', status: 'queued' },
    { name: '选品', role: '选品趋势分析专员', status: 'queued' },
    { name: '库存', role: '库存与资金风险监控专员', status: 'queued' },
    { name: '售后', role: '售后问题预处理专员', status: 'queued' },
    { name: '外汇', role: '外汇走势与结汇专员', status: 'queued' },
    { name: '行政', role: '行政事务与 OA 协同专员', status: 'queued' },
    { name: '文案', role: '商品文案与视觉润色专员', status: 'queued' },
  ],

  employees: [
    {
      id: 'compliance',
      name: '合规员工',
      role: '跨境电商合规审查专员',
      cover: 'case/compliance.webp',
      coverAlt: '合规审查界面：12 项风险逐条挂到原文条款',
      duration: '0:24',
      line: '12 项风险逐条可追溯，每条都挂到原文条款；采纳还是拒绝，由你拍板。',
    },
    {
      id: 'customer-service',
      name: '客服员工',
      role: '多语言工单处理专员',
      cover: 'case/customer-service.webp',
      coverAlt: '客服工单界面：多语言进来，风险分级出去',
      duration: '0:14',
      line: '客户用哪种语言都行：先翻译，再分级；该转人工的绝不自己回。',
    },
    {
      id: 'operations',
      name: '运营日报员工',
      role: '运营数据整理与决策中枢',
      cover: 'case/ops-daily.webp',
      coverAlt: '运营日报界面：三个平台的数据收拢成一份日报',
      duration: '0:13',
      line: '把散在三个平台的数据收拢成一份能直接用的日报。',
    },
  ],

  redlines: [
    {
      title: '引用不存在的条款，直接丢弃',
      detail:
        '模型给出的条款必须真的存在于本次送审范围；不存在就丢弃并重试，仍不行就明说没查成，绝不当作通过。风险落库时连条款原文与来源一起存。',
    },
    {
      title: '高风险不自己回',
      detail:
        '退款、破损、赔偿这类单子一律转人工；草稿只填进输入框，从不点发送。也只在你显式授权的站点读页面。',
    },
    {
      title: '数字对不上就报错',
      detail:
        '模型写的每个数字都必须能追到原始数据或规则阈值，对不上就丢弃该表述并回显告警，不假装算过。',
    },
  ],

  stats: [
    { value: '89', unit: '条', label: '规则条款', detail: '人工整理，引用必须真实存在' },
    { value: '17', unit: '种', label: '语言', detail: '本地识别，不靠模型' },
    { value: '全程', label: '留痕', detail: '每次运行、每条判断、每个拍板都可回看' },
    { value: '33', unit: '秒', label: '宣传片', detail: '同一份绘制代码逐帧渲染，不是剪辑' },
  ],

  links: [
    { label: '打开产品官网', href: 'https://xiangsxuan2.github.io/ForeignTradeWebsite/', kind: 'site' },
    { label: '下载 Windows 版', href: WINDOWS_INSTALLER, kind: 'demo' },
  ],

  boundary:
    '产品自己写明的边界：不接真实平台上下架、不做法规责任判定、不做图片识别、不替代你拍板。规则库是人工整理的小样本，报告会写明本次依据了多少条。',
  filmNote:
    '三段演示由一条命令从真实界面无头逐帧录制 —— 不是录屏，也不是摆拍；宣传片同样出自程序自己的绘制代码。',
  installMeta: 'v1.1.0 · 34.03 MB · Windows 10 / 11 64 位',
}

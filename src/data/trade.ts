import type { Project, TradeCase } from '@/types'

/**
 * 外贸通（ForeignTradeWebsite）—— 团队第三件上线产品，也是「案例」区块的全部素材。
 *
 * 事实来源（2026-12-15 从产品站 https://xiangsxuan2.github.io/ForeignTradeWebsite/ 逐条核对）：
 * - 13 个岗位、5 位在岗（合规 / 客服 / 运营日报 / 商业雷达 / 外汇）、8 个岗位规划中
 * - 规则语料 89 条条款，人工整理，引用必须真实存在
 * - 17 种语言本地识别；员工演示时长 0:24 / 0:14 / 0:13 / 0:23 / 0:14；宣传片 0:44
 * - Windows 桌面版 v1.3.0，安装包 34.17 MB，自带 .NET 运行时，不需要管理员权限
 * - 演示由一条命令无头逐帧录制；首页宣传片由程序同一份绘制代码渲染，不是录屏
 *
 * 数字只写产品站上写明的，不要为了好看加精度；改产品版本时这里也要跟着改。
 */

export const WINDOWS_INSTALLER =
  'https://github.com/xiangsxuan2/ForeignTradeWebsite/releases/download/v1.3.0/ForeignTrade-Setup-1.3.0.exe'

export const tradeProject: Project = {
  id: 'trade-ai',
  title: '外贸通',
  subtitle: '把 AI 员工写进岗位档案',
  tagline: '选一个岗位入职，它就在自己的工作台上把活干完。',
  description:
    '一个给外贸团队的 AI 员工平台。13 个岗位先写成档案 —— 职责、能力、交付物、红线、边界；今天有 5 位到岗，各有自己的工作台和真实界面演示。底盘共用：89 条人工整理的规则条款、17 种语言的本地识别、全程留痕。Windows 桌面版 v1.3.0，34.17 MB，不需要管理员权限。',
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
    { name: '雷达', role: '全球商业信息扫描专员', status: 'live' },
    { name: '外汇', role: '外汇走势与结汇专员', status: 'live' },
    { name: '采购', role: '供应商比价与成本专员', status: 'queued' },
    { name: '内容', role: '多语种内容运营专员', status: 'queued' },
    { name: '跟单', role: '订单履约跟单专员', status: 'queued' },
    { name: '选品', role: '选品趋势分析专员', status: 'queued' },
    { name: '库存', role: '库存与资金风险监控专员', status: 'queued' },
    { name: '售后', role: '售后问题预处理专员', status: 'queued' },
    { name: '行政', role: '行政事务与 OA 协同专员', status: 'queued' },
    { name: '文案', role: '商品文案与视觉润色专员', status: 'queued' },
  ],

  employees: [
    {
      id: 'compliance',
      name: '合规员工',
      role: '跨境电商合规审查专员',
      cover: 'case/compliance.webp',
      video: 'case/compliance.mp4',
      coverAlt: '合规审查界面：12 项风险逐条挂到原文条款',
      duration: '0:24',
      line: '同一件商品卖到不同平台和国家，规则不一样，我先查一遍。',
    },
    {
      id: 'customer-service',
      name: '客服员工',
      role: '多语言工单处理专员',
      cover: 'case/customer-service.webp',
      video: 'case/customer-service.mp4',
      coverAlt: '客服工单界面：多语言进来，风险分级出去',
      duration: '0:14',
      line: '客户用哪种语言都行，我先翻译，再判断要不要转人工。',
    },
    {
      id: 'operations',
      name: '运营日报员工',
      role: '运营数据整理与决策中枢',
      cover: 'case/ops-daily.webp',
      video: 'case/ops-daily.mp4',
      coverAlt: '运营日报界面：三个平台的数据收拢成一份日报',
      duration: '0:13',
      line: '每天把散在各处的数据收拢成一份能直接用的日报。',
    },
    {
      id: 'radar',
      name: '商业雷达员工',
      role: '全球商业信息扫描专员',
      cover: 'case/radar-feed.webp',
      video: 'case/radar-feed.mp4',
      coverAlt: '商业雷达界面：手动扫一轮，25 个公开来源按你排的顺序读',
      duration: '0:23',
      line: '你定来源和顺序，我按站点间隔把新线索扫回来，命中的关键词单独标出来。',
    },
    {
      id: 'forex',
      name: '外汇员工',
      role: '外汇走势与结汇专员',
      cover: 'case/forex-brief.webp',
      video: 'case/forex-brief.mp4',
      coverAlt: '外汇简报界面：账户余额、应收应付和公开汇率放在一起，算清敞口再给建议',
      duration: '0:14',
      line: '每天看一眼汇率走向，该结汇还是换持，我给你有依据的建议。',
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
    {
      title: '不点击就不联网',
      detail:
        '没有后台定时任务，只有你点「开始本轮扫描」才抓取。每个来源最短一小时一次，失败也占间隔，连续失败自动停用；不绕过验证码、403 或站点限制，不换 IP、不伪装浏览器。',
    },
  ],

  stats: [
    { value: '89', unit: '条', label: '规则条款', detail: '人工整理，引用必须真实存在' },
    { value: '17', unit: '种', label: '语言', detail: '本地识别，不靠模型' },
    { value: '全程', label: '留痕', detail: '每次运行、每条判断、每个拍板都可回看' },
    { value: '44', unit: '秒', label: '宣传片', detail: '同一份绘制代码逐帧渲染，不是剪辑' },
  ],

  links: [
    { label: '打开产品官网', href: 'https://xiangsxuan2.github.io/ForeignTradeWebsite/', kind: 'site' },
    { label: '下载 Windows 版', href: WINDOWS_INSTALLER, kind: 'demo' },
  ],

  boundary:
    '产品自己写明的边界：不接真实平台上下架、不做法规责任判定、不做图片识别、不替代你拍板。规则库是人工整理的小样本，报告会写明本次依据了多少条。',
  filmNote:
    '五段演示由一条命令从真实界面无头逐帧录制 —— 不是录屏，也不是摆拍；宣传片同样出自程序自己的绘制代码。',
  installMeta: 'v1.3.0 · 34.17 MB · Windows 10 / 11 64 位',
}

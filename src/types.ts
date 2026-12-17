/**
 * 全站内容类型定义。
 * 页面组件只消费这些类型，不硬编码文案 —— 新增成员/项目时只改 data/*.ts。
 */

export type LinkKind = 'site' | 'github' | 'demo' | 'mail' | 'other'

export interface SiteLink {
  label: string
  href: string
  kind: LinkKind
  /** 展示文案；缺省时从 href 里剥掉协议与末尾斜杠 */
  display?: string
}

export type ProjectStatus = 'live' | 'in-progress' | 'exploring' | 'pending'

export interface Project {
  /** 稳定 id，用于锚点与 key */
  id: string
  title: string
  /** 中文副标题 / 定位 */
  subtitle: string
  /** 一句话介绍（列表位使用） */
  tagline: string
  /** 卡片正文（2—3 句，事实性描述） */
  description: string
  year: string
  role: string
  tags: string[]
  status: ProjectStatus
  /** 截图路径（相对 public/），缺失时渲染 monogram 兜底 */
  cover?: string
  /** 截图 alt 文本 */
  coverAlt?: string
  /**
   * 没有真实截图时，用站内绘制的封面代替图片。
   * 目前只有外贸通用：把岗位墙直接画出来，比截一张产品图更贴题。
   */
  coverVariant?: 'trade-wall'
  /** 视觉兜底用的两个字母 */
  monogram: string
  links: SiteLink[]
}

export interface Member {
  id: string
  name: string
  latin: string
  role: string
  roleEn: string
  monogram: string
  /** 该成员负责的动词列表，用于 hero / 卡片装饰 */
  focus: string[]
  duties: string[]
  /** 展示重点：一句克制的能力概括 */
  statement: string
}

export interface ApproachStep {
  id: string
  label: string
  labelZh: string
  detail: string
  /** 挂一个真实项目里的例子，避免「五步法」停在空话层面 */
  example?: string
}

/* ------------------------------------------------------------------
   案例区（外贸通）数据结构
   ------------------------------------------------------------------ */

export type TradePositionStatus = 'live' | 'queued'

export interface TradePosition {
  /** 岗位简称，两个汉字，用于岗位墙 */
  name: string
  /** 岗位全称 */
  role: string
  status: TradePositionStatus
}

export interface TradeEmployee {
  id: string
  name: string
  role: string
  /** 真实界面演示片的封面 / 视频 poster（相对 public/） */
  cover: string
  coverAlt: string
  /** 真实界面录制的演示片（相对 public/，mp4） */
  video: string
  /** 演示时长，与产品站标注一致 */
  duration: string
  /** 这位员工交付什么，一句话 */
  line: string
}

export interface TradeRedline {
  title: string
  detail: string
}

export interface TradeStat {
  value: string
  unit?: string
  label: string
  detail: string
}

export interface TradeCase {
  positions: TradePosition[]
  employees: TradeEmployee[]
  redlines: TradeRedline[]
  stats: TradeStat[]
  links: SiteLink[]
  /** 产品自己写明的边界，照抄不加工 */
  boundary: string
  /** 演示片的来源说明 */
  filmNote: string
  /** 安装包版本与体积，显示在入口按钮旁 */
  installMeta: string
}

export interface NavItem {
  id: string
  /** 导航主标签：中文 */
  label: string
  /** 小号英文副标，只用于移动端菜单 */
  labelEn?: string
}

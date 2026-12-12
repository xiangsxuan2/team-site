import type { Variants } from 'motion/react'

/**
 * 全站动效参数（与 index.css 里的 --ease-out-expo 保持一致）。
 * 规则：入场 0.5s、stagger 0.07s、位移 16px。克制优先，不做弹跳。
 */
export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]
export const DURATION = 0.5

/** whileInView 的统一触发条件：只播一次，视口内缩 12% */
export const VIEWPORT = { once: true, margin: '-12% 0px -12% 0px' } as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION, ease: EASE },
  },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: EASE } },
}

/** 父容器：只负责给子元素排队 */
export const staggerContainer = (stagger = 0.07, delayChildren = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren },
  },
})

/** 卡片 hover：位移 + 阴影，不使用 scale 以免文字发虚 */
export const cardHover = {
  y: -4,
  transition: { duration: 0.35, ease: EASE },
} as const

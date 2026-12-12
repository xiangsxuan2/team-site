import { motion, useReducedMotion, type Variants } from 'motion/react'
import type { ReactNode } from 'react'
import { DURATION, EASE, VIEWPORT, staggerContainer } from '@/lib/motion'

interface RevealProps {
  children: ReactNode
  className?: string
  /** 秒，用于同一区块内的先后顺序 */
  delay?: number
  /** 入场位移距离，正文用 16，大标题可以用 24 */
  y?: number
}

/**
 * 单元素入场：滚到视口内向上淡入，只播一次。
 * 减少动效时退化为纯淡入（不做位移）。
 */
export function Reveal({ children, className, delay = 0, y = 16 }: RevealProps) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{
        duration: reduce ? 0.2 : DURATION,
        ease: EASE,
        delay: reduce ? 0 : delay,
      }}
    >
      {children}
    </motion.div>
  )
}

interface RevealGroupProps {
  children: ReactNode
  className?: string
  stagger?: number
  delayChildren?: number
}

/** 让子元素依次入场的容器（配合 RevealItem） */
export function RevealGroup({
  children,
  className,
  stagger = 0.07,
  delayChildren = 0,
}: RevealGroupProps) {
  return (
    <motion.div
      className={className}
      variants={staggerContainer(stagger, delayChildren)}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
    >
      {children}
    </motion.div>
  )
}

interface RevealItemProps {
  children: ReactNode
  className?: string
  variants?: Variants
}

/** 依次入场的子元素，默认与 lib/motion 的 fadeUp 一致 */
export function RevealItem({ children, className, variants }: RevealItemProps) {
  const reduce = useReducedMotion()
  const merged: Variants = reduce
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.2 } } }
    : (variants ?? {
        hidden: { opacity: 0, y: 16 },
        show: { opacity: 1, y: 0, transition: { duration: DURATION, ease: EASE } },
      })

  return (
    <motion.div className={className} variants={merged}>
      {children}
    </motion.div>
  )
}

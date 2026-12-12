import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface MarqueeProps {
  children: ReactNode
  className?: string
  /** 需要重复几份内容才能无缝滚动，长文本可以调小 */
  repeat?: number
}

/**
 * 横向无缝滚动条。
 * 用纯 CSS 动画实现（--animate-marquee），不占 JS 运行时；
 * 减少动效时由全局 CSS 规则自动降到近乎静止。
 */
export function Marquee({ children, className, repeat = 2 }: MarqueeProps) {
  return (
    <div
      className={cn('group relative flex overflow-hidden select-none', className)}
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]">
        {Array.from({ length: repeat }).map((_, i) => (
          <div key={i} className="flex items-center">
            {children}
          </div>
        ))}
      </div>
    </div>
  )
}

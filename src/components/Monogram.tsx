import { cn } from '@/lib/utils'

interface MonogramProps {
  /** 两三个字符，例如 WC / 5C */
  text: string
  className?: string
  tone?: 'light' | 'ink'
}

/**
 * 没有任何宣传照片时使用的文字/几何占位视觉。
 * 原文档明确要求：不虚构成员照片，用设计感的文字头像或抽象元素代替。
 */
export function Monogram({ text, className, tone = 'light' }: MonogramProps) {
  return (
    <div
      className={cn(
        'relative flex items-center justify-center overflow-hidden',
        tone === 'ink' ? 'bg-ink text-ink-foreground' : 'bg-secondary text-foreground',
        className,
      )}
      aria-hidden="true"
    >
      {/* 细网格：用纯 CSS 画，不额外请求图片 */}
      <div
        className={cn(
          'absolute inset-0 opacity-[0.18]',
          'bg-[linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)]',
          'bg-[size:28px_28px]',
        )}
      />
      <div
        className={cn(
          'absolute -right-10 -bottom-12 size-40 rounded-full blur-3xl',
          tone === 'ink' ? 'bg-signal/40' : 'bg-signal/25',
        )}
      />
      <span className="relative font-serif text-[clamp(3rem,7vw,6rem)] leading-none tracking-tight">
        {text}
      </span>
    </div>
  )
}

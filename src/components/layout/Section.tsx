import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionProps {
  id: string
  children: ReactNode
  tone?: 'light' | 'muted' | 'ink'
  className?: string
  innerClassName?: string
}

/** 统一的区块外壳：负责背景色、上下留白节奏与锚点偏移 */
export function Section({
  id,
  children,
  tone = 'light',
  className,
  innerClassName,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'scroll-mt-20',
        tone === 'ink' && 'bg-ink text-ink-foreground',
        tone === 'muted' && 'bg-secondary',
        className,
      )}
    >
      <div
        className={cn(
          'container-page py-[clamp(4.5rem,9vw,7.5rem)]',
          innerClassName,
        )}
      >
        {children}
      </div>
    </section>
  )
}

interface SectionHeadingProps {
  index: string
  label: string
  title: ReactNode
  description?: ReactNode
  tone?: 'light' | 'ink'
  className?: string
}

/** 区块标题：编号 + 英文小标签 + 大标题 */
export function SectionHeading({
  index,
  label,
  title,
  description,
  tone = 'light',
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn('border-t pt-6', tone === 'ink' ? 'border-white/15' : 'border-border', className)}>
      <div
        className={cn(
          'flex items-center gap-3 font-mono text-eyebrow uppercase',
          tone === 'ink' ? 'text-white/50' : 'text-muted-foreground',
        )}
      >
        <span>{index}</span>
        <span className={cn('h-px w-8', tone === 'ink' ? 'bg-white/25' : 'bg-border')} />
        <span>{label}</span>
      </div>

      <h2 className="mt-8 max-w-4xl text-h2 font-medium text-balance">{title}</h2>

      {description ? (
        <div
          className={cn(
            'mt-6 max-w-2xl text-lead',
            tone === 'ink' ? 'text-white/60' : 'text-muted-foreground',
          )}
        >
          {description}
        </div>
      ) : null}
    </div>
  )
}

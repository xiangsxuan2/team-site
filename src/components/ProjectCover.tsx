import { useState } from 'react'
import { Monogram } from '@/components/Monogram'
import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'

interface ProjectCoverProps {
  src?: string
  alt?: string
  monogram: string
  className?: string
  /** 图片加载失败或尚未提供时显示的字母 */
  tone?: 'light' | 'ink'
}

/**
 * 作品封面。
 * 图片是 public/shots 下的静态资源，缺失或加载失败时自动退回 Monogram，
 * 保证"还没截到图"也不会出现裂图。
 */
export function ProjectCover({
  src,
  alt,
  monogram,
  className,
  tone = 'light',
}: ProjectCoverProps) {
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(src) && !failed

  return (
    <div className={cn('relative overflow-hidden rounded-xl bg-secondary', className)}>
      {showImage ? (
        <img
          src={asset(src!)}
          alt={alt ?? ''}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="size-full object-cover object-top"
        />
      ) : (
        <Monogram text={monogram} tone={tone} className="size-full min-h-64" />
      )}
    </div>
  )
}

import { tradeCase } from '@/data/trade'
import { cn } from '@/lib/utils'

/**
 * 外贸通的作品封面：直接把「岗位墙」画出来。
 *
 * 不用产品截图的原因：产品界面是深色高密度 UI，缩到卡片尺寸后文字全糊；
 * 而岗位墙本身就是这款产品最好懂的一句话（岗位与在岗数从 data/trade.ts 读取）。
 * 只用站内色板（ink + signal），和 DeepTouch / 五张牌两张封面放在一起也不打架。
 */
export function TradeWallCover({ className }: { className?: string }) {
  const liveCount = tradeCase.positions.filter((position) => position.status === 'live').length

  return (
    <div
      className={cn(
        'relative flex size-full flex-col overflow-hidden bg-ink p-4 text-white sm:p-6',
        className,
      )}
    >
      {/* 右下角一点暖色辉光，避免整块死黑 */}
      <div
        className="pointer-events-none absolute -right-16 -bottom-20 size-56 rounded-full bg-signal/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-between gap-6 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-white/45 sm:text-[0.6rem]">
        <span>外贸通 · AI 员工平台</span>
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <span className="size-1.5 rounded-full bg-signal" aria-hidden="true" />
          {liveCount} / {tradeCase.positions.length} 在岗
        </span>
      </div>

      <ul className="relative mt-3 grid flex-1 grid-cols-4 gap-1.5 sm:mt-4 sm:grid-cols-5 sm:gap-2">
        {tradeCase.positions.map((position) => {
          const live = position.status === 'live'

          return (
            <li
              key={position.name}
              className={cn(
                'flex flex-col justify-center gap-2 rounded-md border px-2 py-2 sm:px-3 sm:py-3',
                live ? 'border-signal/55' : 'border-white/10',
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    'text-[0.72rem] leading-none font-medium sm:text-sm',
                    live ? 'text-white' : 'text-white/55',
                  )}
                >
                  {position.name}
                </span>
                <span
                  className={cn(
                    'font-mono text-[0.48rem] uppercase tracking-[0.1em] sm:text-[0.55rem]',
                    live ? 'text-signal' : 'text-white/25',
                  )}
                >
                  {live ? '在岗' : '排队'}
                </span>
              </div>

              <span
                className={cn(
                  'hidden text-[0.65rem] leading-snug sm:line-clamp-2',
                  live ? 'text-white/50' : 'text-white/30',
                )}
              >
                {position.role}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

import { ArrowUpRight, Download } from 'lucide-react'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { Section, SectionHeading } from '@/components/layout/Section'
import { tradeCase } from '@/data/trade'
import { asset } from '@/lib/asset'
import { cn } from '@/lib/utils'
import type { SiteLink } from '@/types'

function CaseLink({ link, primary }: { link: SiteLink; primary?: boolean }) {
  const Icon = link.kind === 'demo' ? Download : ArrowUpRight

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noreferrer noopener"
      className={cn(
        'group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors',
        primary
          ? 'bg-white text-ink hover:bg-white/90'
          : 'border border-white/25 text-white hover:bg-white/10',
      )}
    >
      {link.label}
      <Icon className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  )
}

/** 每个小节的抬头：编号 + 短标签 + 一句结论 + 一句补充，四块共用 */
function BlockHead({
  index,
  kicker,
  title,
  note,
}: {
  index: string
  kicker: string
  title: string
  note?: string
}) {
  return (
    <div className="flex flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-end md:justify-between md:gap-12">
      <div>
        <p className="font-mono text-eyebrow uppercase text-white/40">
          {index} / {kicker}
        </p>
        <h3 className="mt-3 max-w-xl text-h3 font-medium text-balance">{title}</h3>
      </div>
      {note ? (
        <p className="max-w-sm text-sm leading-relaxed text-white/50 text-pretty">{note}</p>
      ) : null}
    </div>
  )
}

/**
 * 案例区：外贸通。
 *
 * 四段叙事 —— 组队（岗位墙）→ 干活（真实界面）→ 边界（红线）→ 底座（数字），
 * 结尾给官网与安装包入口。所有数字来自 data/trade.ts，改产品版本时只改那一处。
 */
export function CaseStudy() {
  const liveCount = tradeCase.positions.filter((p) => p.status === 'live').length
  const queuedCount = tradeCase.positions.length - liveCount

  return (
    <Section id="case" tone="ink">
      <Reveal>
        <SectionHeading
          index="04"
          label="Case study · 外贸通"
          tone="ink"
          title={
            <>
              把 AI 员工写进
              <span className="font-serif font-normal text-signal">岗位档案</span>
            </>
          }
          description="不是插件商店：每个岗位先写成档案。"
        />
      </Reveal>

      {/* 01 组队 */}
      <div className="mt-16 lg:mt-20">
        <Reveal>
          <BlockHead
            index="01"
            kicker="组队"
            title={`${tradeCase.positions.length} 个岗位，${liveCount} 位今天就能上班`}
            note="岗位档案写清职责、能力、交付物、红线与边界；剩下的不提前造空壳入口，等业务线立项再开放入职。"
          />
        </Reveal>

        <RevealGroup className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {tradeCase.positions.map((position) => {
            const live = position.status === 'live'

            return (
              <RevealItem
                key={position.name}
                className="rounded-xl border border-white/10 bg-white/[0.02]"
              >
                <div className="flex h-full flex-col justify-between gap-6 px-5 py-5">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        'size-1.5 rounded-full',
                        live ? 'bg-signal' : 'bg-white/25',
                      )}
                      aria-hidden="true"
                    />
                    <span
                      className={cn(
                        'font-mono text-[0.55rem] uppercase tracking-[0.14em]',
                        live ? 'text-signal' : 'text-white/35',
                      )}
                    >
                      {live ? '在岗' : '排队'}
                    </span>
                  </div>

                  <div>
                    <p className={cn('text-lg font-medium', live ? 'text-white' : 'text-white/50')}>
                      {position.name}
                    </p>
                    <p
                      className={cn(
                        'mt-1 text-xs leading-relaxed',
                        live ? 'text-white/45' : 'text-white/30',
                      )}
                    >
                      {position.role}
                    </p>
                  </div>
                </div>
              </RevealItem>
            )
          })}
        </RevealGroup>

        <p className="mt-4 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-white/35">
          在岗 {liveCount} / 排队 {queuedCount} —— 与产品站上的岗位数一致
        </p>
      </div>

      {/* 02 干活 */}
      <div className="mt-20 lg:mt-24">
        <Reveal>
          <BlockHead
            index="02"
            kicker="干活"
            title="一个工作台只做一件事"
            note="点开任何一位，看到的是真实界面：每一步、每条依据、每个待你拍板的动作都在屏幕上。"
          />
        </Reveal>

        <RevealGroup className="mt-8 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {tradeCase.employees.map((employee) => (
            <RevealItem key={employee.id}>
              <figure className="group h-full overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]">
                <div className="relative aspect-16/10 overflow-hidden bg-ink">
                  <video
                    controls
                    playsInline
                    preload="none"
                    poster={asset(employee.cover)}
                    aria-label={`${employee.name}真实界面演示：${employee.coverAlt}`}
                    className="size-full object-contain"
                  >
                    <source src={asset(employee.video)} type="video/mp4" />
                  </video>
                  <span className="absolute top-3 right-3 rounded-full bg-ink/80 px-2 py-1 font-mono text-[0.55rem] tracking-[0.1em] text-white/70 backdrop-blur">
                    {employee.duration}
                  </span>
                </div>

                <figcaption className="p-5 lg:p-6">
                  <p className="text-base font-medium">{employee.name}</p>
                  <p className="mt-1 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-white/35">
                    {employee.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/50 text-pretty">
                    {employee.line}
                  </p>
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      {/* 03 边界 */}
      <div className="mt-20 lg:mt-24">
        <Reveal>
          <BlockHead
            index="03"
            kicker="边界"
            title="每条红线都写进了代码"
            note="写在档案里只是承诺，写进代码才是约束 —— 下面四条都是硬性的，模型不能绕过。"
          />
        </Reveal>

        <RevealGroup className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {tradeCase.redlines.map((redline, i) => (
            <RevealItem key={redline.title}>
              <div className="flex h-full flex-col gap-3 border-t border-white/15 pt-5">
                <span className="font-mono text-eyebrow text-white/30">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="text-lg font-medium text-balance">{redline.title}</p>
                <p className="text-sm leading-relaxed text-white/50 text-pretty">
                  {redline.detail}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      {/* 04 底座 + 入口 */}
      <div className="mt-20 lg:mt-24">
        <Reveal>
          <BlockHead
            index="04"
            kicker="底座"
            title="所有员工共用一套底座"
            note="换一位员工，换的是岗位档案，不是这一套东西；演示片也由同一条流水线生成。"
          />
        </Reveal>

        <RevealGroup className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {tradeCase.stats.map((stat) => (
            <RevealItem key={stat.label}>
              <div className="border-t border-white/15 pt-5">
                <p className="text-4xl font-medium tracking-tight">
                  {stat.value}
                  {stat.unit ? (
                    <span className="ml-1 text-lg font-normal text-white/50">{stat.unit}</span>
                  ) : null}
                </p>
                <p className="mt-2 text-sm">{stat.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-white/40">{stat.detail}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-12" delay={0.05}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            {tradeCase.links.map((link, i) => (
              <CaseLink key={link.href} link={link} primary={i === 0} />
            ))}
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-white/35">
              {tradeCase.installMeta}
            </span>
          </div>

          <div className="mt-8 grid gap-4 border-t border-white/10 pt-6 md:grid-cols-2 md:gap-10">
            <p className="text-xs leading-relaxed text-white/40 text-pretty">{tradeCase.boundary}</p>
            <p className="text-xs leading-relaxed text-white/40 text-pretty">{tradeCase.filmNote}</p>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

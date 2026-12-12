import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Marquee } from '@/components/motion/Marquee'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { members, site } from '@/data/site'
import { scrollToId } from '@/hooks/useLenis'

const KEYWORDS = [
  '产品思维',
  '工程实现',
  'AI 集成',
  '界面设计',
  '把想法做出来',
]

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-28"
    >
      {/* 背景：一层极淡的暖色光晕 + 一根竖向细线，避免廉价的科技蓝光效 */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 right-0 size-[42rem] rounded-full bg-signal/[0.07] blur-[120px]" />
        <div className="absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-border/60 lg:block" />
      </div>

      <div className="container-page flex flex-1 flex-col justify-center pb-10">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3 font-mono text-eyebrow uppercase text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-signal" />
              {site.name}
            </span>
            <span className="h-px w-8 bg-border" />
            <span>产品 × 工程</span>
            <span className="h-px w-8 bg-border" />
            <span>{site.year}</span>
          </div>
        </Reveal>

        <RevealGroup className="mt-8" stagger={0.09}>
          <RevealItem>
            <h1 lang="en" className="text-display font-medium">
              <span className="block">{site.heroLineOne}</span>{' '}
              <span className="block">
                {site.heroLineTwo}{' '}
                <span className="font-serif italic font-normal text-signal">
                  {site.heroLineTwoEmphasis}
                </span>
              </span>
            </h1>
          </RevealItem>

          <RevealItem className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <p className="max-w-lg text-lead text-muted-foreground">
                {site.subtitleZhLead}
                <br className="lg:hidden" />
                {site.subtitleZhRest}
              </p>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground/80">
                {site.subtitleEn}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToId('works')}
                  className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
                >
                  查看代表作品
                  <ArrowDownRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </button>
                <a
                  href="https://github.com/xiangsxuan2"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-secondary"
                >
                  GitHub
                  <ArrowUpRight className="size-4 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 lg:col-start-9">
              <ul className="space-y-4">
                {members.map((member) => (
                  <li
                    key={member.id}
                    className="flex items-baseline justify-between gap-4 border-b border-border pb-4"
                  >
                    <span className="text-base font-medium">
                      {member.name}
                      <span className="ml-2 hidden font-mono text-eyebrow uppercase text-muted-foreground xl:inline">
                        {member.latin}
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-eyebrow whitespace-nowrap uppercase text-muted-foreground">
                      {member.roleEn}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealItem>
        </RevealGroup>
      </div>

      <div className="border-t border-border">
        <Marquee className="py-4" repeat={4}>
          {KEYWORDS.map((word) => (
            <span
              key={word}
              className="flex items-center gap-6 pr-6 font-mono text-eyebrow whitespace-nowrap uppercase text-muted-foreground"
            >
              {word}
              <span className="size-1 rounded-full bg-border" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}

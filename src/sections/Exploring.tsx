import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { Section, SectionHeading } from '@/components/layout/Section'
import { Monogram } from '@/components/Monogram'
import { exploringProject } from '@/data/projects'
import { site } from '@/data/site'

export function Exploring() {
  return (
    <Section id="exploring" tone="ink">
      {/* 标题独占整行：中文长句在窄列里会被生硬折行，全宽才是它该有的体量 */}
      <Reveal>
        <SectionHeading
          index="04"
          label="Exploring"
          tone="ink"
          title={
            <>
              {site.exploringTitleLead}
              <span className="block">
                {site.exploringTitleRest}
                <span className="font-serif font-normal text-signal">
                  {site.exploringTitleEmphasis}
                </span>
                。
              </span>
            </>
          }
          description="下一件想做的事，是把产品开发能力带进真实的商业场景。"
        />
      </Reveal>

      <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-white/70">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-60" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-signal" />
                </span>
                {site.exploringBadge}
              </span>
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-white/40">
                {exploringProject.year}
              </span>
            </div>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/60 text-pretty">
              {exploringProject.description}
            </p>

            <p className="mt-8 border-t border-white/10 pt-6 font-mono text-eyebrow uppercase text-white/35">
              这一块先留白 —— 等有真实的东西可展示时再填满它
            </p>
          </Reveal>
        </div>

        <RevealGroup className="lg:col-span-5 lg:col-start-8" delayChildren={0.1}>
          <RevealItem>
            <div className="relative aspect-4/5 overflow-hidden rounded-xl border border-white/10">
              <Monogram
                text={exploringProject.monogram}
                tone="ink"
                className="size-full bg-white/5 text-white/80"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink to-transparent p-6">
                <div>
                  <p className="text-lg font-medium">{exploringProject.title}</p>
                  <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-white/50">
                    {exploringProject.subtitle}
                  </p>
                </div>
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-white/40">
                  即将上线
                </span>
              </div>
            </div>
          </RevealItem>
        </RevealGroup>
      </div>
    </Section>
  )
}

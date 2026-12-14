import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { Section, SectionHeading } from '@/components/layout/Section'
import { approachSteps } from '@/data/projects'
import { site } from '@/data/site'

export function Approach() {
  return (
    <Section id="approach" tone="muted">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <Reveal>
            <SectionHeading
              index="06"
              label="Approach"
              title={site.approachTitle}
              description="从发现问题，到定义需求，再到设计、开发和交付 —— 一条走完就开始下一条。"
            />
          </Reveal>
        </div>

        <RevealGroup className="lg:col-span-7 lg:col-start-6">
          <ol className="relative">
            {approachSteps.map((step, i) => (
              <RevealItem key={step.id}>
                <li className="group relative flex gap-6 border-b border-border py-7 first:pt-0 last:border-b-0">
                  {/* 时间线 */}
                  <div className="flex w-16 shrink-0 items-start gap-3">
                    <span className="font-mono text-eyebrow text-muted-foreground">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className="mt-1.5 size-1.5 shrink-0 rounded-full bg-border transition-colors duration-300 group-hover:bg-signal"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-xl font-medium tracking-tight">{step.labelZh}</h3>
                      <span className="font-mono text-eyebrow uppercase text-muted-foreground">
                        {step.label}
                      </span>
                    </div>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground text-pretty">
                      {step.detail}
                    </p>
                    {step.example ? (
                      <p className="mt-3 max-w-lg border-l-2 border-signal/40 pl-3 text-xs leading-relaxed text-muted-foreground/80 text-pretty">
                        {step.example}
                      </p>
                    ) : null}
                  </div>
                </li>
              </RevealItem>
            ))}
          </ol>
        </RevealGroup>
      </div>
    </Section>
  )
}

import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import { Monogram } from '@/components/Monogram'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { Section, SectionHeading } from '@/components/layout/Section'
import { members } from '@/data/site'
import { EASE } from '@/lib/motion'
import type { Member } from '@/types'

const flow = [
  { label: '产品方向', owner: '威廉陈' },
  { label: '需求分析与产品规划', owner: null },
  { label: '技术方案', owner: '大象' },
  { label: '开发、集成与部署', owner: null },
  { label: '实际产品', owner: null },
]

function MemberCard({ member }: { member: Member }) {
  const reduce = useReducedMotion()

  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ duration: 0.35, ease: EASE }}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-foreground/25"
    >
      <div className="relative overflow-hidden">
        <Monogram
          text={member.monogram}
          className="h-52 w-full transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03] sm:h-60"
        />
      </div>

      <div className="flex flex-1 flex-col p-7 lg:p-9">
        <h3 className="flex flex-wrap items-center gap-3 text-h3 font-medium">
          {member.name}
          <span className="border-l border-border pl-3 text-base tracking-normal">
            {member.role}
          </span>
        </h3>
        <p lang="en" className="mt-2 font-mono text-xs leading-relaxed text-muted-foreground">
          {member.latin} · <span className="inline-block">{member.roleEn}</span>
        </p>

        <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground text-pretty">
          {member.statement}
        </p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {member.focus.map((item) => (
            <span
              key={item}
              className="rounded-full border border-border px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-muted-foreground"
            >
              {item}
            </span>
          ))}
        </div>

        <ul className="mt-7 space-y-2.5 border-t border-border pt-6 text-sm">
          {member.duties.map((duty) => (
            <li key={duty} className="flex gap-3 text-muted-foreground">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-signal" aria-hidden="true" />
              <span>{duty}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  )
}

export function Team() {
  return (
    <Section id="team">
      <Reveal>
        <SectionHeading
          index="02"
          label="The team"
          title="两个人，两条互补的能力线"
          description="一位拥有外贸行业经验的产品经理，一位拥有大型项目研发经验的核心开发工程师。我们将行业洞察、产品思维与工程能力相结合，从真实业务需求出发，打造具有实际应用价值的产品。"
        />
      </Reveal>

      <RevealGroup className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-2 lg:gap-8">
        {members.map((member) => (
          <RevealItem key={member.id} className="h-full">
            <MemberCard member={member} />
          </RevealItem>
        ))}
      </RevealGroup>

      {/* 协作关系：一条链，而不是一张组织架构图 */}
      <Reveal className="mt-16">
        <div className="rounded-xl border border-border p-7 lg:p-9">
          <div className="flex items-center gap-3 font-mono text-eyebrow uppercase text-muted-foreground">
            <span>交接方式</span>
            <span className="h-px flex-1 bg-border" />
            <span>中间没有传话损耗</span>
          </div>

          <ol className="mt-8 flex flex-col gap-0 md:flex-row md:items-stretch">
            {flow.map((step, i) => (
              <li key={step.label} className="flex flex-1 items-center gap-3 md:flex-col md:gap-0">
                <div className="flex min-h-16 flex-1 items-center gap-3 md:min-h-0 md:flex-col md:items-start">
                  <span className="font-mono text-eyebrow text-muted-foreground">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm font-medium md:mt-2">{step.label}</span>
                  {step.owner ? (
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-signal md:mt-1">
                      {step.owner}
                    </span>
                  ) : null}
                </div>

                {i < flow.length - 1 ? (
                  <ArrowDown
                    className="size-4 shrink-0 text-border md:mr-3 md:-rotate-90"
                    aria-hidden="true"
                  />
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </Section>
  )
}

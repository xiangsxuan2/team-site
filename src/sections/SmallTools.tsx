import { ArrowUpRight } from 'lucide-react'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { Section, SectionHeading } from '@/components/layout/Section'
import { utilityProjects } from '@/data/projects'
import { site } from '@/data/site'

export function SmallTools() {
  return (
    <Section id="tools">
      <Reveal>
        <SectionHeading
          index="05"
          label="Small tools"
          title={site.toolsTitle}
          description="日常开发和真实问题里攒下来的小东西。不需要大版面，能用就好。"
        />
      </Reveal>

      <RevealGroup className="mt-14 lg:mt-20">
        {utilityProjects.map((project, i) => {
          const primary = project.links[0]

          return (
            <RevealItem key={project.id}>
              <a
                href={primary?.href}
                target={primary ? '_blank' : undefined}
                rel="noreferrer noopener"
                className="group grid grid-cols-[auto_1fr] items-start gap-x-5 gap-y-2 border-t border-border py-6 transition-colors hover:bg-secondary/60 md:grid-cols-[3rem_1.2fr_1.6fr_auto] md:items-center md:gap-x-8 md:px-3"
              >
                <span className="font-mono text-eyebrow text-muted-foreground md:pt-0">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div>
                  <p className="text-lg font-medium tracking-tight">{project.title}</p>
                  <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-muted-foreground">
                    {project.subtitle} · {project.role}
                  </p>
                </div>

                <p className="col-span-2 text-sm leading-relaxed text-muted-foreground text-pretty md:col-span-1">
                  {project.tagline}
                </p>

                <div className="col-span-2 flex items-center justify-between gap-4 md:col-span-1 md:justify-end">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </a>
            </RevealItem>
          )
        })}
        <div className="border-t border-border" />
      </RevealGroup>
    </Section>
  )
}

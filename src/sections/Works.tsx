import { ArrowUpRight, Play } from 'lucide-react'
import { ProjectCover } from '@/components/ProjectCover'
import { TradeWallCover } from '@/components/TradeWallCover'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { Section, SectionHeading } from '@/components/layout/Section'
import { featuredProjects } from '@/data/projects'
import { site } from '@/data/site'
import { cn } from '@/lib/utils'
import type { SiteLink } from '@/types'

function LinkButton({ link, primary }: { link: SiteLink; primary?: boolean }) {
  const Icon = link.kind === 'demo' ? Play : ArrowUpRight
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noreferrer noopener"
      className={cn(
        'group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors',
        primary
          ? 'bg-primary text-primary-foreground hover:bg-primary/85'
          : 'border border-border hover:bg-secondary',
      )}
    >
      {link.label}
      <Icon className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  )
}

export function Works() {
  return (
    <Section id="works">
      <Reveal>
        <SectionHeading
          index="03"
          label="Selected works"
          title={site.worksTitle}
          description={site.worksIntro}
        />
      </Reveal>

      <div className="mt-16 space-y-20 lg:mt-24 lg:space-y-32">
        {featuredProjects.map((project, index) => {
          const flipped = index % 2 === 1

          return (
            <RevealGroup key={project.id} className="group/work">
              <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                <RevealItem
                  className={cn('lg:col-span-7', flipped ? 'lg:order-2' : 'lg:order-1')}
                >
                  <div className="overflow-hidden rounded-xl border border-border bg-card [&_img]:transition-transform [&_img]:duration-700 [&_img]:ease-[cubic-bezier(.16,1,.3,1)] group-hover/work:[&_img]:scale-[1.02]">
                    {project.coverVariant === 'trade-wall' ? (
                      <TradeWallCover className="aspect-16/10" />
                    ) : (
                      <ProjectCover
                        src={project.cover}
                        alt={project.coverAlt}
                        monogram={project.monogram}
                        className="aspect-16/10 rounded-none"
                      />
                    )}
                  </div>
                </RevealItem>

                <RevealItem
                  className={cn('lg:col-span-5', flipped ? 'lg:order-1' : 'lg:order-2')}
                >
                  <div className="flex items-center gap-3 font-mono text-eyebrow uppercase text-muted-foreground">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <span className="h-px w-6 bg-border" />
                    <span>{project.year}</span>
                    <span className="h-px w-6 bg-border" />
                    <span>{project.role}</span>
                  </div>

                  <h3 className="mt-5 text-h2 font-medium">{project.title}</h3>
                  <p className="mt-2 font-serif text-xl italic text-signal">
                    {project.subtitle}
                  </p>

                  <p className="mt-5 text-base font-medium">{project.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.links.length > 0 ? (
                    <div className="mt-8 flex flex-wrap gap-2">
                      {project.links.map((link, i) => (
                        <LinkButton key={link.href} link={link} primary={i === 0} />
                      ))}
                    </div>
                  ) : null}
                </RevealItem>
              </article>
            </RevealGroup>
          )
        })}
      </div>
    </Section>
  )
}

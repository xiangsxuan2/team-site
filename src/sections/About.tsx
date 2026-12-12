import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal'
import { Section, SectionHeading } from '@/components/layout/Section'
import { site } from '@/data/site'

export function About() {
  return (
    <Section id="about">
      <Reveal>
        <SectionHeading
          index="01"
          label="About the studio"
          title={site.aboutTitle}
          description="我们不写传统企业宣传文案。下面三句话就是我们的工作方式。"
        />
      </Reveal>

      <RevealGroup className="mt-14 grid gap-px overflow-hidden rounded-xl bg-border lg:mt-20 lg:grid-cols-3">
        {site.aboutParagraphs.map((paragraph, i) => (
          <RevealItem key={paragraph} className="bg-background">
            <div className="flex h-full flex-col justify-between gap-8 p-7 lg:p-9">
              <span className="font-mono text-eyebrow uppercase text-muted-foreground">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="text-lg leading-relaxed text-pretty">{paragraph}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  )
}

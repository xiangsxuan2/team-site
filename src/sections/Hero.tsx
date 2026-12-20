import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { LinkedRings } from '@/components/LinkedRings'
import { duration, eventYear } from '@/data/hackathon'
import { featuredProjects } from '@/data/projects'
import { github, members, site } from '@/data/site'

const figures = [
  [members.length, '人', '团队成员'],
  [featuredProjects.length, '款', '可体验作品'],
  [duration, 'H', '现场挑战'],
] as const

export function Hero() {
  return (
    <section id="top" tabIndex={-1} className="container-page hero">
      <div className="hero-body">
        <div className="hero-intro">
          <div className="hero-kicker"><i />{eventYear} 黑客松团队简历<span />产品 × 工程</div>
          <h1 lang="en" className="text-display">
            {site.heroLineOne} <br />
            {site.heroLineTwo} <em>{site.heroLineTwoEmphasis}</em>
          </h1>
        </div>
        <LinkedRings />
        <div className="hero-copy">
          <p className="tagline">{site.tagline}</p>
          {[site.intro, site.mission].map(line => (
            <p key={line[0]}>{line.map(part => <span key={part}>{part}</span>)}</p>
          ))}
          <div className="hero-actions">
            <a className="action solid" href="#team">认识我们<ArrowDownRight size={17} /></a>
            <a className="action" href="#works">查看作品<ArrowDownRight size={17} /></a>
            <a className="text-link" href={github.href} target="_blank" rel="noopener noreferrer">
              GitHub<ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
      <dl className="figures">
        {figures.map(([number, unit, caption]) => (
          <div key={caption}>
            <dt>{caption}</dt>
            <dd>{String(number).padStart(2, '0')}<span>{unit}</span></dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

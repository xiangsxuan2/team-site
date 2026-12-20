import { Section } from '@/components/layout/Section'
import { ProjectCover } from '@/components/ProjectCover'
import { ProjectLinks } from '@/components/ProjectDetails'
import { games } from '@/data/projects'
import { site } from '@/data/site'
import { CaseStudy } from './CaseStudy'
import { DeepTouch } from './DeepTouch'

export function Works() {
  return (
    <Section id="works" title={site.worksTitle}>
      <CaseStudy />
      <DeepTouch />
      <div className="games">
        {games.map(game => (
          <article id={game.id} key={game.id} tabIndex={-1}>
            <ProjectCover src={game.cover} alt={game.coverAlt} monogram={game.monogram} className="game-cover" />
            <div className="game-info">
              <h3>{game.title}</h3>
              <p className="game-state">{game.subtitle}</p>
              <p>{game.description}</p>
              <ul className="tags">{game.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
              <ProjectLinks links={game.links} />
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

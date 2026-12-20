import { Section } from '@/components/layout/Section'
import { members, site } from '@/data/site'

export function Team() {
  return (
    <Section id="team" title={site.teamTitle}>
      <div className="profiles">
        {members.map(person => (
          <article key={person.latin} className="profile">
            <div className="profile-head">
              <span className="initials" aria-hidden="true">{person.monogram}</span>
              <div>
                <h3>{person.name}<span>{person.role}</span></h3>
                <p lang="en">{person.latin}</p>
              </div>
            </div>
            <p>{person.experience}{person.highlight && <> <strong>{person.highlight}</strong>。</>}</p>
            <p>{person.expertise}</p>
            <ul className="tags">{person.focus.map(tag => <li key={tag}>{tag}</li>)}</ul>
            <p className="assignment"><b>比赛分工</b><span>{person.assignment}</span></p>
          </article>
        ))}
      </div>
    </Section>
  )
}

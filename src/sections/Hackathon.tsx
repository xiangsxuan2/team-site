import { Section } from '@/components/layout/Section'
import { duration, eventWindow, hackathon } from '@/data/hackathon'

export function Hackathon() {
  return (
    <Section id="hackathon" title={hackathon.title}>
      <div className="preparation">
        <p>{hackathon.intro}</p>
        <ol aria-label="赛前准备时间线">
          {hackathon.preparation.map(item => (
            <li key={item.date} className={item.upcoming ? 'upcoming' : undefined}>
              <time>{item.date}</time>
              <b>{item.title}</b>
              <span>{item.note}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="plan">
        <div className="plan-head">
          <h3 lang="en">{duration} HOURS. <br />LET’S SEE WHAT WE CAN <em>build.</em></h3>
          <div>
            <p className="plan-date">现场计划 · 北京时间<br /><span>{eventWindow}</span></p>
            <p>{hackathon.plan}</p>
          </div>
        </div>
        <ol aria-label="现场计划，累计时间">
          {hackathon.milestones.map(item => (
            <li key={item.elapsed}>
              <b>{item.elapsed}</b>
              <time>{item.at}</time>
              <p>{item.goal}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

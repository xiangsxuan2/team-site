import { ArrowUpRight, Download } from 'lucide-react'
import type { Project, SiteLink } from '@/types'

export function ProjectLinks({ links }: { links: SiteLink[] }) {
  return (
    <div className="project-links">
      {links.map(({ href, kind, label }) => (
        <a key={href} className="text-link" href={href} target="_blank" rel="noopener noreferrer">
          {label}{kind === 'download' ? <Download size={16} /> : <ArrowUpRight size={16} />}
        </a>
      ))}
    </div>
  )
}

export function ProjectIntro({ project, scale }: { project: Project, scale: string[] }) {
  return (
    <div className="project-intro">
      <div>
        <h3>{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p>{project.description}</p>
      </div>
      <ProjectLinks links={project.links} />
      <ul className="scale-line">
        {scale.map(label => <li key={label}>{label}</li>)}
      </ul>
      <ul className="tags">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
    </div>
  )
}

export function Findings({ items }: { items: { title: string, detail: string }[] }) {
  return (
    <div className="findings">
      {items.map(item => (
        <div key={item.title}>
          <h4>{item.title}</h4>
          <p>{item.detail}</p>
        </div>
      ))}
    </div>
  )
}

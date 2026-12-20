import { nav } from '@/data/site'
import type { ReactNode } from 'react'

type SectionId = (typeof nav)[number]['id']

export function Section({ id, title, children }: {
  id: SectionId
  title: ReactNode
  children: ReactNode
}) {
  const index = nav.findIndex((item) => item.id === id)
  const item = nav[index]
  return (
    <section id={id} className="chapter" aria-labelledby={id + '-title'} tabIndex={-1}>
      <div className="container-page">
        <div className="chapter-label">
          <span className="chapter-number">0{index + 1}</span>
          {item.label}
          <span lang="en">{item.labelEn}</span>
        </div>
        <h2 id={id + '-title'}>{title}</h2>
        {children}
      </div>
    </section>
  )
}

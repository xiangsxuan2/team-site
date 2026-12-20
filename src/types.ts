export interface SiteLink {
  label: string
  href: string
  kind: 'site' | 'github' | 'demo' | 'mail' | 'download'
}

export interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  tags: string[]
  links: SiteLink[]
}

export interface IllustratedProject extends Project {
  cover: string
  coverAlt: string
  monogram: string
}

export interface TradeEmployee {
  id: string
  name: string
  task: string
  output: string
  media: string
  coverAlt: string
  duration: string
}

export interface Member {
  name: string
  latin: string
  role: string
  monogram: string
  experience: string
  highlight?: string
  expertise: string
  focus: string[]
  assignment: string
}

export interface NavLink {
  label: string
  href: string
}

export interface StatItem {
  value: string
  countTo: number
  decimals?: number
  suffix: string
  title: string
  description: string
}

export interface PillarItem {
  id: string
  tag: string
  title: string
  categories: string
  context: string
  focusBody: string
  linkLabel: string
  linkHref: string
  isExternal?: boolean
  visual:
    | { kind: 'photo'; src: string; alt: string }
    | { kind: 'plate'; kicker: string; title: string; footer: string }
}

export interface AgendaHighlight {
  kicker: string
  description: string
}

export interface AgendaPhase {
  number: string
  title: string
  description: string
  isPeak?: boolean
}

export interface ProgramItem {
  id: string
  title: string
  description: string
  imageSrc: string
  imageAlt: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

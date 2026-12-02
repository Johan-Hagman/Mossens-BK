import type { SectionId } from '../../data/sections'

type Props = {
  section: SectionId
  index: number
  label: string
  description: string
}

export function SectionCard({ section, index, label, description }: Props) {
  return (
    <a className="section-card" href={`#${section}`}>
      <span className="card-index">0{index + 1}</span>
      <span className="card-title">{label}</span>
      <span className="card-description">{description}</span>
      <span className="card-arrow" aria-hidden="true">
        ↗
      </span>
    </a>
  )
}

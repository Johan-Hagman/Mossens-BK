import type { SectionId } from '../data/sections'
import type { Translation } from '../locales'

type Props = {
  section: SectionId
  copy: Translation
}

export function ComingSoonPage({ section, copy }: Props) {
  return (
    <section className="coming-soon" aria-labelledby="coming-soon-title">
      <p className="eyebrow">
        Mossens BK · {copy.sections[section].label}
      </p>
      <h1 id="coming-soon-title">
        {copy.sections[section].label}
        <span>.</span>
      </h1>
      <p className="coming-soon-description">{copy.sections[section].description}</p>
      <p className="coming-soon-note">{copy.comingSoon.message}</p>
      <a className="primary-link" href="#home">
        {copy.comingSoon.backHome} <span aria-hidden="true">↗</span>
      </a>
    </section>
  )
}

import { sectionIds } from '../../data/sections'
import type { Translation } from '../../locales'
import { SectionCard } from './SectionCard'

export function SectionNavigation({ copy }: { copy: Translation }) {
  return (
    <section className="club-sections" aria-labelledby="sections-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{copy.home.sections.eyebrow}</p>
          <h2 id="sections-title">{copy.home.sections.title}</h2>
        </div>
        <p className="section-intro">{copy.home.sections.description}</p>
      </div>

      <div className="section-grid">
        {sectionIds.map((section, index) => (
          <SectionCard
            key={section}
            section={section}
            index={index}
            label={copy.sections[section].label}
            description={copy.sections[section].description}
          />
        ))}
      </div>
    </section>
  )
}

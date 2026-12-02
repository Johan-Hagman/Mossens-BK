import clubLogotype from '../assets/mossen-logo.png'
import { sectionIds, type PageId } from '../data/sections'
import type { Language, Translation } from '../locales'
import { LanguageSwitcher } from './LanguageSwitcher'

type Props = {
  page: PageId
  language: Language
  copy: Translation
  onLanguageChange: (language: Language) => void
}

export function SiteHeader({ page, language, copy, onLanguageChange }: Props) {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label={copy.brand.homeLabel}>
        <img className="brand-crest" src={clubLogotype} alt="" />
        <span className="brand-name">
          Mossens BK
          <span>{copy.brand.subtitle}</span>
        </span>
      </a>

      <nav className="main-nav" aria-label={copy.navigation.label}>
        <a href="#home" aria-current={page === 'home' ? 'page' : undefined}>
          {copy.navigation.home}
        </a>
        {sectionIds.map((section) => (
          <a
            href={`#${section}`}
            key={section}
            aria-current={page === section ? 'page' : undefined}
          >
            {copy.sections[section].label}
          </a>
        ))}
      </nav>

      <LanguageSwitcher
        language={language}
        copy={copy}
        onLanguageChange={onLanguageChange}
      />
    </header>
  )
}

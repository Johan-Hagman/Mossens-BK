import type { Language, Translation } from '../locales'

type Props = {
  language: Language
  copy: Translation
  onLanguageChange: (language: Language) => void
}

const languageOptions = ['en', 'sv'] as const

export function LanguageSwitcher({ language, copy, onLanguageChange }: Props) {
  return (
    <div className="language-switch" role="group" aria-label={copy.language.switchLabel}>
      {languageOptions.map((option) => (
        <button
          className={`language-button${language === option ? ' is-selected' : ''}`}
          type="button"
          key={option}
          aria-label={copy.language[option === 'en' ? 'english' : 'swedish']}
          aria-pressed={language === option}
          onClick={() => onLanguageChange(option)}
        >
          <span className="language-icon" aria-hidden="true">
            {option.toUpperCase()}
          </span>
          <span className="language-name">
            {copy.language[option === 'en' ? 'english' : 'swedish']}
          </span>
        </button>
      ))}
    </div>
  )
}

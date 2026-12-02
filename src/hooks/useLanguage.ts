import { useEffect, useState } from 'react'
import { getTranslations, type Language } from '../locales'

export function useLanguage() {
  const [language, setLanguage] = useState<Language>('sv')
  const copy = getTranslations(language)

  useEffect(() => {
    document.documentElement.lang = language
    document.title = copy.meta.title

    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (description) description.content = copy.meta.description
  }, [copy.meta.description, copy.meta.title, language])

  return { language, setLanguage, copy }
}

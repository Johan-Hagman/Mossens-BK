import type { ReactNode } from 'react'
import type { PageId } from '../data/sections'
import type { Language, Translation } from '../locales'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

type Props = {
  page: PageId
  language: Language
  copy: Translation
  onLanguageChange: (language: Language) => void
  children: ReactNode
}

export function SiteLayout({
  page,
  language,
  copy,
  onLanguageChange,
  children,
}: Props) {
  return (
    <div className="site-shell">
      <SiteHeader
        page={page}
        language={language}
        copy={copy}
        onLanguageChange={onLanguageChange}
      />
      <main>{children}</main>
      <SiteFooter copy={copy} />
    </div>
  )
}

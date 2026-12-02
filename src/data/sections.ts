export const sectionIds = ['teams', 'schedule', 'club', 'merch'] as const

export type SectionId = (typeof sectionIds)[number]
export type PageId = 'home' | SectionId

export const isSectionId = (value: string): value is SectionId =>
  sectionIds.some((sectionId) => sectionId === value)

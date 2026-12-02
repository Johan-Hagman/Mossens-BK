import translationData from './translations.json'

export type Language = keyof typeof translationData
export type Translation = typeof translationData.en

const translations: Record<Language, Translation> = translationData

export const getTranslations = (language: Language): Translation => translations[language]

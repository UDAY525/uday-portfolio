import React, { createContext, useContext, useEffect, useState } from 'react'
import {
  LANGUAGES,
  TRANSLATIONS,
  type LangCode,
  type LanguageMeta,
  type TranslationDict,
} from './translations'

interface LanguageContextValue {
  lang: LangCode
  meta: LanguageMeta
  t: TranslationDict
  setLang: (code: LangCode) => void
}

const STORAGE_KEY = 'uday-portfolio-lang'

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  meta: LANGUAGES[0],
  t: TRANSLATIONS.en,
  setLang: () => {},
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<LangCode>(() => {
    if (typeof window === 'undefined') return 'en'
    const saved = window.localStorage.getItem(STORAGE_KEY) as LangCode | null
    if (saved && saved in TRANSLATIONS) return saved
    return 'en'
  })

  const setLang = (code: LangCode) => {
    setLangState(code)
    try {
      window.localStorage.setItem(STORAGE_KEY, code)
    } catch {
      // ignore storage errors
    }
  }

  const meta = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0]

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = meta.dir || 'ltr'
  }, [lang, meta.dir])

  return (
    <LanguageContext.Provider value={{ lang, meta, t: TRANSLATIONS[lang], setLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}

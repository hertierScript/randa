import { useEffect, useState } from 'react'
import { LanguageContext } from './context'
import { translations } from './translations'

const column = { en: 0, fr: 1 }

function savedLanguage() {
  try {
    const saved = localStorage.getItem('language')
    return saved in column ? saved : 'rw'
  } catch {
    return 'rw'
  }
}

function LanguageProvider({ children }) {
  const [lang, setLang] = useState(savedLanguage)
  const t = (text) => translations[text]?.[column[lang]] ?? text

  useEffect(() => {
    const translate = (text) => translations[text]?.[column[lang]] ?? text
    document.documentElement.lang = lang
    document.title = `Randa — ${translate('Gucunga ubucuruzi & EBM')}`
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', translate('Gucunga ubucuruzi na fagitire za EBM ahantu hamwe.'))
    try {
      localStorage.setItem('language', lang)
    } catch {
      // storage can be blocked; the choice still applies for this visit
    }
  }, [lang])

  return <LanguageContext value={{ lang, setLang, t }}>{children}</LanguageContext>
}

export default LanguageProvider

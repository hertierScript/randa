import { useLanguage } from '../i18n/context'
import { useEffect, useState } from 'react'

function ThemeToggle() {
  const { t } = useLanguage()
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || 'light',
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // storage can be blocked; the theme still applies for this visit
    }
  }, [theme])

  const dark = theme === 'dark'
  return (
    <button
      type="button"
      className="icon-button"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-label={t(dark ? 'Koresha ibara ryera' : 'Koresha ibara ryijimye')}
    >
      <img src={`${import.meta.env.BASE_URL}${dark ? 'sun' : 'moon'}.png`} alt="" width="24" height="24" />
    </button>
  )
}

export default ThemeToggle

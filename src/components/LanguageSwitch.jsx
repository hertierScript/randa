import { useRef } from 'react'
import { useLanguage } from '../i18n/context'
import Flag from './Flag'

const languages = [
  ['rw', 'Kinyarwanda'],
  ['en', 'English'],
  ['fr', 'Français'],
]

function LanguageSwitch() {
  const { lang, setLang, t } = useLanguage()
  const menu = useRef(null)

  return (
    <details
      className="language"
      ref={menu}
      onBlur={(event) => {
        if (!menu.current.contains(event.relatedTarget)) menu.current.open = false
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') menu.current.open = false
      }}
    >
      <summary tabIndex={0} aria-label={t('Hitamo ururimi')}>
        <Flag code={lang} /> {lang.toUpperCase()}
      </summary>
      <ul>
        {languages.map(([code, name]) => (
          <li key={code}>
            <button
              type="button"
              lang={code}
              aria-pressed={code === lang}
              onClick={(event) => {
                event.currentTarget.focus()
                setLang(code)
                menu.current.open = false
              }}
            >
              <Flag code={code} /> {name}
            </button>
          </li>
        ))}
      </ul>
    </details>
  )
}

export default LanguageSwitch

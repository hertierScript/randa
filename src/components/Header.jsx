import { useLanguage } from '../i18n/context'
import { useState } from 'react'
import LanguageSwitch from './LanguageSwitch'
import Brand from './Brand'
import Icon from './Icon'
import ThemeToggle from './ThemeToggle'

const links = [
  { href: '#ibyo', label: 'Ibitwerekeye' },
  { href: '#abacuruzi', label: 'Ku Bacuruzi' },
  { href: '#/contact', label: 'Twandikire' },
]

function Header({ hash }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="header">
      <div className="container header-inner">
        <Brand />
        <nav id="menu" className={open ? 'menu open' : 'menu'} aria-label={t("Ibice by'urubuga")}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={close}
              aria-current={hash === link.href ? 'page' : undefined}
            >
              {t(link.label)}
            </a>
          ))}
          <a className="btn btn-primary" href="#/signup">
            {t('Koresha Randa')} <Icon name="arrow" />
          </a>
        </nav>
        <div className="header-actions">
          <LanguageSwitch />
          <ThemeToggle />
          <button
            type="button"
            className="icon-button menu-button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="menu"
            aria-label={t(open ? 'Funga urutonde' : 'Fungura urutonde')}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header

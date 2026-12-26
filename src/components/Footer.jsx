import { useLanguage } from '../i18n/context'
import Brand from './Brand'

function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <Brand />
          <p className="muted small">© {new Date().getFullYear()} Randa</p>
        </div>
        <div>
          <p className="kicker">{t('Vugana natwe')}</p>
          <a href="#/contact">{t('Ubufasha & Ubufatanye')}</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer

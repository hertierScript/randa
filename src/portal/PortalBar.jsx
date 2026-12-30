import Brand from '../components/Brand'
import LanguageSwitch from '../components/LanguageSwitch'
import ThemeToggle from '../components/ThemeToggle'

function PortalBar() {
  return (
    <header className="auth-bar">
      <Brand />
      <div className="header-actions">
        <LanguageSwitch />
        <ThemeToggle />
      </div>
    </header>
  )
}

export default PortalBar

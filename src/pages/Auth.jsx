import { useLanguage } from '../i18n/context'
import LanguageSwitch from '../components/LanguageSwitch'
import Brand from '../components/Brand'
import DemoForm from '../components/DemoForm'
import Field from '../components/Field'
import Icon from '../components/Icon'
import ThemeToggle from '../components/ThemeToggle'
import { load, save } from '../portal/store'
import Logo from '../assets/logo.png'

// Sign-up moves on to the business setup. Only the name is kept.
function SignupForm({ className, children }) {
  return (
    <form
      className={className}
      onSubmit={(event) => {
        event.preventDefault()
        save({ name: event.currentTarget.elements.name.value })
        window.location.hash = '#/setup'
      }}
    >
      {children}
    </form>
  )
}

// No accounts yet: logging in reopens the business saved in this browser.
function ReturnForm({ className, children }) {
  return (
    <form
      className={className}
      onSubmit={(event) => {
        event.preventDefault()
        window.location.hash = load().path === 'api' ? '#/connect' : '#/dashboard'
      }}
    >
      {children}
    </form>
  )
}

function Auth({ signup }) {
  const Form = signup ? SignupForm : load().path === 'api' || load().type ? ReturnForm : DemoForm
  const { t } = useLanguage()
  const title = signup ? 'Fungura konti' : 'Injira muri Randa'
  return (
    <div className="container auth">
      <header className="auth-bar">
        <Brand />
        <div className="header-actions">
          <LanguageSwitch />
          <ThemeToggle />
          <a className="btn" href="#top">
            <Icon name="left" /> {t("Subira ahabanza")}
          </a>
        </div>
      </header>

      <main className={signup ? 'card auth-card signup' : 'card auth-card'}>
        <Form className="form">
          <nav className="tabs">
            <a href="#/login" aria-current={signup ? undefined : 'page'}>{t("Injira")}</a>
            <a href="#/signup" aria-current={signup ? 'page' : undefined}>{t("Fungura konti")}</a>
          </nav>
          <h1>{t(title)}</h1>
          <p className="muted">
            {t(signup ? 'Tangira gucunga ubucuruzi bwawe na Randa.' : 'Komeza gucunga ubucuruzi bwawe na Randa.')}
          </p>
          {signup && (
            <Field name="name" label="Amazina yawe" placeholder="Andika amazina yawe" autoComplete="name" required />
          )}
          <Field label="Imeyili" type="email" placeholder="izina@example.com" autoComplete="email" required />
          <Field
            label="Ijambobanga"
            type="password"
            placeholder={signup ? 'Hitamo ijambobanga' : 'Andika ijambobanga'}
            autoComplete={signup ? 'new-password' : 'current-password'}
            required
          />
          <button className="btn btn-primary" type="submit">
            {t(signup ? 'Fungura konti' : 'Injira')} <Icon name="right" />
          </button>
        </Form>

        <aside className="auth-art">
          <p className="pill">Randa / EBM</p>
          <div className="disc"><img src={Logo} alt="" /></div>
          <h2>{t("Ubucuruzi bwawe,")} <span>{t("mu biganza byawe.")}</span></h2>
          <p className="muted">
            {t("Kurikirana ibyacurujwe kandi utange fagitire za EBM ahantu hamwe.")}
          </p>
        </aside>
      </main>

      <footer className="auth-foot muted small">
        <span>© {new Date().getFullYear()} Randa</span>
        <span>{t("Gucunga ubucuruzi & EBM")}</span>
      </footer>
    </div>
  )
}

export default Auth

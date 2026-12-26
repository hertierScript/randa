import Brand from '../components/Brand'
import DemoForm from '../components/DemoForm'
import Field from '../components/Field'
import Icon from '../components/Icon'
import ThemeToggle from '../components/ThemeToggle'
import Logo from '../assets/logo.png'

function Auth({ signup }) {
  const title = signup ? 'Fungura konti' : 'Injira muri Randa'
  return (
    <div className="container auth">
      <header className="auth-bar">
        <Brand />
        <div className="header-actions">
          <ThemeToggle />
          <a className="btn" href="#top">
            <Icon name="left" /> Subira ahabanza
          </a>
        </div>
      </header>

      <main className={signup ? 'card auth-card signup' : 'card auth-card'}>
        <DemoForm className="form">
          <nav className="tabs">
            <a href="#/login" aria-current={signup ? undefined : 'page'}>Injira</a>
            <a href="#/signup" aria-current={signup ? 'page' : undefined}>Fungura konti</a>
          </nav>
          <h1>{title}</h1>
          <p className="muted">
            {signup ? 'Tangira' : 'Komeza'} gucunga ubucuruzi bwawe na Randa.
          </p>
          {signup && (
            <Field label="Amazina yawe" placeholder="Andika amazina yawe" autoComplete="name" required />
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
            {signup ? 'Fungura konti' : 'Injira'} <Icon name="right" />
          </button>
        </DemoForm>

        <aside className="auth-art">
          <p className="pill">Randa / EBM</p>
          <div className="disc"><img src={Logo} alt="" /></div>
          <h2>Ubucuruzi bwawe, <span>mu biganza byawe.</span></h2>
          <p className="muted">
            Kurikirana ibyacurujwe kandi utange fagitire za EBM ahantu hamwe.
          </p>
        </aside>
      </main>

      <footer className="auth-foot muted small">
        <span>© {new Date().getFullYear()} Randa</span>
        <span>Gucunga ubucuruzi &amp; EBM</span>
      </footer>
    </div>
  )
}

export default Auth

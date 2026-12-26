import { useState } from 'react'
import ThemeToggle from '../ThemeToggle/ThemeToggle'
import Logo from '../../assets/Logo.svg?url'
import './Navigation.css'

const links = [
  { href: '#features', label: 'Ibitwerekeye' },
  { href: '#how', label: 'Ku Bacuruzi' },
  { href: '#contact', label: 'Twandikire' },
  { href: '#', label: 'Koresha Randa' },
]

function ArrowUpRightIcon() {
  return (
    <svg
      className="nav-cta-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7M7 7h10v10" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

function Navigation() {
  const [open, setOpen] = useState(false)

  return (
    <header className="nav">
      <div className="container nav-inner">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <img className="brand-mark" src={Logo} alt="" aria-hidden="true" />
          <span>RANDA</span>
        </a>

        <nav className="nav-links" aria-label="Main">
          {links.map((link) =>
            link.href === '#' ? (
              <a key={link.href} className="nav-cta" href={link.href}>
                {link.label}
                <ArrowUpRightIcon />
              </a>
            ) : (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ),
          )}
        </nav>

        <div className="nav-actions">
          <ThemeToggle />
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="mobile-menu" id="mobile-menu" aria-label="Mobile">
          <div className="container">
            {links.map((link) =>
              link.href === '#' ? (
                <a
                  key={link.href}
                  className="nav-cta"
                  href={link.href}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                  <ArrowUpRightIcon />
                </a>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              ),
            )}
          </div>
        </nav>
      )}
    </header>
  )
}

export default Navigation
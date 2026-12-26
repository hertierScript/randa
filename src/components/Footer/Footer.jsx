import './Footer.css'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a className="brand" href="#top">
            <span className="brand-mark" aria-hidden="true">
              R
            </span>
            <span>Randa</span>
          </a>
          <p>EBM &amp; tax clarity, built for real life.</p>
        </div>

        <nav className="footer-links" aria-label="Footer">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <a href="#contact">Contact</a>
        </nav>

        <p className="copyright">© {year} Randa. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
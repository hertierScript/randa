import Brand from './Brand'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <Brand />
          <p className="muted small">© {new Date().getFullYear()} Randa</p>
        </div>
        <div>
          <p className="kicker">Vugana natwe</p>
          <a href="#/contact">Ubufasha &amp; Ubufatanye</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer

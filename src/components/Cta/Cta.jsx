import './Cta.css'

function Cta() {
  return (
    <section className="section cta-section" id="contact">
      <div className="container">
        <div className="cta-panel">
          <p className="eyebrow">Get started</p>
          <h2>Ready for a clearer next step?</h2>
          <p>
            Start with Randa and bring your evidence and tax questions into one
            place.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#top">
              Start with Randa
            </a>
            <a className="btn btn-ghost" href="#features">
              Explore features
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Cta
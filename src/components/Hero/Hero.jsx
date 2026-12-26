import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="eyebrow">KU BWAWE.</p>
          <h1>
            Make confident decisions with clear evidence and straightforward
            tax guidance.
          </h1>
          <p className="hero-text">
            Randa brings evidence-based insight and tax calculations together in
            one workspace, so you can review what matters and move forward with
            confidence.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#contact">
              Get started
            </a>
            <a className="btn btn-ghost" href="#features">
              Explore features
            </a>
          </div>
          <p className="hero-note">Built for teams and individuals who want clarity.</p>
        </div>

        <div className="hero-preview" aria-hidden="true">
          <div className="preview-card">
            <div className="preview-head">
              <div>
                <p className="preview-label">Weekly overview</p>
                <p className="preview-title">On track</p>
              </div>
              <span className="preview-badge">This week</span>
            </div>

            <div className="preview-metrics">
              <div className="metric">
                <span>Evidence reviews</span>
                <strong>12</strong>
              </div>
              <div className="metric">
                <span>Tax tasks</span>
                <strong>3</strong>
              </div>
              <div className="metric">
                <span>Next deadline</span>
                <strong>5 days</strong>
              </div>
            </div>

            <div className="preview-progress">
              <span style={{ width: '72%' }} />
            </div>
            <p className="preview-foot">72% of your weekly checklist is complete.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
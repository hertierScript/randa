function EvidenceIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3l7 3v5c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  )
}

function TaxIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 8h6M9 12h.01M15 12h.01M9 16h6" />
    </svg>
  )
}

function PrivacyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      <circle cx="12" cy="16" r="1" />
    </svg>
  )
}

const features = [
  {
    title: 'Evidence first',
    text: 'Every insight comes with clear reasoning, so you can see why a recommendation makes sense.',
    icon: EvidenceIcon,
  },
  {
    title: 'Tax made simple',
    text: 'Calculations, deadlines, and next steps in one place, without the busywork.',
    icon: TaxIcon,
  },
  {
    title: 'Private by design',
    text: 'Your information stays yours, with secure access and sensible defaults.',
    icon: PrivacyIcon,
  },
]

import './Features.css'

function Features() {
  return (
    <section className="section" id="features">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Features</p>
          <h2>Everything you need, in one clear workspace.</h2>
          <p className="section-text">
            Randa keeps the useful details close, so you can focus on the
            decisions instead of the paperwork.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <article className="feature-card" key={feature.title}>
                <span className="feature-icon">
                  <Icon />
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Features
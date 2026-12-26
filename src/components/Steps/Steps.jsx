import './Steps.css'

const steps = [
  {
    title: 'Connect',
    text: 'Bring in the information you already use, or start with a clean workspace.',
  },
  {
    title: 'Review',
    text: 'See evidence, calculations, and next steps side by side, with room to ask questions.',
  },
  {
    title: 'Act',
    text: 'Export what you need and take the next step with confidence.',
  },
]

function Steps() {
  return (
    <section className="section section-muted" id="how">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">How it works</p>
          <h2>From first step to final check.</h2>
          <p className="section-text">
            A simple process that keeps you in control from beginning to end.
          </p>
        </div>

        <ol className="steps">
          {steps.map((step, index) => (
            <li className="step" key={step.title}>
              <span className="step-number">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Steps
import { useState } from 'react'

// No backend yet: say so instead of pretending the form was sent.
function DemoForm({ className, children }) {
  const [sent, setSent] = useState(false)
  return (
    <form
      className={className}
      onSubmit={(event) => {
        event.preventDefault()
        setSent(true)
      }}
    >
      {children}
      <p className="notice" role="status">
        {sent ? 'Iyi serivisi ntirakora. Nta makuru yoherejwe.' : ''}
      </p>
    </form>
  )
}

export default DemoForm

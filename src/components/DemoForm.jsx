import { useLanguage } from '../i18n/context'
import { useState } from 'react'

// No backend yet: say so instead of pretending the form was sent.
function DemoForm({ className, children }) {
  const { t } = useLanguage()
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
        {sent ? t('Iyi serivisi ntirakora. Nta makuru yoherejwe.') : ''}
      </p>
    </form>
  )
}

export default DemoForm

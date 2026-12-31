import { useEffect, useRef } from 'react'
import Icon from '../components/Icon'
import { useLanguage } from '../i18n/context'

// A form in a native dialog; Escape and the close button both dismiss it.
function Modal({ title, submit, onSubmit, onClose, children }) {
  const { t } = useLanguage()
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current.open) ref.current.showModal()
  }, [])
  return (
    <dialog ref={ref} className="p-modal" onClose={onClose}>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          const form = new FormData(event.currentTarget)
          onSubmit(Object.fromEntries(form), form)
          onClose()
        }}
      >
        <div className="p-head">
          <h2>{t(title)}</h2>
          <button type="button" className="icon-button" onClick={onClose} aria-label={t('Funga')}><Icon name="close" /></button>
        </div>
        {children}
        {submit && <button type="submit" className="btn btn-primary">{t(submit)}</button>}
      </form>
    </dialog>
  )
}

export default Modal

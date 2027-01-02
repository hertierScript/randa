import { useState } from 'react'
import { useLanguage } from '../i18n/context'
import Modal from './Modal'

const shown = 3

// The first few rows on the page; the whole list opens in a dialog.
function ShortList({ title, rows, row, empty }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  return (
    <>
      <ul className="p-list">{rows.slice(0, shown).map(row)}</ul>
      {!rows.length && <p className="muted">{t(empty)}</p>}
      {rows.length > shown && (
        <button type="button" className="p-link p-more" onClick={() => setOpen(true)}>{t('Reba byose')} ({rows.length})</button>
      )}
      {open && (
        <Modal title={title} onClose={() => setOpen(false)}>
          <ul className="p-list">{rows.map(row)}</ul>
          {!rows.length && <p className="muted">{t(empty)}</p>}
        </Modal>
      )}
    </>
  )
}

export default ShortList

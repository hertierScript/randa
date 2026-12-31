import { useState } from 'react'
import Icon from '../components/Icon'
import { useLanguage } from '../i18n/context'
import { money, totals } from './books'

function Staff({ books, days, onAdd, onRemove }) {
  const { t } = useLanguage()
  const [name, setName] = useState('')
  const { sales } = totals(books, days)
  return (
    <section className="p-card">
      <form
        className="p-head"
        onSubmit={(event) => {
          event.preventDefault()
          if (name.trim()) onAdd(name.trim())
          setName('')
        }}
      >
        <input className="p-search" value={name} onChange={(e) => setName(e.target.value)} placeholder={t("Izina ry'umukasha")} aria-label={t("Izina ry'umukasha")} />
        <button type="submit" className="btn btn-primary"><Icon name="plus" /> {t('Ongeraho')}</button>
      </form>
      <ul className="p-list">
        {(books.staff ?? []).map((person) => {
          const own = sales.filter((s) => s.cashier === person.name)
          return (
            <li key={person.id}>
              <span>{person.name}<small>{own.length} {t('igurisha')}</small></span>
              <b>{money(own.reduce((a, s) => a + s.qty * s.price, 0))}</b>
              <button type="button" className="p-icon" onClick={() => onRemove(person)} aria-label={`${t('Siba')} ${person.name}`}><Icon name="trash" /></button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default Staff

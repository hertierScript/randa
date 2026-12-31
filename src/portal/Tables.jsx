import { useState } from 'react'
import Icon from '../components/Icon'
import { useLanguage } from '../i18n/context'
import { money } from './books'

function Tables({ books, nameOf, onAdd, onDrop, onCount, onPay }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(1)
  const count = books.tableCount ?? 8
  const orders = books.orders ?? {}
  const itemOf = (id) => books.items.find((i) => i.id === id)
  const lines = (orders[open] ?? []).filter((l) => itemOf(l.itemId))
  const sumOf = (n) => (orders[n] ?? []).reduce((a, l) => a + (itemOf(l.itemId)?.price ?? 0) * l.qty, 0)
  // Pieces already on an open order cannot be ordered again.
  const left = (item) => item.stock === null ? Infinity : item.stock - Object.values(orders).flat().filter((l) => l.itemId === item.id).reduce((a, l) => a + l.qty, 0)

  return (
    <div className="p-grid">
      <section className="p-card">
        <div className="p-head">
          <h2>{t('Ameza')}</h2>
          <button type="button" className="btn" onClick={() => onCount(count + 1)}><Icon name="plus" /> {t('Ongeraho')}</button>
        </div>
        <div className="p-tables">
          {Array.from({ length: count }, (_, i) => i + 1).map((n) => (
            <button type="button" key={n} aria-pressed={open === n} className={sumOf(n) ? 'busy' : ''} onClick={() => setOpen(n)}>
              <strong>{n}</strong>
              <small>{sumOf(n) ? money(sumOf(n)) : t('Irimo ubusa')}</small>
            </button>
          ))}
        </div>
      </section>

      <section className="p-card">
        <h2>{t('Ameza')} {open}</h2>
        <div className="p-menu">
          {books.items.map((i) => (
            <button type="button" className="btn" key={i.id} disabled={left(i) <= 0} onClick={() => onAdd(open, i.id)}>{nameOf(i)}</button>
          ))}
        </div>
        <ul className="p-list">
          {lines.map((l) => (
            <li key={l.itemId}>
              <span>{l.qty} × {nameOf(itemOf(l.itemId))}</span>
              <b>{money(itemOf(l.itemId).price * l.qty)}</b>
              <button type="button" className="p-icon" onClick={() => onDrop(open, l.itemId)} aria-label={`${t('Siba')} ${nameOf(itemOf(l.itemId))}`}><Icon name="trash" /></button>
            </li>
          ))}
        </ul>
        {lines.length ? (
          <button type="button" className="btn btn-primary p-pay" onClick={() => onPay(open)}>{t('Ishyura')} {money(sumOf(open))}</button>
        ) : (
          <p className="p-empty">{t('Hitamo ibyo batumije.')}</p>
        )}
      </section>
    </div>
  )
}

export default Tables

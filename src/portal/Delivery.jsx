import { useState } from 'react'
import Icon from '../components/Icon'
import { useLanguage } from '../i18n/context'
import { money } from './books'

// Home delivery: orders waiting or on the way, and the riders who take them.
function Delivery({ books, nameOf, onNew, onSend, onDone, onCancel, onAddRider, onRemoveRider }) {
  const { t } = useLanguage()
  const [name, setName] = useState('')
  const riders = books.riders ?? []
  const orders = books.deliveries ?? []
  const linesOf = (order) => order.lines.map((l) => ({ ...l, item: books.items.find((i) => i.id === l.itemId) })).filter((l) => l.item)

  return (
    <div className="p-grid">
      <section className="p-card">
        <div className="p-head">
          <h2>{t('Ibyo kugeza ku bakiriya')}</h2>
          <button type="button" className="btn btn-primary" onClick={onNew}><Icon name="plus" /> {t('Komande nshya')}</button>
        </div>
        <ul className="p-list">
          {orders.map((order) => {
            const lines = linesOf(order)
            const out = order.status === 'out'
            return (
              <li key={order.id} className="p-order">
                <span>
                  <strong>{order.customer} <em className={out ? 'p-tag good' : 'p-tag warn'}>{t(out ? 'Iri mu nzira' : 'Itegereje')}</em></strong>
                  <small>{[order.phone, order.address].filter(Boolean).join(' · ')}</small>
                  <small>{lines.map((l) => `${l.qty} × ${nameOf(l.item)}`).join(', ')}</small>
                </span>
                <b>{money(lines.reduce((a, l) => a + l.item.price * l.qty, 0))}</b>
                <div className="p-order-actions">
                  <select aria-label={t('Umumotari')} value={order.rider} onChange={(e) => onSend(order, { rider: e.target.value })}>
                    <option value="">{t('Umumotari')}…</option>
                    {riders.map((r) => <option key={r.id} value={r.name}>{r.name}</option>)}
                  </select>
                  {out
                    ? <button type="button" className="btn btn-primary" onClick={() => onDone(order)}>{t('Byageze')}</button>
                    : <button type="button" className="btn" onClick={() => onSend(order, { status: 'out' })}>{t('Ohereza')}</button>}
                  <button type="button" className="p-icon" onClick={() => onCancel(order)} aria-label={`${t('Siba')} ${order.customer}`}><Icon name="trash" /></button>
                </div>
              </li>
            )
          })}
        </ul>
        {!orders.length && <p className="p-empty">{t('Nta kintu kirimo.')}</p>}
      </section>

      <section className="p-card">
        <h2>{t('Abamotari')}</h2>
        <form
          className="p-head p-add"
          onSubmit={(event) => {
            event.preventDefault()
            if (name.trim()) onAddRider(name.trim())
            setName('')
          }}
        >
          <input className="p-search" value={name} onChange={(e) => setName(e.target.value)} placeholder={t('Izina')} aria-label={t('Izina')} />
          <button type="submit" className="btn"><Icon name="plus" /> {t('Ongeraho')}</button>
        </form>
        <ul className="p-list">
          {riders.map((r) => (
            <li key={r.id}>
              <span>{r.name}<small>{orders.filter((o) => o.rider === r.name && o.status === 'out').length} {t('mu nzira')}</small></span>
              <button type="button" className="p-icon" onClick={() => onRemoveRider(r)} aria-label={`${t('Siba')} ${r.name}`}><Icon name="trash" /></button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default Delivery

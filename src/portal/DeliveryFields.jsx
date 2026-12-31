import { useState } from 'react'
import Icon from '../components/Icon'
import { useLanguage } from '../i18n/context'
import { money } from './books'

// Customer details and one or more items. left() is what is still free to order.
function DeliveryFields({ items, riders, nameOf, left }) {
  const { t } = useLanguage()
  const available = items.filter((i) => left(i) > 0)
  const [rows, setRows] = useState([{ id: available[0]?.id, qty: 1 }])
  if (!available.length) return <p>{t('Banza wongere ibicuruzwa mu bubiko.')}</p>
  const itemOf = (id) => items.find((i) => i.id === id)
  const update = (index, patch) => setRows(rows.map((r, i) => (i === index ? { ...r, ...patch } : r)))
  const unused = available.filter((i) => !rows.some((r) => r.id === i.id))
  const total = rows.reduce((a, r) => a + (itemOf(r.id)?.price ?? 0) * (Number(r.qty) || 0), 0)

  return (
    <>
      <label className="field"><span>{t('Izina ry’umukiriya')}</span><input name="customer" required pattern=".*\S.*" /></label>
      <label className="field"><span>{t('Telefone')}</span><input name="phone" type="tel" required /></label>
      <label className="field"><span>{t('Aho abarizwa')}</span><input name="address" required /></label>
      {rows.map((row, index) => (
        <div className="p-line" key={row.id}>
          <select name="item" aria-label={t('Izina')} value={row.id} onChange={(e) => update(index, { id: e.target.value })}>
            {available.filter((i) => i.id === row.id || !rows.some((r) => r.id === i.id)).map((i) => <option key={i.id} value={i.id}>{nameOf(i)} — {money(i.price)}</option>)}
          </select>
          <input name="qty" aria-label={t('Umubare')} type="number" min="1" max={itemOf(row.id)?.stock === null ? undefined : left(itemOf(row.id))} value={row.qty} onChange={(e) => update(index, { qty: e.target.value })} required />
        </div>
      ))}
      {unused.length > 0 && (
        <button type="button" className="btn" onClick={() => setRows([...rows, { id: unused[0].id, qty: 1 }])}><Icon name="plus" /> {t('Ikindi gicuruzwa')}</button>
      )}
      {riders.length > 0 && (
        <label className="field">
          <span>{t('Umumotari')}</span>
          <select name="rider">
            <option value="">—</option>
            {riders.map((r) => <option key={r.id} value={r.name}>{r.name}</option>)}
          </select>
        </label>
      )}
      <p className="p-total"><span>{t('Yose hamwe')}</span><strong>{money(total)}</strong></p>
    </>
  )
}

export default DeliveryFields

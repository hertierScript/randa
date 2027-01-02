import { useState } from 'react'
import Icon from '../components/Icon'
import { useLanguage } from '../i18n/context'
import { money } from './books'
import { amountText } from './units'
import ExpiryTag from './ExpiryTag'

function Stock({ books, goods, expiry, onAdd, onEdit, onRemove }) {
  const { t } = useLanguage()
  const [query, setQuery] = useState('')
  const nameOf = (i) => (i.sample ? t(i.name) : i.name)
  const items = books.items.filter((i) => nameOf(i).toLowerCase().includes(query.trim().toLowerCase()))

  return (
    <section className="p-card">
      <div className="p-head">
        <input className="p-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('Shakisha')} aria-label={t('Shakisha')} />
        <button type="button" className="btn btn-primary" onClick={onAdd}><Icon name="plus" /> {t(goods ? 'Igicuruzwa gishya' : 'Serivisi nshya')}</button>
      </div>
      {items.length ? (
        <table className="p-table">
          <thead>
            <tr><th>{t('Izina')}</th><th>{t('Ikiguzi')}</th><th>{t('Igiciro')}</th><th>{t('Ibisigaye')}</th>{expiry && <th>{t('Irangira')}</th>}<th /></tr>
          </thead>
          <tbody>
            {items.slice(0, 100).map((i) => (
              <tr key={i.id}>
                <td className="p-name">{nameOf(i)}{i.packs?.length > 0 && <small>{i.packs.map((p) => `${amountText(p.size, i.unit)}: ${money(p.price)}`).join(' · ')}</small>}</td>
                <td data-label={t('Ikiguzi')}>{money(i.cost)}</td>
                <td className="p-amount">{money(i.price)}{i.unit && i.unit !== 'pc' && ` / ${i.unit}`}</td>
                <td>{i.stock === null ? '—' : <span className={`p-tag ${i.stock <= 5 ? 'warn' : 'good'}`}>{amountText(i.stock, i.unit)}</span>}</td>
                {expiry && <td data-label={t('Irangira')}>{i.expires ? <><ExpiryTag date={i.expires} /><small className="p-date">{i.expires}</small></> : '—'}</td>}
                <td className="p-row-actions">
                  <button type="button" className="p-icon" onClick={() => onEdit(i)} aria-label={`${t('Hindura')} ${nameOf(i)}`}><Icon name="edit" /></button>
                  <button type="button" className="p-icon" onClick={() => onRemove(i)} aria-label={`${t('Siba')} ${nameOf(i)}`}><Icon name="trash" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="p-empty">{t('Nta kintu kirimo.')}</p>
      )}
      {items.length > 100 && <p className="muted">{t('Herekanwa 100 bya mbere. Shakisha kugira ngo ubone ibindi.')}</p>}
    </section>
  )
}

export default Stock

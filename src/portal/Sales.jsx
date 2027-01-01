import Icon from '../components/Icon'
import { useLanguage } from '../i18n/context'
import { money, totals } from './books'
import { soldText } from './units'

function Sales({ books, days, onSale, onRemove }) {
  const { t, lang } = useLanguage()
  const sum = totals(books, days)
  const rows = [...sum.sales].reverse().sort((a, b) => b.date.localeCompare(a.date))
  const date = (value) => new Date(`${value}T12:00`).toLocaleDateString(lang === 'rw' ? 'en-GB' : lang, { day: '2-digit', month: '2-digit' })

  return (
    <section className="p-card">
      <div className="p-head">
        <h2>{money(sum.revenue)} <small>{sum.sales.length} {t('igurisha')}</small></h2>
        <button type="button" className="btn btn-primary" onClick={onSale}><Icon name="plus" /> {t('Igurisha rishya')}</button>
      </div>
      {rows.length ? (
        <table className="p-table">
          <thead>
            <tr><th>{t('Itariki')}</th><th>{t('Izina')}</th><th>{t('Umubare')}</th><th>{t('Kwishyura')}</th><th>{t('Amafaranga')}</th><th /></tr>
          </thead>
          <tbody>
            {rows.slice(0, 50).map((s) => (
              <tr key={s.id}>
                <td>{date(s.date)}</td>
                <td className="p-name">{s.sample ? t(s.name) : s.name}{(s.customer || s.cashier) && <small>{[s.customer, s.cashier].filter(Boolean).join(' · ')}</small>}{s.address && <small><Icon name="bike" /> {[s.address, s.vehicle && t(s.vehicle), s.plate || s.rider].filter(Boolean).join(' · ')}</small>}</td>
                <td data-label={t('Umubare')}>{soldText(s)}</td>
                <td><span className={s.method === 'Ideni' ? 'p-tag warn' : 'p-tag'}>{t(s.method)}</span></td>
                <td className="p-amount">{money(s.qty * s.price)}</td>
                <td><button type="button" className="p-icon" onClick={() => onRemove(s)} aria-label={`${t('Siba')} ${s.name}`}><Icon name="trash" /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="p-empty">{t('Nta kintu kirimo.')}</p>
      )}
      {rows.length > 50 && <p className="muted small">{t('Herekanwa 50 bya nyuma.')}</p>}
    </section>
  )
}

export default Sales

import Icon from '../components/Icon'
import { useLanguage } from '../i18n/context'
import { money, totals } from './books'
import { payText } from './pay'

function Staff({ books, days, onAdd, onEdit, onRemove }) {
  const { t } = useLanguage()
  const { sales } = totals(books, days)
  const staff = books.staff ?? []
  return (
    <section className="p-card">
      <div className="p-head">
        <h2>{staff.length} <small>{t('abakozi')}</small></h2>
        <button type="button" className="btn btn-primary" onClick={onAdd}><Icon name="plus" /> {t('Umukozi mushya')}</button>
      </div>
      {staff.length ? (
        <table className="p-table">
          <thead>
            <tr><th>{t('Izina')}</th><th>{t('Telefone')}</th><th>{t('Umushahara')}</th><th>{t('Igurisha')}</th><th /></tr>
          </thead>
          <tbody>
            {staff.map((person) => {
              const own = sales.filter((s) => s.cashier === person.name)
              return (
                <tr key={person.id}>
                  <td className="p-name">{person.name}{person.role && <small>{person.role}</small>}</td>
                  <td data-label={t('Telefone')}>{person.phone || '—'}</td>
                  <td className="p-amount">{payText(person, t)}</td>
                  <td data-label={t('Igurisha')}>{money(own.reduce((a, s) => a + s.qty * s.price, 0))} ({own.length})</td>
                  <td className="p-row-actions">
                    <button type="button" className="p-icon" onClick={() => onEdit(person)} aria-label={`${t('Hindura')} ${person.name}`}><Icon name="edit" /></button>
                    <button type="button" className="p-icon" onClick={() => onRemove(person)} aria-label={`${t('Siba')} ${person.name}`}><Icon name="trash" /></button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      ) : (
        <p className="p-empty">{t('Nta kintu kirimo.')}</p>
      )}
    </section>
  )
}

export default Staff

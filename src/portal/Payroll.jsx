import { useState } from 'react'
import Icon from '../components/Icon'
import { useLanguage } from '../i18n/context'
import { money } from './books'
import { netPay, payText, recentMonths } from './pay'

function Payroll({ books, onPay, onUndo, onStaff }) {
  const { t, lang } = useLanguage()
  const months = recentMonths()
  const [month, setMonth] = useState(months[0])
  const staff = books.staff ?? []
  const payments = (books.payroll ?? []).filter((p) => p.month === month)
  const total = payments.reduce((a, p) => a + p.net, 0)
  const monthName = (value) => new Date(`${value}-01T12:00`).toLocaleDateString(lang === 'rw' ? 'en-GB' : lang, { month: 'long', year: 'numeric' })
  const paid = (person) => payments.filter((p) => p.staffId === person.id)
  // Monthly salaries still to pay; daily workers depend on the days they work.
  const waiting = staff.filter((s) => s.payType !== 'day' && !paid(s).length).reduce((a, s) => a + netPay({ salary: s.salary }), 0)

  return (
    <>
      <div className="p-tools">
        <select className="p-search p-month" aria-label={t('Ukwezi')} value={month} onChange={(e) => setMonth(e.target.value)}>
          {months.map((m) => <option key={m} value={m}>{monthName(m)}</option>)}
        </select>
      </div>
      <div className="p-stats">
        <section className="p-card p-stat good"><p>{t('Yishyuwe')}</p><strong>{money(total)}</strong></section>
        <section className={waiting ? 'p-card p-stat warn' : 'p-card p-stat'}><p>{t('Asigaye (abahembwa ku kwezi)')}</p><strong>{money(waiting)}</strong></section>
      </div>

      <section className="p-card">
        <h2>{t('Abakozi')}</h2>
        <ul className="p-list">
          {staff.map((person) => {
            const own = paid(person)
            const done = own.length > 0 && person.payType !== 'day'
            return (
              <li key={person.id}>
                <span>{person.name}<small>{payText(person, t)}</small></span>
                {own.length > 0 && <b className="p-tag good">{money(own.reduce((a, p) => a + p.net, 0))}</b>}
                {!done && <button type="button" className="btn btn-primary" onClick={() => onPay(person, month)}>{t('Ishyura')}</button>}
              </li>
            )
          })}
        </ul>
        {!staff.length && <p className="p-empty">{t('Banza wongere abakozi.')} <button type="button" className="p-link" onClick={onStaff}>{t('Abakozi')}</button></p>}
      </section>

      <section className="p-card">
        <h2>{t('Ubwishyu bwakozwe')}</h2>
        <ul className="p-list">
          {payments.map((p) => (
            <li key={p.id}>
              <span>
                {p.name}
                <small>{[p.date, t(p.method), p.days && `${p.days} ${t('iminsi')}`, p.bonus > 0 && `+ ${money(p.bonus)}`, p.deduction > 0 && `− ${money(p.deduction)}`].filter(Boolean).join(' · ')}</small>
              </span>
              <b>{money(p.net)}</b>
              <button type="button" className="p-icon" onClick={() => onUndo(p)} aria-label={`${t('Siba')} ${p.name}`}><Icon name="trash" /></button>
            </li>
          ))}
        </ul>
        {!payments.length && <p className="p-empty">{t('Nta kintu kirimo.')}</p>}
      </section>
    </>
  )
}

export default Payroll

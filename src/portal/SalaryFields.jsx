import { useState } from 'react'
import { useLanguage } from '../i18n/context'
import { money } from './books'
import { netPay, payMethods } from './pay'

// Pay one worker: days (for daily pay), extras and what to hold back.
function SalaryFields({ person }) {
  const { t } = useLanguage()
  const daily = person.payType === 'day'
  const [values, setValues] = useState({ salary: person.salary ?? '', days: 1, bonus: '', deduction: '' })
  const net = netPay({ ...values, days: daily ? values.days : 1 })
  const input = (name, label, props) => (
    <label className="field">
      <span>{t(label)}</span>
      <input name={name} type="number" min="0" step="1" inputMode="numeric" value={values[name]} onChange={(e) => setValues({ ...values, [name]: e.target.value })} {...props} />
    </label>
  )
  return (
    <>
      <p><strong>{person.name}</strong></p>
      {input('salary', daily ? 'Amafaranga ku munsi' : 'Umushahara w’ukwezi', { min: 1, required: true })}
      {daily && input('days', 'Iminsi yakoze', { min: 1, max: 31, required: true })}
      {input('bonus', 'Inyongera (si ngombwa)')}
      {input('deduction', 'Ayo akurwaho: avanse n’ibindi (si ngombwa)', { max: Math.max(0, net + Number(values.deduction || 0) - 1) })}
      <fieldset className="p-methods">
        <legend>{t('Kwishyura')}</legend>
        {payMethods.map((m) => (
          <label key={m}><input type="radio" name="method" value={m} defaultChecked={(person.payBy ?? 'MoMo') === m} /><span>{t(m)}</span></label>
        ))}
      </fieldset>
      <p className="p-total"><span>{t('Ahabwa')}</span><strong>{money(net)}</strong></p>
    </>
  )
}

export default SalaryFields

import { useState } from 'react'
import { useLanguage } from '../i18n/context'

// How a sale was paid, who sold it and, for credit, who owes.
function PayFields({ has, staff, customer }) {
  const { t } = useLanguage()
  const [method, setMethod] = useState('MoMo')
  const methods = ['MoMo', 'Cash', 'Card', ...(has('credit') ? ['Ideni'] : [])]
  return (
    <>
      <fieldset className="p-methods">
        <legend>{t('Kwishyura')}</legend>
        {methods.map((m) => (
          <label key={m}><input type="radio" name="method" value={m} checked={method === m} onChange={() => setMethod(m)} /><span>{t(m)}</span></label>
        ))}
      </fieldset>
      {method === 'Ideni' && (
        <label className="field"><span>{t('Izina ry’umukiriya')}</span><input name="customer" required pattern=".*\S.*" defaultValue={customer} /></label>
      )}
      {has('staff') && staff.length > 0 && (
        <label className="field">
          <span>{t('Ugurishije')}</span>
          <select name="cashier">{staff.map((p) => <option key={p.id} value={p.name}>{p.name}</option>)}</select>
        </label>
      )}
    </>
  )
}

export default PayFields

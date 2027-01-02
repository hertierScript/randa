import { useState } from 'react'
import { useLanguage } from '../i18n/context'
import PhoneField from './PhoneField'

// How a sale was paid, who sold it and, for credit, the customer's phone.
// askPhone is false when the form above already asks for it.
function PayFields({ has, staff, askPhone = true }) {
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
      {method === 'Ideni' && askPhone && <PhoneField />}
      {has('staff') && staff.length > 0 && (
        <label className="field">
          <span>{t('Ugurishije')}</span>
          <select name="cashier" required defaultValue=""><option value="" disabled>{t('Hitamo umukozi')}</option>{staff.map((p) => <option key={p.id} value={p.name}>{p.name}</option>)}</select>
        </label>
      )}
    </>
  )
}

export default PayFields

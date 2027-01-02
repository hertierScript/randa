import { useState } from 'react'
import { useLanguage } from '../i18n/context'
import Combo from './Combo'
import PhoneField from './PhoneField'

// How a sale was paid, who sold it and, for credit, the customer's phone.
// askPhone is false when the form above already asks for it.
function PayFields({ has, staff, askPhone = true }) {
  const { t } = useLanguage()
  const [method, setMethod] = useState('MoMo')
  const [cashier, setCashier] = useState(null)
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
        <Combo
          label={t('Ugurishije')}
          name="cashier"
          options={staff.map((p) => ({ value: p.name, text: p.name, note: p.role, badge: p.name.slice(0, 1).toUpperCase() }))}
          value={cashier}
          onPick={setCashier}
          placeholder={t('Hitamo umukozi')}
          missing={t('Hitamo umukozi')}
          typing={staff.length > 6}
        />
      )}
    </>
  )
}

export default PayFields

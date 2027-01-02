import { useState } from 'react'
import { useLanguage } from '../i18n/context'
import { payMethods } from './pay'

function StaffFields({ person }) {
  const { t } = useLanguage()
  const [payType, setPayType] = useState(person?.payType ?? 'month')
  const choice = (name, value, label, checked, onChange) => (
    <label key={value}><input type="radio" name={name} value={value} {...(onChange ? { checked, onChange } : { defaultChecked: checked })} /><span>{t(label)}</span></label>
  )
  return (
    <>
      <label className="field"><span>{t('Amazina')}</span><input name="name" required pattern=".*\S.*" autoComplete="off" defaultValue={person?.name} /></label>
      <label className="field"><span>{t('Telefone')}</span><input name="phone" type="tel" inputMode="tel" placeholder="07XX XXX XXX" pattern="\+?[0-9 ]{10,16}" required autoComplete="off" defaultValue={person?.phone} /></label>
      <label className="field"><span>{t('Akazi akora')}</span><input name="role" autoComplete="off" placeholder={t('Urugero: Umukasha')} defaultValue={person?.role} /></label>
      <fieldset className="p-methods">
        <legend>{t('Ahembwa')}</legend>
        {[['month', 'Ku kwezi'], ['day', 'Ku munsi']].map(([value, label]) => choice('payType', value, label, payType === value, () => setPayType(value)))}
      </fieldset>
      <label className="field"><span>{t(payType === 'day' ? 'Amafaranga ku munsi' : 'Umushahara w’ukwezi')}</span><input name="salary" type="number" min="1" step="1" inputMode="numeric" required defaultValue={person?.salary} /></label>
      <fieldset className="p-methods">
        <legend>{t('Yishyurwa na')}</legend>
        {payMethods.map((m) => choice('payBy', m, m, (person?.payBy ?? 'MoMo') === m))}
      </fieldset>
    </>
  )
}

export default StaffFields

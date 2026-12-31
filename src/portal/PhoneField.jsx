import { useLanguage } from '../i18n/context'

function PhoneField() {
  const { t } = useLanguage()
  return (
    <label className="field">
      <span>{t('Telefone y’umukiriya')}</span>
      <input name="customer" type="tel" inputMode="tel" autoComplete="off" placeholder="07XX XXX XXX" pattern="\+?[0-9 ]{10,16}" required />
    </label>
  )
}

export default PhoneField

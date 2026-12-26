import { useLanguage } from '../i18n/context'
function Field({ label, multiline, ...props }) {
  const { t } = useLanguage()
  const Control = multiline ? 'textarea' : 'input'
  return (
    <label className="field">
      <span>
        {t(label)}
        {props.required && ' *'}
      </span>
      <Control rows={multiline ? 4 : undefined} {...props} placeholder={t(props.placeholder)} />
    </label>
  )
}

export default Field

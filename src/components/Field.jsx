function Field({ label, multiline, ...props }) {
  const Control = multiline ? 'textarea' : 'input'
  return (
    <label className="field">
      <span>
        {label}
        {props.required && ' *'}
      </span>
      <Control rows={multiline ? 4 : undefined} {...props} />
    </label>
  )
}

export default Field

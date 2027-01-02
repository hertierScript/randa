import { useEffect, useId, useRef, useState } from 'react'
import Icon from '../components/Icon'
import { useLanguage } from '../i18n/context'

// Long lists are narrowed by typing rather than scrolled through.
const shown = 50

// Ignores capitals and accents: "the" finds "Thé".
const plain = (text) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()

// A searchable dropdown. Nothing is chosen until the user picks, and the
// form cannot be sent without a choice. The chosen value is submitted as `name`.
// options: [{ value, text, note, end, disabled, badge }]
function Combo({ label, name, options, value, onPick, placeholder, missing, typing = true }) {
  const { t } = useLanguage()
  const uid = useId()
  const input = useRef(null)
  const panel = useRef(null)
  const list = useRef(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const selected = options.find((o) => o.value === value)

  // Names that start with the words come first; unavailable ones come last.
  const q = plain(query)
  const matches = options
    .map((option) => {
      const text = plain(option.text)
      return { option, rank: text.startsWith(q) ? 0 : 1, found: q.split(/\s+/).every((word) => text.includes(word)) }
    })
    .filter((m) => m.found)
    .sort((a, b) => !!a.option.disabled - !!b.option.disabled || a.rank - b.rank || a.option.text.localeCompare(b.option.text))
    .map((m) => m.option)
  const rows = matches.slice(0, shown)

  useEffect(() => {
    input.current.setCustomValidity(selected ? '' : missing)
  }, [selected, missing])
  // A list opened low in the dialog is scrolled into sight.
  useEffect(() => {
    if (open) panel.current.scrollIntoView({ block: 'nearest' })
  }, [open])
  useEffect(() => {
    if (open) list.current.children[active]?.scrollIntoView({ block: 'nearest' })
  }, [open, active])

  const show = () => {
    setOpen(true)
    setActive(0)
  }
  const close = () => {
    setOpen(false)
    if (selected) setQuery('')
  }
  const pick = (option) => {
    if (!option || option.disabled) return
    onPick(option.value)
    setQuery('')
    setOpen(false)
  }
  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (!open) return show()
      const step = event.key === 'ArrowDown' ? 1 : -1
      setActive((n) => Math.max(0, Math.min(rows.length - 1, n + step)))
    } else if (event.key === 'Enter' && open) {
      event.preventDefault()
      pick(rows[active])
    } else if (event.key === 'Escape' && open) {
      event.preventDefault() // closes the list, not the whole dialog
      close()
    }
  }

  return (
    <div className="field p-picker">
      <label htmlFor={uid}>{label}</label>
      <div className="p-combo">
        <input
          id={uid}
          ref={input}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={`${uid}-list`}
          aria-activedescendant={open && rows[active] ? `${uid}-${active}` : undefined}
          autoComplete="off"
          // Short lists are tapped, so the phone keyboard stays away.
          inputMode={typing ? undefined : 'none'}
          placeholder={placeholder}
          value={selected && !query ? selected.text : query}
          onChange={(e) => {
            // Typing starts a new search, so the old choice no longer counts.
            onPick(null)
            setQuery(e.target.value)
            show()
          }}
          onFocus={(e) => { e.target.select(); show() }}
          onClick={show}
          onBlur={close}
          onKeyDown={onKeyDown}
        />
        <Icon name="chevron" />
      </div>
      <input type="hidden" name={name} value={selected?.value ?? ''} />
      {open && (
        // Keeps the cursor in the search box while an option is clicked.
        <div className="p-options" ref={panel} onMouseDown={(e) => e.preventDefault()}>
          <ul id={`${uid}-list`} role="listbox" ref={list}>
            {rows.map((option, n) => (
              <li
                key={option.value}
                id={`${uid}-${n}`}
                role="option"
                aria-selected={option.value === value}
                aria-disabled={!!option.disabled}
                className={n === active ? 'active' : undefined}
                onClick={() => pick(option)}
                onMouseMove={() => setActive(n)}
              >
                {option.badge && <i aria-hidden="true">{option.badge}</i>}
                <span>
                  {option.text}
                  {option.note && <small>{option.note}</small>}
                </span>
                {option.end && <b>{option.end}</b>}
              </li>
            ))}
          </ul>
          {!rows.length && <p>{t('Nta cyo tubonye.')}</p>}
          {matches.length > shown && <p>{t('Andika izina kugira ngo ubone ibindi.')} (+{matches.length - shown})</p>}
        </div>
      )}
    </div>
  )
}

export default Combo

import { useEffect, useId, useRef, useState } from 'react'
import Icon from '../components/Icon'
import { useLanguage } from '../i18n/context'
import { money } from './books'
import { amountText } from './units'

// Long lists are narrowed by typing rather than scrolled through.
const shown = 50

// Ignores capitals and accents: "the" finds "Thé".
const plain = (text) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()

// A searchable product list. Nothing is chosen until the user picks.
// The chosen id is submitted as "item".
function ProductPicker({ items, left, nameOf, goods, value, onPick }) {
  const { t } = useLanguage()
  const uid = useId()
  const input = useRef(null)
  const list = useRef(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const selected = items.find((i) => i.id === value)

  // Names that start with the words come first; sold-out goods come last.
  const q = plain(query)
  const matches = items
    .map((item) => {
      const name = plain(nameOf(item))
      return { item, free: left(item), rank: name.startsWith(q) ? 0 : 1, found: q.split(/\s+/).every((word) => name.includes(word)) }
    })
    .filter((m) => m.found)
    .sort((a, b) => (a.free <= 0) - (b.free <= 0) || a.rank - b.rank || nameOf(a.item).localeCompare(nameOf(b.item)))
  const rows = matches.slice(0, shown)

  const missing = t(goods ? 'Hitamo igicuruzwa.' : 'Hitamo serivisi.')
  useEffect(() => {
    input.current.setCustomValidity(selected ? '' : missing)
  }, [selected, missing])
  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: 'nearest' })
  }, [open, active])

  const show = () => {
    setOpen(true)
    setActive(0)
  }
  const close = () => {
    setOpen(false)
    if (selected) setQuery('')
  }
  const pick = (row) => {
    if (!row || row.free <= 0) return
    onPick(row.item.id)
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
      <label htmlFor={uid}>{t(goods ? 'Igicuruzwa' : 'Serivisi')}</label>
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
          placeholder={t(goods ? 'Shakisha igicuruzwa…' : 'Shakisha serivisi…')}
          value={selected && !query ? nameOf(selected) : query}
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
      <input type="hidden" name="item" value={selected?.id ?? ''} />
      {open && (
        // Keeps the cursor in the search box while an option is clicked.
        <div className="p-options" onMouseDown={(e) => e.preventDefault()}>
          <ul id={`${uid}-list`} role="listbox" ref={list}>
            {rows.map(({ item, free }, n) => (
              <li
                key={item.id}
                id={`${uid}-${n}`}
                role="option"
                aria-selected={item.id === value}
                aria-disabled={free <= 0}
                className={n === active ? 'active' : undefined}
                onClick={() => pick(rows[n])}
                onMouseMove={() => setActive(n)}
              >
                <span>
                  {nameOf(item)}
                  {item.stock !== null && <small>{free > 0 ? `${t('Hasigaye:')} ${amountText(free, item.unit)}` : t('Byarashize')}</small>}
                </span>
                <b>{money(item.price)}{item.unit && item.unit !== 'pc' && ` / ${item.unit}`}</b>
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

export default ProductPicker

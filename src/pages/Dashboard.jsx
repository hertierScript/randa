import { useEffect, useState } from 'react'
import Brand from '../components/Brand'
import Icon from '../components/Icon'
import LanguageSwitch from '../components/LanguageSwitch'
import ThemeToggle from '../components/ThemeToggle'
import { useLanguage } from '../i18n/context'
import { ahead, day, freeStock, money, newId, sampleBooks } from '../portal/books'
import { businessTypes, toolsOf } from '../portal/businessTypes'
import PhoneField from '../portal/PhoneField'
import ItemFields from '../portal/ItemFields'
import ImportFields from '../portal/ImportFields'
import { mergeItems } from '../portal/importFile'
import { amountText, round } from '../portal/units'
import PayFields from '../portal/PayFields'
import Staff from '../portal/Staff'
import StaffFields from '../portal/StaffFields'
import Payroll from '../portal/Payroll'
import SalaryFields from '../portal/SalaryFields'
import { netPay } from '../portal/pay'
import { useToday } from '../portal/useToday'
import Tables from '../portal/Tables'
import Modal from '../portal/Modal'
import ProductPicker from '../portal/ProductPicker'
import Overview from '../portal/Overview'
import Sales from '../portal/Sales'
import Stock from '../portal/Stock'
import { load, save } from '../portal/store'
import '../portal/portal.css'

const periods = [[1, 'Uyu munsi'], [7, 'Iminsi 7'], [30, 'Iminsi 30']]

// Bicycles have no plate, so their riders are identified by name.
const vehicles = ['Igare', 'Moto', 'Imodoka', 'Ikamyo']

function SaleFields({ items, left, nameOf, goods, has, staff, plates }) {
  const { t } = useLanguage()
  const [id, setId] = useState(null)
  const [qty, setQty] = useState('')
  const [size, setSize] = useState(0) // 0 = loose, otherwise the size of the chosen pack
  const [delivery, setDelivery] = useState(false)
  const [vehicle, setVehicle] = useState('Moto')
  const plated = vehicle !== 'Igare'
  if (!items.some((i) => left(i) > 0)) return <p>{t('Banza wongere ibicuruzwa mu bubiko.')}</p>
  const item = items.find((i) => i.id === id)
  const unit = item?.unit ?? 'pc'
  const packs = item?.packs ?? []
  const pack = packs.find((p) => p.size === size)
  const free = item ? left(item) : 0
  const loose = unit !== 'pc' && !pack
  const max = !item || item.stock === null ? undefined : pack ? Math.floor(round(free / pack.size)) : free
  const total = item ? (pack ? pack.price : item.price) * (Number(qty) || 0) : 0
  // One piece is the usual sale; a weight or volume has to be said.
  const pick = (next) => {
    const chosen = items.find((i) => i.id === next)
    setId(next)
    setSize(0)
    setQty(chosen && (chosen.unit ?? 'pc') === 'pc' ? 1 : '')
  }
  return (
    <>
      <ProductPicker items={items} left={left} nameOf={nameOf} goods={goods} value={id} onPick={pick} />
      {packs.length > 0 && (
        <fieldset className="p-methods">
          <legend>{t('Uko agishaka')}</legend>
          <label><input type="radio" name="pack" value="0" checked={!pack} onChange={() => { setSize(0); setQty(1) }} /><span>{t('Gipimwa')}</span></label>
          {packs.map((p) => (
            <label key={p.size}>
              <input type="radio" name="pack" value={p.size} checked={size === p.size} disabled={p.size > free} onChange={() => { setSize(p.size); setQty(1) }} />
              <span>{amountText(p.size, unit)}<small>{money(p.price)}</small></span>
            </label>
          ))}
        </fieldset>
      )}
      {loose && (
        <div className="p-quick">
          {[0.25, 0.5, 1, 1.5, 2, 5].map((n) => (
            <button type="button" className="btn" key={n} aria-pressed={Number(qty) === n} disabled={n > free} onClick={() => setQty(n)}>{amountText(n, unit)}</button>
          ))}
        </div>
      )}
      <label className="field">
        <span>{t('Umubare')}{loose && ` (${unit})`}</span>
        <input name="qty" type="number" inputMode="decimal" min={loose ? '0.001' : '1'} step={loose ? '0.001' : '1'} max={max} value={qty} placeholder={t(loose ? 'Urugero: 1.5' : 'Urugero: 2')} onChange={(e) => setQty(e.target.value)} required />
      </label>
      {has('delivery') && (
        <fieldset className="p-methods">
          <legend>{t('Aho ayifatira')}</legend>
          {[[false, 'Ku iduka'], [true, 'Kuyimugezaho']].map(([value, label]) => (
            <label key={label}><input type="radio" name="where" checked={delivery === value} onChange={() => setDelivery(value)} /><span>{t(label)}</span></label>
          ))}
        </fieldset>
      )}
      {delivery && (
        <>
          <Input label="Aho bijya" name="address" pattern=".*\S.*" placeholder={t('Urugero: Kacyiru, KG 7 Ave')} />
          <fieldset className="p-methods">
            <legend>{t('Ijyanwa na')}</legend>
            {vehicles.map((v) => (
              <label key={v}><input type="radio" name="vehicle" value={v} checked={vehicle === v} onChange={() => setVehicle(v)} /><span>{t(v)}</span></label>
            ))}
          </fieldset>
          {plated ? (
            <>
              <Input key="plate" label="Plaki" name="plate" pattern=".*\S.*" placeholder={vehicle === 'Moto' ? 'RA 123 B' : 'RAB 123 C'} autoCapitalize="characters" list="plates" />
              <datalist id="plates">{plates.map((p) => <option key={p} value={p} />)}</datalist>
            </>
          ) : (
            <Input key="rider" label="Izina ry’uyijyana" name="rider" pattern=".*\S.*" placeholder={t('Urugero: Eric')} />
          )}
          <PhoneField />
        </>
      )}
      <PayFields has={has} staff={staff} askPhone={!delivery} />
      <p className="p-total"><span>{t('Yose hamwe')}</span><strong>{total ? money(total) : '—'}</strong></p>
    </>
  )
}

function Input({ label, ...props }) {
  const { t } = useLanguage()
  return (
    <label className="field">
      <span>{t(label)}</span>
      <input required {...props} />
    </label>
  )
}

const amount = { type: 'number', min: '0', step: '1', inputMode: 'numeric' }

function Dashboard() {
  const { t } = useLanguage()
  const [profile] = useState(load)
  useToday() // expiry countdowns and "today" figures move on at midnight
  const type = businessTypes[profile.type] ? profile.type : 'shop'
  const goods = !businessTypes[type].services
  const features = toolsOf(type)
  const has = (key) => features.includes(key)
  const [books, setBooks] = useState(() =>
    profile.books && !(profile.books.sample && profile.books.type !== [type, ...features, 'v4'].join())
      ? profile.books
      : sampleBooks(type, !goods, features),
  )
  const [view, setView] = useState('overview')
  const [days, setDays] = useState(7)
  const [modal, setModal] = useState(null)
  const [toast, setToast] = useState('')
  const [source, setSource] = useState('one') // new product: typed in, or from a file
  const [imported, setImported] = useState(null)

  useEffect(() => {
    save({ ...load(), books })
  }, [books])
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 3000)
    return () => clearTimeout(timer)
  }, [toast])

  const nameOf = (i) => (i.sample ? t(i.name) : i.name)
  const change = (patch, message) => {
    setBooks((now) => ({ ...now, ...patch(now) }))
    setToast(message)
  }

  const addSale = ({ item: id, qty, pack, method, customer = '', cashier, address, vehicle, plate = '', rider = '' }) =>
    change((now) => {
      const item = now.items.find((i) => i.id === id)
      const chosen = (item.packs ?? []).find((p) => p.size === Number(pack))
      const sale = { id: newId(), date: day(), itemId: id, name: nameOf(item), unit: item.unit, pack: chosen?.size, qty: round(Number(qty) * (chosen?.size ?? 1)), price: chosen ? chosen.price / chosen.size : item.price, cost: item.cost, method, customer: customer.trim(), cashier }
      if (address) Object.assign(sale, { address: address.trim(), vehicle, plate: plate.trim().toUpperCase(), rider: rider.trim() })
      return {
        sales: [...now.sales, sale],
        items: now.items.map((i) => (i.id === id && i.stock !== null ? { ...i, stock: round(i.stock - sale.qty) } : i)),
      }
    }, 'Igurisha ryanditswe')

  // Removing a sale puts the pieces back in stock.
  const removeSale = (sale) => {
    if (!window.confirm(t('Urashaka gusiba?'))) return
    change((now) => ({
      sales: now.sales.filter((s) => s.id !== sale.id),
      items: now.items.map((i) => (i.id === sale.itemId && i.stock !== null ? { ...i, stock: round(i.stock + sale.qty) } : i)),
    }), 'Byasibwe')
  }

  const remove = (key, row) => {
    if (window.confirm(t('Urashaka gusiba?'))) change((now) => ({ [key]: now[key].filter((r) => r.id !== row.id) }), 'Byasibwe')
  }

  const saveStaff = (values) => {
    const old = modal.person
    const person = { id: old?.id ?? newId(), name: values.name.trim(), phone: values.phone.trim(), role: values.role.trim(), payType: values.payType, salary: Number(values.salary), payBy: values.payBy }
    // Sales are matched to workers by name, so two workers cannot share one.
    if ((books.staff ?? []).some((s) => s.id !== person.id && s.name.toLowerCase() === person.name.toLowerCase())) {
      window.alert(t('Hari undi mukozi ufite aya mazina.'))
      return
    }
    change((now) => ({
      staff: old ? now.staff.map((s) => (s.id === old.id ? person : s)) : [...(now.staff ?? []), person],
      sales: old ? now.sales.map((s) => (s.cashier === old.name ? { ...s, cashier: person.name } : s)) : now.sales,
    }), 'Byabitswe')
  }

  // A salary is also an expense, so it counts in profit and loss.
  const paySalary = (values) => {
    const { person, month } = modal
    const days = person.payType === 'day' ? Number(values.days) : undefined
    const payment = { id: newId(), staffId: person.id, name: person.name, month, date: day(), method: values.method, days, bonus: Number(values.bonus || 0), deduction: Number(values.deduction || 0), net: netPay({ ...values, days: days ?? 1 }) }
    change((now) => ({
      payroll: [...(now.payroll ?? []), payment],
      expenses: [...now.expenses, { id: newId(), date: day(), name: `${t('Umushahara')} · ${person.name}`, amount: payment.net, payId: payment.id }],
    }), 'Byabitswe')
  }

  // Removing either the payment or its expense removes both.
  const removePayment = (payId) => {
    if (!window.confirm(t('Urashaka gusiba?'))) return
    change((now) => ({
      payroll: (now.payroll ?? []).filter((p) => p.id !== payId),
      expenses: now.expenses.filter((e) => e.payId !== payId),
    }), 'Byasibwe')
  }

  const saveItem = (values, form) => {
    const item = {
      id: modal.item?.id ?? newId(),
      name: values.name.trim(),
      cost: Number(values.cost),
      price: Number(values.price),
      stock: values.stock === undefined || values.stock === '' ? null : Number(values.stock),
      expires: values.expires ?? '',
      unit: values.unit ?? 'pc',
    }
    // One pack per size; the form only has pack fields for kg and litres.
    const prices = form.getAll('packPrice')
    item.packs = [...new Map(form.getAll('packSize').map((size, i) => [Number(size), { size: Number(size), price: Number(prices[i]) }])).values()]
    change((now) => ({
      items: modal.item ? now.items.map((i) => (i.id === item.id ? item : i)) : [...now.items, item],
    }), 'Byabitswe')
  }

  // A business's own list replaces the example data rather than mixing with it.
  const ownWork = (now) => ({
    staff: (now.staff ?? []).filter((s) => !s.sample),
    payroll: now.payroll ?? [],
    expenses: now.expenses.filter((e) => e.payId),
  })
  const importItems = () => {
    change((now) => {
      const base = now.sample ? { sample: false, type: now.type, items: [], sales: [], orders: {}, ...ownWork(now) } : now
      const rows = goods ? imported.rows : imported.rows.map((r) => ({ name: r.name, price: r.price, ...(r.cost !== undefined && { cost: r.cost }) }))
      return { ...base, items: mergeItems(base.items, rows, nameOf, newId) }
    }, 'Byabitswe')
    setView('stock')
  }
  const newItem = () => {
    setSource('one')
    setImported(null)
    setModal({ kind: 'item' })
  }

  const addExpense = ({ name, amount: value }) =>
    change((now) => ({ expenses: [...now.expenses, { id: newId(), date: day(), name: name.trim(), amount: Number(value) }] }), 'Byabitswe')

  const paid = (sale, method) =>
    change((now) => ({ sales: now.sales.map((s) => (s.id === sale.id ? { ...s, method } : s)) }), 'Byabitswe')

  const order = (table, itemId) =>
    setBooks((now) => {
      const lines = now.orders?.[table] ?? []
      const next = lines.some((l) => l.itemId === itemId)
        ? lines.map((l) => (l.itemId === itemId ? { ...l, qty: l.qty + 1 } : l))
        : [...lines, { itemId, qty: 1 }]
      return { ...now, orders: { ...now.orders, [table]: next } }
    })
  const dropLine = (table, itemId) =>
    setBooks((now) => ({ ...now, orders: { ...now.orders, [table]: now.orders[table].filter((l) => l.itemId !== itemId) } }))

  // Paying a table turns its order into sales and takes the pieces out of stock.
  const payTable = ({ method, customer = '', cashier }) =>
    change((now) => {
      const lines = now.orders[modal.table].filter((l) => now.items.some((i) => i.id === l.itemId))
      const sales = lines.map((l) => {
        const item = now.items.find((i) => i.id === l.itemId)
        return { id: newId(), date: day(), itemId: item.id, name: nameOf(item), unit: item.unit, qty: l.qty, price: item.price, cost: item.cost, method, customer: customer.trim(), cashier }
      })
      return {
        sales: [...now.sales, ...sales],
        items: now.items.map((i) => {
          const line = lines.find((l) => l.itemId === i.id)
          return line && i.stock !== null ? { ...i, stock: Math.max(0, round(i.stock - line.qty)) } : i
        }),
        orders: { ...now.orders, [modal.table]: [] },
      }
    }, 'Igurisha ryanditswe')

  const startFresh = () => {
    if (window.confirm(t("Urashaka gusiba ingero zose ugatangira ibyawe?"))) {
      setBooks((now) => ({ sample: false, type: now.type, items: [], sales: [], ...ownWork(now) }))
      setView('stock')
    }
  }

  const tabs = [
    ['overview', 'home', 'Incamake'],
    ...(has('tables') ? [['tables', 'table', 'Ameza']] : []),
    ['sales', 'cart', 'Igurisha'],
    ['stock', 'box', goods ? 'Ububiko' : 'Serivisi'],
    ...(has('staff') ? [['staff', 'user', 'Abakozi'], ['payroll', 'wallet', 'Imishahara']] : []),
  ]
  const title = tabs.find(([key]) => key === view)[2]
  const business = profile.business || 'Randa'

  return (
    <div className="portal">
      <aside className="p-side">
        <Brand />
        <div className="p-business">
          <span>{business.slice(0, 1).toUpperCase()}</span>
          <div><strong>{business}</strong><small>{t(businessTypes[type].name)}</small></div>
        </div>
        <nav>
          {tabs.map(([key, icon, label]) => (
            <button type="button" key={key} aria-current={view === key ? 'page' : undefined} onClick={() => setView(key)}>
              <Icon name={icon} /> {t(label)}
            </button>
          ))}
        </nav>
        <div className="p-foot">
          <a href="#/setup"><Icon name="edit" /> {t('Uzuza amakuru y’ubucuruzi')}</a>
          <a href="#top"><Icon name="left" /> {t('Sohoka')}</a>
        </div>
      </aside>

      <div className="p-body">
        <header className="p-top">
          <h1>{t(title)}</h1>
          <LanguageSwitch />
          <ThemeToggle />
          {view === 'overview' && (
            <button type="button" className="btn btn-primary p-new" onClick={() => setModal({ kind: 'sale' })}><Icon name="plus" /> {t('Igurisha rishya')}</button>
          )}
        </header>

        <main className="p-main">
          <div className="p-tools">
            {!['stock', 'tables', 'payroll'].includes(view) && (
              <div className="p-periods" role="group" aria-label={t('Igihe')}>
                {periods.map(([n, label]) => <button type="button" key={n} aria-pressed={days === n} onClick={() => setDays(n)}>{t(label)}</button>)}
              </div>
            )}
            {books.sample && (
              <p className="p-sample">{t("Imibare y’urugero, si iy’ukuri.")} <button type="button" onClick={startFresh}>{t('Tangira ibyawe')}</button></p>
            )}
          </div>

          {view === 'overview' && <Overview books={books} days={days} goods={goods} has={has} onPaid={paid} onStock={() => setView('stock')} onExpense={() => setModal({ kind: 'expense' })} onRemoveExpense={(e) => (e.payId ? removePayment(e.payId) : remove('expenses', e))} />}
          {view === 'sales' && <Sales books={books} days={days} onSale={() => setModal({ kind: 'sale' })} onRemove={removeSale} />}
          {view === 'stock' && <Stock books={books} goods={goods} expiry={has('expiry')} onAdd={newItem} onEdit={(item) => setModal({ kind: 'item', item })} onRemove={(item) => remove('items', item)} />}
          {view === 'tables' && <Tables books={books} nameOf={nameOf} onAdd={order} onDrop={dropLine} onCount={(n) => setBooks((now) => ({ ...now, tableCount: n }))} onPay={(table) => setModal({ kind: 'pay', table })} />}
          {view === 'staff' && <Staff books={books} days={days} onAdd={() => setModal({ kind: 'staff' })} onEdit={(person) => setModal({ kind: 'staff', person })} onRemove={(p) => remove('staff', p)} />}
          {view === 'payroll' && <Payroll books={books} onPay={(person, month) => setModal({ kind: 'salary', person, month })} onUndo={(p) => removePayment(p.id)} onStaff={() => setView('staff')} />}
        </main>
      </div>

      {modal?.kind === 'sale' && (
        <Modal title="Igurisha rishya" submit={books.items.some((i) => freeStock(books, i) > 0) ? 'Bika' : null} onSubmit={addSale} onClose={() => setModal(null)}>
          <SaleFields items={books.items} left={(i) => freeStock(books, i)} nameOf={nameOf} goods={goods} has={has} staff={books.staff ?? []} plates={[...new Set(books.sales.map((x) => x.plate).filter(Boolean))]} />
        </Modal>
      )}
      {modal?.kind === 'pay' && (
        <Modal title="Ishyura" submit="Bika" onSubmit={payTable} onClose={() => setModal(null)}>
          <PayFields has={has} staff={books.staff ?? []} />
        </Modal>
      )}
      {modal?.kind === 'item' && (
        <Modal
          title={modal.item ? 'Hindura' : goods ? 'Igicuruzwa gishya' : 'Serivisi nshya'}
          submit={source === 'one' ? 'Bika' : imported?.rows?.length ? 'Injiza' : null}
          onSubmit={source === 'one' ? saveItem : importItems}
          onClose={() => setModal(null)}
        >
          {!modal.item && (
            <div className="p-switch" role="group">
              {[['one', 'Andika kimwe'], ['file', 'Shyiramo dosiye']].map(([key, label]) => (
                <button type="button" key={key} aria-pressed={source === key} onClick={() => setSource(key)}>{t(label)}</button>
              ))}
            </div>
          )}
          {source === 'file' ? (
            <ImportFields result={imported} onResult={setImported} sample={books.sample} goods={goods} names={new Set(books.items.map((i) => nameOf(i).toLowerCase()))} />
          ) : (
            <>
              <Input label="Izina" name="name" pattern=".*\S.*" defaultValue={modal.item ? nameOf(modal.item) : ''} />
              <ItemFields item={modal.item} goods={goods} />
              {has('expiry') && <Input label="Itariki izarangiriraho" name="expires" type="date" required={false} min={modal.item ? undefined : ahead(0)} defaultValue={modal.item?.expires ?? ''} />}
            </>
          )}
        </Modal>
      )}
      {modal?.kind === 'staff' && (
        <Modal title={modal.person ? 'Hindura' : 'Umukozi mushya'} submit="Bika" onSubmit={saveStaff} onClose={() => setModal(null)}>
          <StaffFields person={modal.person} />
        </Modal>
      )}
      {modal?.kind === 'salary' && (
        <Modal title="Ishyura umushahara" submit="Ishyura" onSubmit={paySalary} onClose={() => setModal(null)}>
          <SalaryFields person={modal.person} />
        </Modal>
      )}
      {modal?.kind === 'expense' && (
        <Modal title="Andika ayasohotse" submit="Bika" onSubmit={addExpense} onClose={() => setModal(null)}>
          <Input label="Icyo yakoreshejwe" name="name" pattern=".*\S.*" />
          <Input label="Amafaranga" name="amount" {...amount} min="1" />
        </Modal>
      )}

      <p className={toast ? 'p-toast show' : 'p-toast'} role="status">{toast && <><Icon name="check" /> {t(toast)}</>}</p>
    </div>
  )
}

export default Dashboard

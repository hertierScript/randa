import { useEffect, useState } from 'react'
import Brand from '../components/Brand'
import Icon from '../components/Icon'
import LanguageSwitch from '../components/LanguageSwitch'
import ThemeToggle from '../components/ThemeToggle'
import { useLanguage } from '../i18n/context'
import { ahead, day, freeStock, money, newId, sampleBooks } from '../portal/books'
import { businessTypes, toolsOf } from '../portal/businessTypes'
import Delivery from '../portal/Delivery'
import DeliveryFields from '../portal/DeliveryFields'
import PayFields from '../portal/PayFields'
import Staff from '../portal/Staff'
import Tables from '../portal/Tables'
import Modal from '../portal/Modal'
import Overview from '../portal/Overview'
import Sales from '../portal/Sales'
import Stock from '../portal/Stock'
import { load, save } from '../portal/store'
import '../portal/portal.css'

const periods = [[1, 'Uyu munsi'], [7, 'Iminsi 7'], [30, 'Iminsi 30']]

function SaleFields({ items, left, nameOf, has, staff }) {
  const { t } = useLanguage()
  const available = items.filter((i) => left(i) > 0)
  const [id, setId] = useState(available[0]?.id)
  const [qty, setQty] = useState(1)
  const item = available.find((i) => i.id === id)
  if (!item) return <p>{t('Banza wongere ibicuruzwa mu bubiko.')}</p>
  return (
    <>
      <label className="field">
        <span>{t('Izina')}</span>
        <select name="item" value={id} onChange={(e) => setId(e.target.value)}>
          {available.map((i) => <option key={i.id} value={i.id}>{nameOf(i)} — {money(i.price)}</option>)}
        </select>
      </label>
      <label className="field">
        <span>{t('Umubare')}</span>
        <input name="qty" type="number" min="1" step="1" max={item.stock === null ? undefined : left(item)} value={qty} onChange={(e) => setQty(e.target.value)} required />
      </label>
      <PayFields has={has} staff={staff} />
      <p className="p-total"><span>{t('Yose hamwe')}</span><strong>{money(item.price * (Number(qty) || 0))}</strong></p>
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
  const type = businessTypes[profile.type] ? profile.type : 'shop'
  const goods = !businessTypes[type].services
  const features = toolsOf(type)
  const has = (key) => features.includes(key)
  const [books, setBooks] = useState(() =>
    profile.books && !(profile.books.sample && profile.books.type !== [type, ...features].join())
      ? profile.books
      : sampleBooks(type, !goods, features),
  )
  const [view, setView] = useState('overview')
  const [days, setDays] = useState(7)
  const [modal, setModal] = useState(null)
  const [toast, setToast] = useState('')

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

  const addSale = ({ item: id, qty, method, customer = '', cashier }) =>
    change((now) => {
      const item = now.items.find((i) => i.id === id)
      const sale = { id: newId(), date: day(), itemId: id, name: nameOf(item), qty: Number(qty), price: item.price, cost: item.cost, method, customer: customer.trim(), cashier }
      return {
        sales: [...now.sales, sale],
        items: now.items.map((i) => (i.id === id && i.stock !== null ? { ...i, stock: i.stock - sale.qty } : i)),
      }
    }, 'Igurisha ryanditswe')

  // Removing a sale puts the pieces back in stock.
  const removeSale = (sale) => {
    if (!window.confirm(t('Urashaka gusiba?'))) return
    change((now) => ({
      sales: now.sales.filter((s) => s.id !== sale.id),
      items: now.items.map((i) => (i.id === sale.itemId && i.stock !== null ? { ...i, stock: i.stock + sale.qty } : i)),
    }), 'Byasibwe')
  }

  const remove = (key, row) => {
    if (window.confirm(t('Urashaka gusiba?'))) change((now) => ({ [key]: now[key].filter((r) => r.id !== row.id) }), 'Byasibwe')
  }

  const saveItem = (values) => {
    const item = {
      id: modal.item?.id ?? newId(),
      name: values.name.trim(),
      cost: Number(values.cost),
      price: Number(values.price),
      stock: values.stock === undefined || values.stock === '' ? null : Number(values.stock),
      expires: values.expires ?? '',
    }
    change((now) => ({
      items: modal.item ? now.items.map((i) => (i.id === item.id ? item : i)) : [...now.items, item],
    }), 'Byabitswe')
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

  // Paying a table or a delivery turns its lines into sales and takes the pieces out of stock.
  const payOrder = ({ method, customer = '', cashier }) =>
    change((now) => {
      const { table, delivery } = modal
      const source = delivery ? now.deliveries.find((d) => d.id === delivery.id).lines : now.orders[table]
      const lines = source.filter((l) => now.items.some((i) => i.id === l.itemId))
      const sales = lines.map((l) => {
        const item = now.items.find((i) => i.id === l.itemId)
        return { id: newId(), date: day(), itemId: item.id, name: nameOf(item), qty: l.qty, price: item.price, cost: item.cost, method, customer: customer.trim(), cashier }
      })
      return {
        sales: [...now.sales, ...sales],
        items: now.items.map((i) => {
          const line = lines.find((l) => l.itemId === i.id)
          return line && i.stock !== null ? { ...i, stock: Math.max(0, i.stock - line.qty) } : i
        }),
        ...(delivery
          ? { deliveries: now.deliveries.filter((d) => d.id !== delivery.id) }
          : { orders: { ...now.orders, [table]: [] } }),
      }
    }, 'Igurisha ryanditswe')

  // The form repeats the "item" and "qty" fields, one pair per line.
  const addDelivery = (values, form) => {
    const qty = form.getAll('qty')
    const lines = form.getAll('item').map((itemId, i) => ({ itemId, qty: Number(qty[i]) }))
    const { customer, phone, address, rider = '' } = values
    change((now) => ({
      deliveries: [...(now.deliveries ?? []), { id: newId(), customer: customer.trim(), phone, address, rider, status: 'new', lines }],
    }), 'Byabitswe')
  }
  const updateDelivery = (order, patch) =>
    setBooks((now) => ({ ...now, deliveries: now.deliveries.map((d) => (d.id === order.id ? { ...d, ...patch } : d)) }))

  const startFresh = () => {
    if (window.confirm(t("Urashaka gusiba ingero zose ugatangira ibyawe?"))) {
      setBooks({ sample: false, type: [type, ...features].join(), items: [], sales: [], expenses: [], staff: [] })
      setView('stock')
    }
  }

  const tabs = [
    ['overview', 'home', 'Incamake'],
    ...(has('tables') ? [['tables', 'table', 'Ameza']] : []),
    ...(has('delivery') ? [['delivery', 'bike', 'Kugemura']] : []),
    ['sales', 'cart', 'Igurisha'],
    ['stock', 'box', goods ? 'Ububiko' : 'Serivisi'],
    ...(has('staff') ? [['staff', 'user', 'Abakozi']] : []),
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
            {!['stock', 'tables', 'delivery'].includes(view) && (
              <div className="p-periods" role="group" aria-label={t('Igihe')}>
                {periods.map(([n, label]) => <button type="button" key={n} aria-pressed={days === n} onClick={() => setDays(n)}>{t(label)}</button>)}
              </div>
            )}
            {books.sample && (
              <p className="p-sample">{t("Imibare y’urugero, si iy’ukuri.")} <button type="button" onClick={startFresh}>{t('Tangira ibyawe')}</button></p>
            )}
          </div>

          {view === 'overview' && <Overview books={books} days={days} goods={goods} has={has} onPaid={paid} onStock={() => setView('stock')} onExpense={() => setModal({ kind: 'expense' })} onRemoveExpense={(e) => remove('expenses', e)} />}
          {view === 'sales' && <Sales books={books} days={days} onSale={() => setModal({ kind: 'sale' })} onRemove={removeSale} />}
          {view === 'stock' && <Stock books={books} goods={goods} expiry={has('expiry')} onAdd={() => setModal({ kind: 'item' })} onEdit={(item) => setModal({ kind: 'item', item })} onRemove={(item) => remove('items', item)} />}
          {view === 'tables' && <Tables books={books} nameOf={nameOf} onAdd={order} onDrop={dropLine} onCount={(n) => setBooks((now) => ({ ...now, tableCount: n }))} onPay={(table) => setModal({ kind: 'pay', table })} />}
          {view === 'delivery' && (
            <Delivery
              books={books}
              nameOf={nameOf}
              onNew={() => setModal({ kind: 'delivery' })}
              onSend={updateDelivery}
              onDone={(delivery) => setModal({ kind: 'pay', delivery })}
              onCancel={(order) => remove('deliveries', order)}
              onAddRider={(name) => change((now) => ({ riders: [...(now.riders ?? []), { id: newId(), name }] }), 'Byabitswe')}
              onRemoveRider={(rider) => remove('riders', rider)}
            />
          )}
          {view === 'staff' && <Staff books={books} days={days} onAdd={(name) => change((now) => ({ staff: [...(now.staff ?? []), { id: newId(), name }] }), 'Byabitswe')} onRemove={(p) => remove('staff', p)} />}
        </main>
      </div>

      {modal?.kind === 'sale' && (
        <Modal title="Igurisha rishya" submit={books.items.some((i) => freeStock(books, i) > 0) ? 'Bika' : null} onSubmit={addSale} onClose={() => setModal(null)}>
          <SaleFields items={books.items} left={(i) => freeStock(books, i)} nameOf={nameOf} has={has} staff={books.staff ?? []} />
        </Modal>
      )}
      {modal?.kind === 'delivery' && (
        <Modal title="Komande nshya" submit={books.items.some((i) => freeStock(books, i) > 0) ? 'Bika' : null} onSubmit={addDelivery} onClose={() => setModal(null)}>
          <DeliveryFields items={books.items} riders={books.riders ?? []} nameOf={nameOf} left={(i) => freeStock(books, i)} />
        </Modal>
      )}
      {modal?.kind === 'pay' && (
        <Modal title="Ishyura" submit="Bika" onSubmit={payOrder} onClose={() => setModal(null)}>
          <PayFields has={has} staff={books.staff ?? []} customer={modal.delivery?.customer} />
        </Modal>
      )}
      {modal?.kind === 'item' && (
        <Modal title={modal.item ? 'Hindura' : goods ? 'Igicuruzwa gishya' : 'Serivisi nshya'} submit="Bika" onSubmit={saveItem} onClose={() => setModal(null)}>
          <Input label="Izina" name="name" pattern=".*\S.*" defaultValue={modal.item ? nameOf(modal.item) : ''} />
          <Input label="Ikiguzi" name="cost" {...amount} defaultValue={modal.item?.cost ?? (goods ? '' : 0)} />
          <Input label="Igiciro" name="price" {...amount} defaultValue={modal.item?.price ?? ''} />
          {goods && <Input label="Ibisigaye" name="stock" {...amount} required={false} defaultValue={modal.item?.stock ?? ''} />}
          {has('expiry') && <Input label="Itariki izarangiriraho" name="expires" type="date" required={false} min={modal.item ? undefined : ahead(0)} defaultValue={modal.item?.expires ?? ''} />}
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

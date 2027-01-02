import { round } from './units'

// The business records: items, sales and expenses. Saved with the profile in this browser.
export const day = (back = 0) => {
  const date = new Date()
  date.setDate(date.getDate() - back)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

export const money = (n) => `${n < 0 ? '−' : ''}RWF ${Math.abs(Math.round(n)).toLocaleString('en-US')}`

// Pieces promised to open tables but not yet paid for.
export const reserved = (books, itemId) =>
  Object.values(books.orders ?? {})
    .flat()
    .filter((l) => l.itemId === itemId)
    .reduce((a, l) => round(a + l.qty), 0)

export const freeStock = (books, item) => (item.stock === null ? Infinity : round(item.stock - reserved(books, item.id)))

export const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`

// [name, buying cost, selling price, stock, unit, packs as [size, price]]. Names are translation keys.
const catalog = {
  shop: [['Umuceri 5kg', 6500, 7800, 24], ['Amavuta 1L', 2600, 3200, 3], ['Isukari', 1500, 1900, 40, 'kg', [[1, 2000]]], ['Amata', 700, 1000, 60, 'L', [[5, 4500]]], ['Isabune', 500, 700, 4]],
  restaurant: [['Brochette', 700, 1500, 60], ['Ifiriti', 500, 1500, 45], ['Buffet', 1800, 3500, 30], ['Fanta', 400, 800, 4]],
  gym: [['Umunsi umwe', 0, 3000, null], ['Ukwezi kumwe', 0, 30000, null]],
  driver: [['Urugendo mu mujyi', 0, 1500, null], ['Urugendo rwa kure', 0, 8000, null]],
  pharmacy: [['Paracetamol', 300, 500, 80], ['Amoxicillin', 1500, 2500, 25], ['Vitamini C', 900, 1500, 4], ['Udupfukamunwa', 100, 200, 100]],
  wholesaler: [['Umuceri 25kg', 27000, 30000, 60], ['Isukari 50kg', 62000, 68000, 20], ['Amavuta 20L', 46000, 50000, 3]],
  bar: [['Ikawa', 500, 1500, null], ['Fanta', 400, 800, 48], ['Amazi', 200, 500, 4]],
  salon: [['Kogosha', 0, 3000, null], ['Gusuka imisatsi', 2000, 10000, null]],
  garage: [['Guhindura amavuta', 8000, 15000, null], ['Gusana feri', 5000, 20000, null]],
  other: [['Igicuruzwa A', 2000, 3000, 20], ['Igicuruzwa B', 3000, 4500, 4]],
}
catalog.supermarket = catalog.shop

const spending = {
  driver: [['Lisansi', 3500, 2], ['Gusana', 15000, 14]],
  gym: [['Ubukode', 150000, 30], ['Umuriro', 20000, 14]],
  default: [['Ubukode', 40000, 30], ['Umuriro', 8000, 14], ['Ubwikorezi', 4000, 6]],
}

// Days from today, for expiry dates.
export const ahead = (n) => day(-n)

// Example records so the portal can be explored before adding your own.
export function sampleBooks(type, services, features) {
  const has = (key) => features.includes(key)
  const rows = catalog[type] || (services ? catalog.salon : catalog.other)
  const items = rows.map(([name, cost, price, stock, unit = 'pc', packs = []], i) => ({ id: `item${i}`, name, cost, price, stock, unit, packs: packs.map(([size, value]) => ({ size, price: value })), expires: has('expiry') ? ahead([200, 18, 90, 6, 120][i % 5]) : '', sample: true }))
  const staff = has('staff')
    ? [
        { id: 'p1', name: 'Aline', phone: '0780 000 010', role: '', payType: 'month', salary: 80000, payBy: 'MoMo', sample: true },
        { id: 'p2', name: 'Eric', phone: '0780 000 011', role: '', payType: 'day', salary: 3000, payBy: 'Cash', sample: true },
      ]
    : []
  const sales = []
  for (let back = 29; back >= 0; back--) {
    const count = 9 + ((back * 7) % 6)
    for (let n = 0; n < count; n++) {
      const item = items[(back + n * 3) % items.length]
      const pack = (back + n) % 4 === 0 ? item.packs[0] : undefined
      const measured = item.unit !== 'pc'
      const qty = pack ? pack.size : measured ? [0.5, 1, 1.5][(back + n) % 3] : item.price >= 8000 ? 1 : 2 + ((back + n) % 3)
      const owes = has('credit') && n === 0 && back % 9 === 2
      sales.push({ id: `s${back}-${n}`, date: day(back), itemId: item.id, name: item.name, unit: item.unit, pack: pack?.size, qty, price: pack ? pack.price / pack.size : item.price, cost: item.cost, method: owes ? 'Ideni' : ['Cash', 'MoMo', 'MoMo', 'Card'][(back + n) % 4], customer: owes ? `0788 000 00${(back - 2) / 9}` : '', cashier: staff[n % 2]?.name, sample: true })
    }
  }
  const expenses = (spending[type] || spending.default).flatMap(([name, amount, every], i) =>
    Array.from({ length: Math.ceil(30 / every) }, (_, n) => ({ id: `e${i}-${n}`, date: day((n * every + i * 3 + 9) % 30), name, amount, sample: true })),
  )
  // A couple of recent sales that were delivered.
  if (has('delivery')) {
    sales.slice(-2).forEach((sale, i) => Object.assign(sale, { customer: `0780 000 00${i}`, address: ['Kimironko', 'Remera'][i], vehicle: 'Moto', plate: ['RA 001 A', 'RB 002 B'][i] }))
  }
  return { sample: true, type: [type, ...features, 'v4'].join(), items, sales, expenses, staff }
}

export function totals(books, days) {
  const from = day(days - 1)
  const sales = books.sales.filter((s) => s.date >= from)
  const expenses = books.expenses.filter((e) => e.date >= from)
  const revenue = sales.reduce((sum, s) => sum + s.qty * s.price, 0)
  const goods = sales.reduce((sum, s) => sum + s.qty * s.cost, 0)
  const spent = expenses.reduce((sum, e) => sum + e.amount, 0)
  return { sales, expenses, revenue, goods, spent, profit: revenue - goods - spent }
}

// The business records: items, sales and expenses. Saved with the profile in this browser.
export const day = (back = 0) => {
  const date = new Date()
  date.setDate(date.getDate() - back)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

export const money = (n) => `${n < 0 ? '−' : ''}RWF ${Math.abs(Math.round(n)).toLocaleString('en-US')}`

export const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`

// Gym members and trips are not counted in stock (stock: null).
export const sellsServices = (type) => type === 'gym' || type === 'driver'

// [name, buying cost, selling price, stock]. Names are translation keys.
const catalog = {
  shop: [['Umuceri 5kg', 6500, 7800, 24], ['Amavuta 1L', 2600, 3200, 18], ['Isukari 1kg', 1500, 1900, 4], ['Amata', 700, 1000, 3], ['Isabune', 500, 700, 40]],
  restaurant: [['Brochette', 700, 1500, 60], ['Ifiriti', 500, 1500, 45], ['Buffet', 1800, 3500, 30], ['Fanta', 400, 800, 4]],
  gym: [['Umunsi umwe', 0, 3000, null], ['Ukwezi kumwe', 0, 30000, null]],
  driver: [['Urugendo mu mujyi', 0, 1500, null], ['Urugendo rwa kure', 0, 8000, null]],
  other: [['Serivisi', 2000, 10000, null], ['Igicuruzwa', 3000, 4500, 12]],
}
catalog.supermarket = catalog.shop

const spending = {
  driver: [['Lisansi', 3500, 2], ['Gusana', 15000, 14]],
  gym: [['Ubukode', 150000, 30], ['Umuriro', 20000, 14]],
  default: [['Ubukode', 40000, 30], ['Umuriro', 8000, 14], ['Ubwikorezi', 4000, 6]],
}

// Example records so the portal can be explored before adding your own.
export function sampleBooks(type) {
  const rows = catalog[type] || catalog.other
  const items = rows.map(([name, cost, price, stock], i) => ({ id: `item${i}`, name, cost, price, stock, sample: true }))
  const sales = []
  for (let back = 29; back >= 0; back--) {
    const count = 9 + ((back * 7) % 6)
    for (let n = 0; n < count; n++) {
      const item = items[(back + n * 3) % items.length]
      const qty = item.price >= 8000 ? 1 : 2 + ((back + n) % 3)
      sales.push({ id: `s${back}-${n}`, date: day(back), itemId: item.id, name: item.name, qty, price: item.price, cost: item.cost, method: ['Cash', 'MoMo', 'MoMo', 'Card'][(back + n) % 4], sample: true })
    }
  }
  const expenses = (spending[type] || spending.default).flatMap(([name, amount, every], i) =>
    Array.from({ length: Math.ceil(30 / every) }, (_, n) => ({ id: `e${i}-${n}`, date: day((n * every + i * 3 + 9) % 30), name, amount, sample: true })),
  )
  return { sample: true, type, items, sales, expenses }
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

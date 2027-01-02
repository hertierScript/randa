// Reads a stock list from an Excel (.xlsx) or CSV file.
const headers = {
  name: ['name', 'product', 'productname', 'item', 'izina', 'igicuruzwa', 'nom', 'produit', 'designation'],
  unit: ['unit', 'igipimo', 'unite'],
  cost: ['cost', 'costprice', 'buyingprice', 'ikiguzi', 'cout', 'prixdachat'],
  price: ['price', 'sellingprice', 'saleprice', 'igiciro', 'prix', 'prixdevente'],
  stock: ['stock', 'quantity', 'qty', 'instock', 'ibisigaye', 'umubare', 'enstock', 'quantite'],
  expires: ['expiry', 'expirydate', 'expires', 'irangira', 'itarikiizarangiriraho', 'expiration', 'dateexpiration'],
  packSize: ['packsize', 'ingano', 'taille'],
  packPrice: ['packprice', 'igicirocyipaki', 'prixdupaquet'],
}
const units = { '': 'pc', pc: 'pc', pcs: 'pc', piece: 'pc', pieces: 'pc', unit: 'pc', kg: 'kg', kgs: 'kg', kilo: 'kg', kilos: 'kg', ibiro: 'kg', l: 'L', lt: 'L', ltr: 'L', litre: 'L', litres: 'L', liter: 'L', liters: 'L', litiro: 'L' }

export const MAX_ROWS = 5000
export const templateColumns = ['name', 'unit', 'cost', 'price', 'stock', 'expiry', 'pack size', 'pack price']

const plain = (value) => String(value ?? '').normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g, '')

export function parseCsv(text) {
  const clean = text.replace(/^\uFEFF/, '')
  const first = clean.split(/\r?\n/, 1)[0]
  const separator = [';', '\t', ','].find((s) => first.includes(s)) ?? ','
  const rows = []
  let row = []
  let cell = ''
  let quoted = false
  for (let i = 0; i < clean.length; i++) {
    const c = clean[i]
    if (quoted) {
      if (c === '"' && clean[i + 1] === '"') { cell += '"'; i++ }
      else if (c === '"') quoted = false
      else cell += c
    } else if (c === '"' && cell === '') quoted = true
    else if (c === separator) { row.push(cell); cell = '' }
    else if (c === '\n') { rows.push([...row, cell]); row = []; cell = '' }
    else if (c !== '\r') cell += c
  }
  if (cell !== '' || row.length) rows.push([...row, cell])
  return rows
}

// null = empty, NaN = not a number. "RWF 1,500" is 1500; "1,5" is 1.5.
function number(value, whole) {
  if (typeof value === 'number') return value >= 0 ? value : NaN
  const text = String(value ?? '').replace(/rwf|frw|\s/gi, '')
  if (!text) return null
  const grouped = /^[1-9]\d{0,2}([.,]\d{3})+$/.test(text)
  if (grouped && whole) return Number(text.replace(/[.,]/g, ''))
  return /^\d+([.,]\d+)?$/.test(text) ? Number(text.replace(',', '.')) : NaN
}

function date(value) {
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  const text = String(value ?? '').trim()
  if (!text) return null
  const iso = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(text)
  const local = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/.exec(text)
  const [y, m, d] = iso ? iso.slice(1) : local ? [local[3], local[2], local[1]] : []
  const real = y && new Date(Date.UTC(y, m - 1, d)).toISOString().slice(0, 10)
  const wanted = y && `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
  return real && real === wanted ? real : NaN
}

// Turns rows (first one = headings) into items. Rows that cannot be read are listed, not guessed.
export function readRows(table) {
  const [head = [], ...body] = table
  const column = {}
  head.forEach((title, i) => {
    const key = Object.keys(headers).find((k) => headers[k].includes(plain(title)))
    if (key && column[key] === undefined) column[key] = i
  })
  if (column.name === undefined || column.price === undefined) return { error: 'columns' }
  const filled = body.map((cells, i) => ({ cells, line: i + 2 })).filter(({ cells }) => cells.some((c) => String(c ?? '').trim()))
  if (filled.length > MAX_ROWS) return { error: 'size' }

  const rows = new Map()
  const skipped = []
  for (const { cells, line } of filled) {
    const get = (key) => cells[column[key]]
    const name = String(get('name') ?? '').trim()
    const unit = units[plain(get('unit'))]
    const price = number(get('price'), true)
    const cost = number(get('cost'), true)
    const stock = number(get('stock'), unit === 'pc')
    const expires = date(get('expires'))
    const size = number(get('packSize'), false)
    const packPrice = number(get('packPrice'), true)
    const bad = !name ? 'name' : !unit ? 'unit' : price === null || Number.isNaN(price) ? 'price'
      : Number.isNaN(cost) ? 'cost' : Number.isNaN(stock) ? 'stock' : Number.isNaN(expires) ? 'expires'
      : Number.isNaN(size) || Number.isNaN(packPrice) ? 'packSize' : null
    if (bad) { skipped.push({ line, column: bad }); continue }

    // Only keep what the file says, so an update leaves the other fields alone.
    const item = { name, price }
    if (String(get('unit') ?? '').trim()) item.unit = unit
    if (cost !== null) item.cost = cost
    if (stock !== null) item.stock = stock
    if (expires) item.expires = expires
    // The same product on several lines can list several packs.
    const before = rows.get(name.toLowerCase())
    const packs = [...(before?.packs ?? [])]
    if (size && packPrice !== null) packs.push({ size, price: packPrice })
    rows.set(name.toLowerCase(), { ...before, ...item, ...(packs.length && { packs }) })
  }
  return { rows: [...rows.values()], skipped }
}

export async function readFile(file) {
  if (/\.(csv|txt)$/i.test(file.name)) return readRows(parseCsv(await file.text()))
  // Loaded only when someone picks an Excel file.
  const { readSheet } = await import('read-excel-file/browser')
  return readRows(await readSheet(file))
}

// Adds new products and updates the ones whose name is already there.
export function mergeItems(items, rows, nameOf, newId) {
  const result = [...items]
  for (const row of rows) {
    const at = result.findIndex((i) => nameOf(i).toLowerCase() === row.name.toLowerCase())
    if (at >= 0) {
      const old = result[at]
      result[at] = { ...old, ...row, sample: false }
    } else {
      result.push({ id: newId(), unit: 'pc', cost: 0, stock: null, expires: '', packs: [], ...row })
    }
  }
  return result
}

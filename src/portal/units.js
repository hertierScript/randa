// Goods are counted by the piece, or measured in kg or litres.
// Quantities and stock are always kept in the base unit (pc, kg or L).
export const round = (n) => Math.round(n * 1000) / 1000

export const amountText = (qty, unit = 'pc') => {
  if (unit === 'pc') return `${qty}`
  if (qty > 0 && qty < 1) return `${round(qty * 1000)} ${unit === 'kg' ? 'g' : 'ml'}`
  return `${qty} ${unit}`
}

// A sale of ready-made packs reads like "2 × 5 L".
export const soldText = (sale) =>
  sale.pack ? `${round(sale.qty / sale.pack)} × ${amountText(sale.pack, sale.unit)}` : amountText(sale.qty, sale.unit)

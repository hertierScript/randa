import { money } from './books'

export const payMethods = ['MoMo', 'Cash', 'Banki']

export const payText = (person, t) =>
  person.salary ? `${money(person.salary)} / ${t(person.payType === 'day' ? 'umunsi' : 'ukwezi')}` : '—'

// "2027-01", this month first.
export const recentMonths = (count = 12) =>
  Array.from({ length: count }, (_, back) => {
    const date = new Date()
    date.setDate(1)
    date.setMonth(date.getMonth() - back)
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
  })

export const netPay = ({ salary, days = 1, bonus = 0, deduction = 0 }) =>
  Math.round(Number(salary || 0) * Number(days || 0) + Number(bonus || 0) - Number(deduction || 0))

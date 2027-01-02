import { useLanguage } from '../i18n/context'
import { money } from './books'
import Combo from './Combo'
import { amountText } from './units'

// The product list of the sale form. The chosen id is submitted as "item".
function ProductPicker({ items, left, nameOf, goods, value, onPick }) {
  const { t } = useLanguage()
  const options = items.map((item) => {
    const free = left(item)
    return {
      value: item.id,
      text: nameOf(item),
      note: item.stock === null ? undefined : free > 0 ? `${t('Hasigaye:')} ${amountText(free, item.unit)}` : t('Byarashize'),
      end: `${money(item.price)}${item.unit && item.unit !== 'pc' ? ` / ${item.unit}` : ''}`,
      disabled: free <= 0,
    }
  })
  return (
    <Combo
      label={t(goods ? 'Igicuruzwa' : 'Serivisi')}
      name="item"
      options={options}
      value={value}
      onPick={onPick}
      placeholder={t(goods ? 'Shakisha igicuruzwa…' : 'Shakisha serivisi…')}
      missing={t(goods ? 'Hitamo igicuruzwa.' : 'Hitamo serivisi.')}
    />
  )
}

export default ProductPicker

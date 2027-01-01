import { useState } from 'react'
import Icon from '../components/Icon'
import { useLanguage } from '../i18n/context'

const units = [['pc', 'Kimwe kimwe'], ['kg', 'Ibiro (kg)'], ['L', 'Litiro (L)']]
const priceLabel = { pc: 'Igiciro', kg: 'Igiciro cya 1 kg', L: 'Igiciro cya 1 L' }
const costLabel = { pc: 'Ikiguzi', kg: 'Ikiguzi cya 1 kg', L: 'Ikiguzi cya 1 L' }

function NumberField({ label, ...props }) {
  const { t } = useLanguage()
  return (
    <label className="field">
      <span>{t(label)}</span>
      <input type="number" min="0" inputMode="decimal" required {...props} />
    </label>
  )
}

// How a product is sold: its unit, prices, stock and any ready-made packs.
function ItemFields({ item, goods }) {
  const { t } = useLanguage()
  const [unit, setUnit] = useState(item?.unit ?? 'pc')
  const [packs, setPacks] = useState(() => (item?.packs ?? []).map((p, key) => ({ ...p, key })))
  const measured = unit !== 'pc'
  const addPack = () => setPacks([...packs, { key: Date.now(), size: '', price: '' }])

  return (
    <>
      {goods && (
        <fieldset className="p-methods">
          <legend>{t('Kigurishwa gute?')}</legend>
          {units.map(([value, label]) => (
            <label key={value}><input type="radio" name="unit" value={value} checked={unit === value} onChange={() => setUnit(value)} /><span>{t(label)}</span></label>
          ))}
        </fieldset>
      )}
      <NumberField label={costLabel[unit]} name="cost" step="1" defaultValue={item?.cost ?? (goods ? '' : 0)} />
      <NumberField label={priceLabel[unit]} name="price" step="1" defaultValue={item?.price ?? ''} />
      {goods && <NumberField label="Ibisigaye" name="stock" step={measured ? '0.001' : '1'} required={false} defaultValue={item?.stock ?? ''} />}
      {measured && (
        <div className="p-packs">
          <p>{t('Ibipfunyitse (si ngombwa)')}<small>{t(unit === 'L' ? 'Urugero: 5 = litiro 5, 0.5 = 500 ml' : 'Urugero: 1 = 1 kg, 0.5 = 500 g')}</small></p>
          {packs.map((pack) => (
            <div className="p-pack" key={pack.key}>
              <input name="packSize" type="number" min="0.001" step="0.001" inputMode="decimal" required defaultValue={pack.size} placeholder={unit} aria-label={`${t('Ingano')} (${unit})`} />
              <input name="packPrice" type="number" min="0" step="1" inputMode="numeric" required defaultValue={pack.price} placeholder="RWF" aria-label={t('Igiciro')} />
              <button type="button" className="p-icon" onClick={() => setPacks(packs.filter((p) => p.key !== pack.key))} aria-label={t('Siba')}><Icon name="trash" /></button>
            </div>
          ))}
          <button type="button" className="btn" onClick={addPack}><Icon name="plus" /> {t('Ongeraho ipaki')}</button>
        </div>
      )}
    </>
  )
}

export default ItemFields

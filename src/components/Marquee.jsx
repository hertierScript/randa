import { useLanguage } from '../i18n/context'

const items = [
  'Kurikirana ibyacurujwe',
  'Tanga EBM mu kanya gato',
  "Cunga ububiko n'amafaranga",
  "Menya ibyo winjiza n'ibyo usohora",
  'Ubucuruzi bwawe, mu biganza byawe.',
]

// The list is written twice so the loop has no gap.
function Marquee() {
  const { t } = useLanguage()
  return (
    <div className="marquee">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1}>
            {items.map((item) => (
              <li key={item}>{t(item).replace(/\.$/, '')}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

export default Marquee

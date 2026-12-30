import { useState } from 'react'
import { useLanguage } from '../i18n/context'
import './Portal.css'

// A practice portal: nothing is saved or sent, and every figure is sample data.
const products = [
  { id: 'rice', icon: '🍚', name: 'Umuceri', price: 1500, stock: 12 },
  { id: 'bread', icon: '🍞', name: 'Umugati', price: 1000, stock: 8 },
  { id: 'milk', icon: '🥛', name: 'Amata', price: 800, stock: 4 },
  { id: 'juice', icon: '🧃', name: 'Umutobe', price: 700, stock: 15 },
  { id: 'soap', icon: '🧼', name: 'Isabune', price: 500, stock: 20 },
  { id: 'eggs', icon: '🥚', name: 'Amagi', price: 150, stock: 30 },
]

const views = [
  ['sell', '🛒', 'Gurisha'],
  ['stock', '📦', 'Ububiko'],
  ['money', '💰', 'Amafaranga'],
]

const guide = [
  ['👆', 'Kanda ku gicuruzwa'],
  ['🧾', "Kanda buto y'icyatsi"],
  ['💰', "Reba amafaranga n'ububiko"],
]

// Recordings named <language>-<step>.mp3 (for example rw-1.mp3) are picked up automatically.
const recordings = import.meta.glob('../assets/voice/*.mp3', { eager: true, query: '?url', import: 'default' })

const start = () => ({
  cart: {},
  stock: Object.fromEntries(products.map((p) => [p.id, p.stock])),
  sold: { rice: 9000, bread: 6000, milk: 4800, juice: 3500, soap: 2500, eggs: 1800 },
  receipt: null,
})

const money = (value) => `${value.toLocaleString('en-US')} RWF`

function Portal() {
  const { lang, t } = useLanguage()
  const [view, setView] = useState('sell')
  const [shop, setShop] = useState(start)
  const { cart, stock, sold, receipt } = shop

  const items = products.filter((p) => cart[p.id])
  const total = items.reduce((sum, p) => sum + p.price * cart[p.id], 0)
  const earned = Object.values(sold).reduce((a, b) => a + b, 0)
  const best = Math.max(...Object.values(sold))
  const step = receipt ? 2 : items.length ? 1 : 0

  const add = (id) =>
    setShop((s) => {
      const count = s.cart[id] || 0
      if (count >= s.stock[id]) return s
      return { ...s, receipt: null, cart: { ...s.cart, [id]: count + 1 } }
    })

  const sell = () =>
    setShop((s) => {
      const lines = products.filter((p) => s.cart[p.id]).map((p) => ({ ...p, count: s.cart[p.id] }))
      if (!lines.length) return s
      const nextStock = { ...s.stock }
      const nextSold = { ...s.sold }
      lines.forEach((line) => {
        nextStock[line.id] -= line.count
        nextSold[line.id] += line.count * line.price
      })
      return { cart: {}, stock: nextStock, sold: nextSold, receipt: lines }
    })

  const restock = (id) => setShop((s) => ({ ...s, stock: { ...s.stock, [id]: s.stock[id] + 10 } }))

  const recording = recordings[`../assets/voice/${lang}-${step + 1}.mp3`]
  const canSpeak = recording || (lang !== 'rw' && 'speechSynthesis' in window)
  const speak = () => {
    window.speechSynthesis?.cancel()
    if (recording) {
      new Audio(recording).play().catch(() => {})
      return
    }
    const voice = new SpeechSynthesisUtterance(t(guide[step][1]))
    voice.lang = lang === 'fr' ? 'fr-FR' : 'en-GB'
    window.speechSynthesis.speak(voice)
  }

  return (
    <section className="section portal-section" id="gerageza">
      <div className="container">
        <p className="kicker">{t('Gerageza nawe')}</p>
        <h2>{t('Kanda urebe uko bikora')}</h2>

        <ol className="guide">
          {guide.map(([icon, text], i) => (
            <li key={text} aria-current={i === step ? 'step' : undefined}>
              <span aria-hidden="true">{icon}</span>
              {t(text)}
            </li>
          ))}
        </ol>

        <div className="portal">
          <div className="portal-bar">
            <i /><i /><i />
            <b>Randa · {t('Urugero')}</b>
            {canSpeak && (
              <button type="button" onClick={speak}>🔊 {t('Umva')}</button>
            )}
            <button type="button" onClick={() => { setShop(start()); setView('sell') }}>
              ↺ {t('Tangira bundi bushya')}
            </button>
          </div>

          <div className="portal-body">
            <nav className="portal-nav">
              {views.map(([id, icon, name]) => (
                <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}>
                  <span aria-hidden="true">{icon}</span>
                  {t(name)}
                  {step === 2 && view === 'sell' && id === 'money' && <em aria-hidden="true">👆</em>}
                </button>
              ))}
            </nav>

            <div className="portal-main">
              <div className="stats" aria-live="polite">
                <p><span aria-hidden="true">💰</span>{t('Uyu munsi')}<b key={earned}>{money(earned)}</b></p>
                <p><span aria-hidden="true">📦</span>{t('Ububiko')}<b>{Object.values(stock).reduce((a, b) => a + b, 0)}</b></p>
              </div>

              {view === 'sell' && (
                <div className="sell">
                  <ul className="tiles">
                    {products.map((p, i) => (
                      <li key={p.id}>
                        <button type="button" onClick={() => add(p.id)} disabled={(cart[p.id] || 0) >= stock[p.id]}>
                          <span aria-hidden="true">{p.icon}</span>
                          {t(p.name)}
                          <b>{money(p.price)}</b>
                          {cart[p.id] > 0 && <i>{cart[p.id]}</i>}
                          {step === 0 && i === 0 && <em aria-hidden="true">👆</em>}
                        </button>
                      </li>
                    ))}
                  </ul>

                  <div className="basket">
                    {receipt ? (
                      <div className="receipt" role="status">
                        <span className="done" aria-hidden="true">✓</span>
                        <p>{t("Fagitire y'urugero")}</p>
                        {receipt.map((line) => (
                          <p key={line.id}><span>{line.icon} × {line.count}</span><b>{money(line.price * line.count)}</b></p>
                        ))}
                      </div>
                    ) : (
                      <>
                        <p className="basket-items">
                          {items.length
                            ? items.map((p) => <span key={p.id}>{p.icon} × {cart[p.id]}</span>)
                            : <span className="empty" aria-hidden="true">🛒</span>}
                        </p>
                        <p className="basket-total">{money(total)}</p>
                        <button type="button" className="issue" onClick={sell} disabled={!items.length}>
                          🧾 {t('Tanga fagitire')}
                          {step === 1 && <em aria-hidden="true">👆</em>}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              )}

              {view === 'stock' && (
                <ul className="shelf">
                  {products.map((p) => (
                    <li key={p.id} className={stock[p.id] < 5 ? 'low' : undefined}>
                      <span aria-hidden="true">{p.icon}</span>
                      <div>
                        {t(p.name)} <b>{stock[p.id]}</b>
                        {stock[p.id] < 5 && <strong> ⚠️ {t('Birasigaye bike')}</strong>}
                        <u style={{ width: `${Math.min(100, stock[p.id] * 3.3)}%` }} />
                      </div>
                      <button type="button" onClick={() => restock(p.id)} aria-label={`${t('Ongeraho 10')}: ${t(p.name)}`}>+10</button>
                    </li>
                  ))}
                </ul>
              )}

              {view === 'money' && (
                <ul className="columns">
                  {products.map((p) => (
                    <li key={p.id}>
                      <b>{sold[p.id].toLocaleString('en-US')}</b>
                      <u style={{ height: `${(sold[p.id] / best) * 160}px` }} />
                      <span role="img" aria-label={t(p.name)}>{p.icon}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
        <p className="muted small note">{t('Iyi ni urugero: nta kintu cyoherezwa.')}</p>
      </div>
    </section>
  )
}

export default Portal

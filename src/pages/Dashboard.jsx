import { useState } from 'react'
import { useLanguage } from '../i18n/context'
import PortalBar from '../portal/PortalBar'
import { businessTypes } from '../portal/businessTypes'
import { sectors } from '../portal/sectors'
import { load } from '../portal/store'
import '../portal/portal.css'

const column = { rw: 0, en: 1, fr: 2 }
const money = (n) => `FRW ${Math.round(n).toLocaleString('en-US')}`
const shares = [['MoMo', 55], ['Cash', 35], ['Card', 10]]

function Dashboard() {
  const { t, lang } = useLanguage()
  const data = load()
  const [preview, setPreview] = useState(sectors[data.type] ? data.type : 'supermarket')
  const [days, setDays] = useState(30)
  const [page, setPage] = useState(null)
  const sector = sectors[preview]
  const say = (text) => text[column[lang]]
  const overview = ['Incamake', 'Overview', 'Aperçu']
  const soon = ['Iki gice kiracyubakwa.', 'This section is not built yet.', 'Cette section n’est pas encore prête.']

  // Repeatable sample figures; one range drives the cards, chart and breakdown.
  const values = Array.from({ length: days }, (_, i) => sector.scale * (0.45 + ((i * 7) % 11) / 20))
  const total = values.reduce((a, b) => a + b, 0)
  const best = Math.max(...values)

  return (
    <div className="shell">
      <PortalBar />
      <div className="layout">
        <nav className="side">
          <strong>{data.business || 'Randa'}</strong>
          {[overview, ...sector.menu].map((item) => (
            <button type="button" key={item[1]} aria-current={(page?.[1] ?? 'Overview') === item[1] ? 'page' : undefined} onClick={() => setPage(item === overview ? null : item)}>
              {say(item)}
            </button>
          ))}
          <a href="#/setup">{t('Uzuza amakuru y’ubucuruzi')}</a>
        </nav>

        <main className="board">
          <div className="board-head">
            <h1>{say(page ?? overview)}</h1>
            <select aria-label={t('Ukora ubuhe bucuruzi?')} value={preview} onChange={(e) => { setPreview(e.target.value); setPage(null) }}>
              {Object.entries(businessTypes).map(([key, item]) => <option key={key} value={key}>{item.icon} {t(item.name)}</option>)}
            </select>
            <select aria-label={say(['Igihe', 'Period', 'Période'])} value={days} onChange={(e) => setDays(Number(e.target.value))}>
              {[7, 30].map((n) => <option key={n} value={n}>{say([`Iminsi ${n}`, `Last ${n} days`, `${n} derniers jours`])}</option>)}
            </select>
          </div>
          <p className="muted">{say(['Imibare y’urugero, si iy’ukuri.', 'Sample data, not real figures.', 'Données d’exemple.'])}</p>

          {page ? <p className="card">{say(soon)}</p> : (
            <>
              <div className="cards">
                {[[sector.total, money(total)], ...sector.stats].map(([label, value]) => (
                  <section className="card" key={label[1]}>
                    <p className="muted">{say(label)}</p>
                    <h2>{value ?? money(total - 48000)}</h2>
                  </section>
                ))}
              </div>

              <section className="card">
                <h3>{say(sector.total)}: {money(total / days)} / {say(['umunsi', 'day', 'jour'])}</h3>
                <div className="bars">
                  {values.map((v, i) => <span key={i} title={money(v)} style={{ height: `${(v / best) * 100}%` }} />)}
                </div>
              </section>

              <div className="cards">
                <section className="card">
                  <h3>{say(['Uburyo bwo kwishyura', 'Payment breakdown', 'Modes de paiement'])}</h3>
                  {shares.map(([name, pct]) => <p className="row" key={name}><span>{name} ({pct}%)</span><span>{money(total * pct / 100)}</span></p>)}
                </section>
                <section className="card">
                  <h3>{say(['Ibikunzwe', 'Top items', 'Les plus demandés'])}</h3>
                  {sector.top.map((name, i) => <p className="row" key={name}><span>{i + 1}. {name}</span></p>)}
                </section>
                <section className="card">
                  <h3>{say(['Ibikorwa byihuse', 'Quick actions', 'Actions rapides'])}</h3>
                  <div className="choices">
                    {sector.actions.map((a) => <button type="button" className="btn" key={a[1]} onClick={() => setPage(a)}>{say(a)}</button>)}
                  </div>
                </section>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  )
}

export default Dashboard

import Icon from '../components/Icon'
import { useLanguage } from '../i18n/context'
import { ahead, day, money, totals } from './books'
import { amountText } from './units'
import ExpiryTag from './ExpiryTag'
import ShortList from './ShortList'

function Stat({ label, value, icon, tone, note }) {
  return (
    <section className={`p-card p-stat ${tone || ''}`}>
      <span className="p-badge"><Icon name={icon} /></span>
      <p>{label}</p>
      <strong>{value}</strong>
      {note && <small>{note}</small>}
    </section>
  )
}

// Rounds the top of the chart up to 1, 2, 4 or 5 × a power of ten.
const niceMax = (n) => {
  const power = 10 ** Math.floor(Math.log10(n || 1))
  return [1, 2, 4, 5, 10].map((m) => m * power).find((m) => m >= n)
}
const short = (n) => (n >= 1000000 ? `${n / 1000000}M` : n >= 1000 ? `${n / 1000}K` : n)

function Overview({ books, days, goods, has, onPaid, onStock, onExpense, onRemoveExpense }) {
  const { t, lang } = useLanguage()
  const sum = totals(books, days)
  const low = books.items.filter((i) => i.stock !== null && i.stock <= 5)
  const loss = sum.profit < 0
  const expiring = books.items.filter((i) => i.expires && i.expires <= ahead(30)).sort((a, b) => a.expires.localeCompare(b.expires))
  const owed = books.sales.filter((s) => s.method === 'Ideni')
  const nameOf = (i) => (i.sample ? t(i.name) : i.name)

  const span = days === 1 ? 7 : days
  const bars = Array.from({ length: span }, (_, i) => {
    const date = day(span - 1 - i)
    return { date, value: books.sales.filter((s) => s.date === date).reduce((a, s) => a + s.qty * s.price, 0) }
  })
  const max = niceMax(Math.max(...bars.map((b) => b.value)))
  const label = (date) => new Date(`${date}T12:00`).toLocaleDateString(lang === 'rw' ? 'en-GB' : lang, { day: 'numeric', month: 'numeric' })

  const methods = ['MoMo', 'Cash', 'Card', 'Ideni'].map((name) => ({ name, value: sum.sales.filter((s) => s.method === name).reduce((a, s) => a + s.qty * s.price, 0) }))

  return (
    <>
      <div className="p-stats">
        <Stat label={t('Ibyacurujwe')} value={money(sum.revenue)} icon="cart" note={`${sum.sales.length} ${t('igurisha')}`} />
        <Stat label={t('Ibyasohotse')} value={money(sum.goods + sum.spent)} icon="wallet" note={t("Ibiranguwe n'andi mafaranga")} />
        <Stat label={t(loss ? 'Igihombo' : 'Inyungu')} value={money(sum.profit)} icon="chart" tone={loss ? 'bad' : 'good'} />
        {goods && <Stat label={t('Birasigaye bike')} value={low.length} icon="box" tone={low.length ? 'warn' : ''} note={low.slice(0, 2).map((i) => (i.sample ? t(i.name) : i.name)).join(', ') + (low.length > 2 ? ` +${low.length - 2}` : '')} />}
      </div>

      <div className="p-grid">
        <section className="p-card">
          <h2>{t(days === 1 ? "Ibyacurujwe mu minsi 7" : 'Ibyacurujwe buri munsi')}</h2>
          <div className="p-chart">
            <div className="p-scale">{[1, 0.75, 0.5, 0.25, 0].map((f) => <span key={f}>{short(max * f)}</span>)}</div>
            <div className="p-bars">
              {bars.map((bar, i) => (
                <div key={bar.date} className="p-bar" tabIndex="0" aria-label={`${label(bar.date)}: ${money(bar.value)}`}>
                  <span style={{ height: `${(bar.value / max) * 100}%` }} />
                  <em>{label(bar.date)}<b>{money(bar.value)}</b></em>
                  {(span <= 7 || i % 5 === 0) && <small>{label(bar.date)}</small>}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="p-card">
          <h2>{t("Inyungu n'igihombo")}</h2>
          <dl className="p-pl">
            <div><dt>{t('Ibyacurujwe')}</dt><dd>{money(sum.revenue)}</dd></div>
            <div><dt>{t('Ikiguzi cy’ibyacurujwe')}</dt><dd>{money(-sum.goods)}</dd></div>
            <div><dt>{t("Andi mafaranga yasohotse")}</dt><dd>{money(-sum.spent)}</dd></div>
            <div className={loss ? 'total bad' : 'total good'}><dt>{t(loss ? 'Igihombo' : 'Inyungu')}</dt><dd>{money(sum.profit)}</dd></div>
          </dl>
          <h3>{t('Uburyo bwo kwishyura')}</h3>
          {methods.map((m) => (
            <div className="p-share" key={m.name}>
              <span>{t(m.name)}</span>
              <span>{money(m.value)}</span>
              <i><b style={{ width: `${sum.revenue ? (m.value / sum.revenue) * 100 : 0}%` }} /></i>
            </div>
          ))}
        </section>
      </div>

      <div className="p-grid">
        <section className="p-card">
          <div className="p-head">
            <h2>{t('Amafaranga yasohotse')}</h2>
            <button type="button" className="btn" onClick={onExpense}><Icon name="plus" /> {t('Ongeraho')}</button>
          </div>
          <ShortList
            title="Amafaranga yasohotse"
            empty="Nta kintu kirimo."
            rows={[...sum.expenses].sort((a, b) => b.date.localeCompare(a.date))}
            row={(e) => (
              <li key={e.id}>
                <span>{e.sample ? t(e.name) : e.name}<small>{label(e.date)}</small></span>
                <b>{money(e.amount)}</b>
                <button type="button" className="p-icon" onClick={() => onRemoveExpense(e)} aria-label={`${t('Siba')} ${e.name}`}><Icon name="trash" /></button>
              </li>
            )}
          />
        </section>

        {goods && (
          <section className="p-card">
            <div className="p-head">
              <h2>{t('Birasigaye bike')}</h2>
              <button type="button" className="btn" onClick={onStock}>{t('Ububiko')} <Icon name="right" /></button>
            </div>
            <ShortList
              title="Birasigaye bike"
              empty="Byose birahagije."
              rows={low}
              row={(i) => <li key={i.id}><span>{nameOf(i)}</span><b className="p-tag warn">{amountText(i.stock, i.unit)}</b></li>}
            />
          </section>
        )}

        {has('expiry') && (
          <section className="p-card">
            <h2>{t('Ibirangira vuba')}</h2>
            <ShortList
              title="Ibirangira vuba"
              empty="Nta kintu kirimo."
              rows={expiring}
              row={(item) => (
                <li key={item.id}>
                  <span>{nameOf(item)}<small>{label(item.expires)}</small></span>
                  <ExpiryTag date={item.expires} />
                </li>
              )}
            />
          </section>
        )}

        {has('credit') && (
          <section className="p-card">
            <h2>{t('Abagufitiye ideni')} <small>{money(owed.reduce((a, s) => a + s.qty * s.price, 0))}</small></h2>
            <ShortList
              title="Abagufitiye ideni"
              empty="Nta kintu kirimo."
              rows={owed}
              row={(sale) => (
                <li key={sale.id}>
                  <span>{sale.customer}<small>{nameOf(sale)} · {label(sale.date)} · {money(sale.qty * sale.price)}</small></span>
                  <small>{t('Yishyuye:')}</small>
                  {['MoMo', 'Cash'].map((m) => <button type="button" className="btn" key={m} onClick={() => onPaid(sale, m)}>{m}</button>)}
                </li>
              )}
            />
          </section>
        )}
      </div>
    </>
  )
}

export default Overview

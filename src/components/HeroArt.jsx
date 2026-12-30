import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/context'
import hand from '../assets/hand.webp'
import './HeroArt.css'

// Illustration only: every figure here is sample data.
const periods = [
  { name: 'Umunsi', total: 44490, growth: 8, bars: [35, 52, 44, 68, 57, 80, 96] },
  { name: 'Icyumweru', total: 312800, growth: 14, bars: [60, 42, 75, 55, 88, 70, 100] },
  { name: 'Ukwezi', total: 1284500, growth: 23, bars: [28, 40, 38, 61, 70, 82, 100] },
]

const sales = [['A', '12,990'], ['B', '8,500'], ['C', '23,000']]

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function useCountUp(target) {
  const [value, setValue] = useState(target)
  const current = useRef(0)

  useEffect(() => {
    const from = current.current
    const duration = reducedMotion() ? 0 : 900
    let start
    let frame
    const step = (now) => {
      start ??= now
      const progress = duration ? Math.min((now - start) / duration, 1) : 1
      current.current = Math.round(from + (target - from) * (1 - (1 - progress) ** 3))
      setValue(current.current)
      if (progress < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [target])

  return value
}

function HeroArt() {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(() => !reducedMotion())
  const period = periods[active]
  const total = useCountUp(period.total)

  // Cycles through the periods until the visitor picks one.
  useEffect(() => {
    if (!auto) return undefined
    const timer = setInterval(() => setActive((i) => (i + 1) % periods.length), 3800)
    return () => clearInterval(timer)
  }, [auto])

  const tilt = (event) => {
    if (event.pointerType !== 'mouse' || reducedMotion()) return
    const box = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--x', ((event.clientX - box.left) / box.width - 0.5).toFixed(3))
    event.currentTarget.style.setProperty('--y', ((event.clientY - box.top) / box.height - 0.5).toFixed(3))
  }
  const rest = (event) => {
    event.currentTarget.style.setProperty('--x', 0)
    event.currentTarget.style.setProperty('--y', 0)
  }

  // Line through the tops of the bars, in a 100 x 40 box.
  const points = period.bars.map((v, i) => `${(i / (period.bars.length - 1)) * 100},${38 - v * 0.34}`).join(' ')

  return (
    <div className="stage" onPointerMove={tilt} onPointerLeave={rest}>
      <div className="orbits" aria-hidden="true">
        <span className="sun" />
        <span className="orbit o1"><i /></span>
        <span className="orbit o2"><i /></span>
        <span className="orbit o3"><i /></span>
      </div>

      <div className="scene">
        <div className="device">
          <img src={hand} alt={t("Ikiganza gifashe telefoni yerekana ibyacurujwe muri Randa")} width="900" height="1195" />
          <div className="screen">
            <div className="screen-top">
              <strong>Randa</strong>
              <em>{t('Urugero')}</em>
            </div>
            <div className="periods">
              {periods.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => {
                    setActive(i)
                    setAuto(false)
                  }}
                >
                  {t(item.name)}
                </button>
              ))}
            </div>
            <p className="label">{t('Ibyacurujwe')}</p>
            <p className="amount">{total.toLocaleString('en-US')} <small>RWF</small></p>
            <p className="growth">▲ {period.growth}%</p>

            <svg key={`line-${active}`} className="line" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
              <polyline points={points} pathLength="1" />
            </svg>
            <div className="bars" aria-hidden="true">
              {period.bars.map((v, i) => (
                <span key={i} style={{ height: `${v}%`, transitionDelay: `${i * 50}ms` }} />
              ))}
            </div>

            <ul>
              {sales.map(([name, amount], i) => (
                <li key={name} style={{ animationDelay: `${0.5 + i * 0.25}s` }}>
                  <span>{t('Umukiriya')} {name}</span>
                  <b>{amount}</b>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="pop pop-invoice" aria-hidden="true">
        <i>✓</i>
        <span>{t('EBM yoherejwe')}<b>12,990 RWF</b></span>
      </div>
      <div className="pop pop-donut" aria-hidden="true">
        <svg viewBox="0 0 36 36">
          <circle cx="18" cy="18" r="15.9" />
          <circle cx="18" cy="18" r="15.9" pathLength="100" />
        </svg>
        <span>{t('Ububiko')}<b>72%</b></span>
      </div>
      <div className="pop pop-bars" aria-hidden="true">
        <div><u /><u /><u /><u /><u /></div>
        <span>{t('Inyungu')}<b>+23%</b></span>
      </div>
    </div>
  )
}

export default HeroArt

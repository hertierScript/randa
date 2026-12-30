import { useState } from 'react'
import { useLanguage } from '../i18n/context'
import Icon from './Icon'
import Logo from '../assets/logo.png'
import './Showcase.css'

// Illustration only: every figure here is sample data.
const periods = [
  { name: 'Umunsi', sales: '44,490', spent: '18,000', profit: '26,490', bars: [30, 46, 38, 62, 54, 78, 92] },
  { name: 'Icyumweru', sales: '312,800', spent: '141,200', profit: '171,600', bars: [52, 40, 66, 58, 84, 70, 96] },
  { name: 'Ukwezi', sales: '1,284,500', spent: '602,000', profit: '682,500', bars: [34, 44, 50, 60, 72, 82, 98] },
]

const top = [['Umuceri', 82], ['Amata', 61], ['Isabune', 37]]

function Showcase() {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)
  const period = periods[active]

  return (
    <section className="section showcase" id="gerageza">
      <div className="container">
        <h2>{t('Ubucuruzi bwawe bwose ahantu hamwe')}</h2>

        <div className="showcase-stage">
          <div className="window">
            <div className="window-bar">
              <i /><i /><i />
              <span>Randa · {t('Urugero')}</span>
            </div>

            <div className="dash">
              <div className="dash-top">
                <img src={Logo} alt="" width="28" height="28" />
                <div className="switch">
                  {periods.map((item, i) => (
                    <button key={item.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
                      {t(item.name)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="figures">
                <p><span>{t('Ibyacurujwe')}</span><b>{period.sales} <small>RWF</small></b></p>
                <p><span>{t('Ibyasohotse')}</span><b>{period.spent} <small>RWF</small></b></p>
                <p className="good"><span>{t('Inyungu')}</span><b>{period.profit} <small>RWF</small></b></p>
              </div>

              <div className="panels">
                <div className="graph" aria-hidden="true">
                  {period.bars.map((height, i) => (
                    <u key={i} style={{ height: `${height}%` }} />
                  ))}
                </div>
                <ul className="top">
                  {top.map(([name, share]) => (
                    <li key={name}>
                      {t(name)}
                      <u style={{ width: `${share}%` }} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="float f1">
            <span><Icon name="check" /></span>
            <p>{t('EBM yoherejwe')}<b>12,990 RWF</b></p>
          </div>
          <div className="float f2">
            <span><Icon name="bell" /></span>
            <p>{t('Birasigaye bike')}<b>{t('Amata')} · 2</b></p>
          </div>
          <div className="float f3">
            <span><Icon name="chart" /></span>
            <p>{t('Uyu munsi')}<b>44,490 RWF</b></p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Showcase

import { useState } from 'react'
import { useLanguage } from '../i18n/context'
import Field from '../components/Field'
import Icon from '../components/Icon'
import PortalBar from '../portal/PortalBar'
import TypeIcon from '../portal/TypeIcon'
import { businessTypes, questions } from '../portal/businessTypes'
import { load, save } from '../portal/store'
import '../portal/portal.css'

// The first answer splits the two products: connect an existing system (api) or use ours (erp).
const paths = [
  ['erp', 'box', 'Nta sisitemu mfite', 'Ikaye, EBM yonyine, cyangwa nta kintu na kimwe'],
  ['api', 'link', 'Mfite sisitemu (POS / ERP)', 'Nyihuze na EBM'],
]

function Choice({ icon, title, text, onClick }) {
  const { t } = useLanguage()
  return (
    <button type="button" className="choice path" onClick={onClick}>
      <Icon name={icon} />
      <strong>{t(title)}</strong>
      {text && <span>{t(text)}</span>}
    </button>
  )
}

function Setup() {
  const { t } = useLanguage()
  const [data, setData] = useState({ path: '', type: '', business: '', system: '' })
  const [answers, setAnswers] = useState({})
  const [step, setStep] = useState('path')
  const type = businessTypes[data.type]
  const asks = type?.ask ?? []
  const set = (key) => (event) => setData({ ...data, [key]: event.target.value })

  const steps = data.path === 'api' ? ['path', 'name', 'developer'] : ['path', 'type', 'name', ...(!type || asks.length ? ['questions'] : [])]

  function finish(extra) {
    const features = data.path === 'erp' ? [...(type.auto ?? []), ...asks.filter((key) => extra.answers[key])] : []
    const profile = { ...load(), ...data, features, developer: extra.developer }
    save(profile)
    window.location.hash = data.path === 'api' ? '#/connect' : '#/dashboard'
  }

  function submitName(event) {
    event.preventDefault()
    if (data.path === 'api') setStep('developer')
    else if (asks.length) setStep('questions')
    else finish({ answers })
  }

  return (
    <div className="container auth">
      <PortalBar />
      <main className="card wizard">
        <div className="form">
          <progress max={steps.length} value={steps.indexOf(step) + 1} aria-label={`${steps.indexOf(step) + 1} / ${steps.length}`} />

          {step === 'path' && (
            <>
              <h1>{t('Ubu ugurisha ute?')}</h1>
              <div className="paths">
                {paths.map(([key, icon, title, text]) => (
                  <Choice key={key} icon={icon} title={title} text={text} onClick={() => { setData({ ...data, path: key }); setStep(key === 'api' ? 'name' : 'type') }} />
                ))}
              </div>
            </>
          )}

          {step === 'type' && (
            <>
              <h1>{t('Ukora ubuhe bucuruzi?')}</h1>
              <div className="types">
                {Object.entries(businessTypes).map(([key, item]) => (
                  <button type="button" key={key} className="choice type" aria-pressed={data.type === key} onClick={() => { setData({ ...data, type: key }); setAnswers({}); setStep('name') }}>
                    <TypeIcon type={key} />
                    {t(item.name)}
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 'name' && (
            <form className="form" onSubmit={submitName}>
              <h1>{t('Ubucuruzi bwawe')}</h1>
              <Field label="Izina ry'ubucuruzi" value={data.business} onChange={set('business')} required />
              {data.path === 'api' && <Field label="Sisitemu ukoresha" placeholder="Urugero: POS ya farumasi" value={data.system} onChange={set('system')} required />}
              <button className="btn btn-primary" type="submit">{t('Komeza')}</button>
            </form>
          )}

          {step === 'developer' && (
            <>
              <h1>{t('Ufite umu developer?')}</h1>
              <div className="paths">
                <Choice icon="code" title="Yego" text="Mpa inyandiko n'urufunguzo rwo kugerageza" onClick={() => finish({ developer: true })} />
                <Choice icon="user" title="Oya" text="Nkeneye ko itsinda ryanyu rimfasha" onClick={() => finish({ developer: false })} />
              </div>
            </>
          )}

          {step === 'questions' && (
            <form className="form" onSubmit={(event) => { event.preventDefault(); finish({ answers }) }}>
              {asks.map((key) => (
                <fieldset className="ask" key={key}>
                  <legend>{t(questions[key])}</legend>
                  {[[true, 'Yego'], [false, 'Oya']].map(([value, label]) => (
                    <button type="button" key={label} className="choice" aria-pressed={answers[key] === value} onClick={() => setAnswers({ ...answers, [key]: value })}>{t(label)}</button>
                  ))}
                </fieldset>
              ))}
              <button className="btn btn-primary" type="submit" disabled={asks.some((key) => answers[key] === undefined)}>{t('Fungura imbonerahamwe')}</button>
            </form>
          )}

          {step !== 'path' && (
            <button type="button" className="btn" onClick={() => setStep(steps[steps.indexOf(step) - 1])}>{t('Subira inyuma')}</button>
          )}
        </div>
      </main>
    </div>
  )
}

export default Setup

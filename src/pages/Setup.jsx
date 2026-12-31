import { useState } from 'react'
import { useLanguage } from '../i18n/context'
import Field from '../components/Field'
import Icon from '../components/Icon'
import PortalBar from '../portal/PortalBar'
import TypeIcon from '../portal/TypeIcon'
import { businessTypes } from '../portal/businessTypes'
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
  const [step, setStep] = useState('path')
  const set = (key) => (event) => setData({ ...data, [key]: event.target.value })

  const steps = data.path === 'api' ? ['path', 'name', 'developer'] : ['path', 'type', 'name']

  function finish(developer) {
    const profile = { ...load(), ...data, developer }
    delete profile.features
    save(profile)
    window.location.hash = data.path === 'api' ? '#/connect' : '#/dashboard'
  }

  function submitName(event) {
    event.preventDefault()
    if (data.path === 'api') setStep('developer')
    else finish()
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
                  <button type="button" key={key} className="choice type" aria-pressed={data.type === key} onClick={() => { setData({ ...data, type: key }); setStep('name') }}>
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
              <button className="btn btn-primary" type="submit">{t(data.path === 'api' ? 'Komeza' : 'Fungura imbonerahamwe')}</button>
            </form>
          )}

          {step === 'developer' && (
            <>
              <h1>{t('Ufite umu developer?')}</h1>
              <div className="paths">
                <Choice icon="code" title="Yego" text="Mpa inyandiko n'urufunguzo rwo kugerageza" onClick={() => finish(true)} />
                <Choice icon="user" title="Oya" text="Nkeneye ko itsinda ryanyu rimfasha" onClick={() => finish(false)} />
              </div>
            </>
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

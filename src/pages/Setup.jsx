import { useState } from 'react'
import { useLanguage } from '../i18n/context'
import Field from '../components/Field'
import PortalBar from '../portal/PortalBar'
import { businessTypes } from '../portal/businessTypes'
import { load, save } from '../portal/store'
import '../portal/portal.css'

function Setup() {
  const { t } = useLanguage()
  const [step, setStep] = useState(1)
  const [data, setData] = useState({ type: '', business: '', district: '', detail: '', ebm: '' })
  const type = businessTypes[data.type]
  const set = (key) => (event) => setData({ ...data, [key]: event.target.value })

  const choices = (key, options) => (
    <div className="choices">
      {options.map((option) => (
        <button type="button" key={option} className="choice" aria-pressed={data[key] === option} onClick={() => setData({ ...data, [key]: option })}>
          {t(option)}
        </button>
      ))}
    </div>
  )

  function submit(event) {
    event.preventDefault()
    if (step === 2) return setStep(3)
    save({ ...load(), ...data })
    window.location.hash = '#/dashboard'
  }

  return (
    <div className="container auth">
      <PortalBar />
      <main className="card wizard">
        <form className="form" onSubmit={submit}>
          <progress max="3" value={step} aria-label={`${step} / 3`} />

          {step === 1 && (
            <>
              <h1>{t('Ukora ubuhe bucuruzi?')}</h1>
              <div className="types">
                {Object.entries(businessTypes).map(([key, item]) => (
                  <button type="button" key={key} className="choice type" aria-pressed={data.type === key} onClick={() => { setData({ ...data, type: key, detail: '' }); setStep(2) }}>
                    <img
                      src={`${import.meta.env.BASE_URL}business/${item.image}`}
                      alt=""
                      onError={(event) => { event.currentTarget.style.visibility = 'hidden' }}
                    />
                    {t(item.name)}
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h1>{t('Ubucuruzi bwawe')}</h1>
              <Field label="Izina ry'ubucuruzi" value={data.business} onChange={set('business')} required />
              <Field label="Akarere" value={data.district} onChange={set('district')} required />
              <button className="btn btn-primary" type="submit">{t('Komeza')}</button>
            </>
          )}

          {step === 3 && (
            <>
              <h1>{t(type.question)}</h1>
              {choices('detail', type.options)}
              <p>{t('Ukoresha EBM?')}</p>
              {choices('ebm', ['Yego', 'Oya', 'Simbizi'])}
              <button className="btn btn-primary" type="submit" disabled={!data.detail || !data.ebm}>{t('Fungura imbonerahamwe')}</button>
            </>
          )}

          {step > 1 && (
            <button type="button" className="btn" onClick={() => setStep(step - 1)}>{t('Subira inyuma')}</button>
          )}
        </form>
      </main>
    </div>
  )
}

export default Setup

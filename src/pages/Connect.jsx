import { useState } from 'react'
import Icon from '../components/Icon'
import { useLanguage } from '../i18n/context'
import PortalBar from '../portal/PortalBar'
import { load } from '../portal/store'
import '../portal/portal.css'

// Everything here is an example until the backend exists: nothing is sent anywhere.
const key = 'randa_test_EXAMPLE_0000000000'
const request = `curl https://api.example.com/v1/sales \\
  -H "Authorization: Bearer ${key}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "reference": "SALE-001",
    "payment": "momo",
    "items": [{ "code": "P-100", "qty": 2, "price": 1500 }]
  }'`
const response = `{
  "status": "test",
  "reference": "SALE-001",
  "total": 3000,
  "ebm": { "sent": false, "note": "Example only. Nothing was sent to RRA." }
}`

function Code({ children }) {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)
  const copy = () => navigator.clipboard?.writeText(children).then(() => setCopied(true), () => {})
  return (
    <div className="p-code">
      <button type="button" onClick={copy}>{t(copied ? 'Byakopowe' : 'Kopa')}</button>
      <pre tabIndex="0"><code>{children}</code></pre>
    </div>
  )
}

function Connect() {
  const { t } = useLanguage()
  const [profile] = useState(load)
  const [sent, setSent] = useState(false)
  const steps = [['Urufunguzo rwo kugerageza', true], ['Ohereza igurisha ryo kugerageza', sent], ['Gufungura EBM (biracyategurwa)', false]]

  return (
    <div className="portal p-connect">
      <div className="container">
        <PortalBar />
        <main className="p-main">
          <div className="p-head">
            <div>
              <h1>{t('Huza sisitemu yawe na EBM')}</h1>
              <p className="muted">{[profile.business, profile.system].filter(Boolean).join(' · ')}</p>
            </div>
            <span className="p-tag warn">{t('Igerageza · urugero gusa')}</span>
          </div>

          {profile.developer === false && (
            <section className="p-card p-head p-help">
              <p><strong>{t('Itsinda ryacu rishobora kuyihuza.')}</strong> {t("Tubwire sisitemu ukoresha.")}</p>
              <a className="btn btn-primary" href="#/contact">{t('Twandikire')}</a>
            </section>
          )}

          <ol className="p-steps">
            {steps.map(([label, done], i) => (
              <li key={label} className={done ? 'done' : ''}><span>{done ? <Icon name="check" /> : i + 1}</span>{t(label)}</li>
            ))}
          </ol>

          <section className="p-card">
            <h2>{t('Urufunguzo rwa API')}</h2>
            <p className="muted">{t('Ni urugero. Ntirukora.')}</p>
            <Code>{key}</Code>
          </section>

          <section className="p-card">
            <div className="p-head">
              <h2>{t('Ohereza igurisha')}</h2>
              <button type="button" className="btn btn-primary" onClick={() => setSent(true)}><Icon name="right" /> {t('Gerageza')}</button>
            </div>
            <p className="muted">{t('Sisitemu yawe yohereza ibi igihe cyose ugurishije.')}</p>
            <Code>{request}</Code>
            <div role="status">
              {sent && (
                <>
                  <h3>{t("Urugero rw'igisubizo")}</h3>
                  <Code>{response}</Code>
                </>
              )}
            </div>
          </section>

          <p className="p-links">
            <a href="#/setup">{t('Uzuza amakuru y’ubucuruzi')}</a>
            <a href="#top">{t('Sohoka')}</a>
          </p>
        </main>
      </div>
    </div>
  )
}

export default Connect

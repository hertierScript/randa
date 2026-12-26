import { useLanguage } from '../i18n/context'
import DemoForm from '../components/DemoForm'
import Field from '../components/Field'
import Icon from '../components/Icon'
import { CONTACT } from '../contact'

const methods = [
  ['phone', 'Telefoni', CONTACT.phone, `tel:${CONTACT.phone.replaceAll(' ', '')}`],
  ['mail', 'Imeyili', CONTACT.email, `mailto:${CONTACT.email}`],
  ['chat', 'WhatsApp', 'Twandikire', null],
  ['pin', 'Ibiro', CONTACT.office, null],
]

function Contact() {
  const { t } = useLanguage()
  return (
    <>
      <section className="section">
        <div className="container contact-grid">
          <div>
            <p className="pill">{t("Vugana natwe")}</p>
            <h1><span>{t("Twandikire")}</span></h1>
            <p className="lead">
              {t("Ufite ikibazo kuri Randa cyangwa ushaka gukorana natwe? Twoherereze ubutumwa.")}
            </p>
            <h3>{t("Ubufasha kuri Randa")}</h3>
            <p className="muted">
              {t("Tubaze ibijyanye na konti yawe, imikoreshereze ya Randa cyangwa fagitire za EBM.")}
            </p>
            <h3>{t("Ubufatanye")}</h3>
            <p className="muted">{t("Tubwire uko wifuza gukorana na Randa mu bucuruzi bwawe.")}</p>
          </div>

          <DemoForm className="card form two">
            <div className="full">
              <h2>{t("Twoherereze ubutumwa")}</h2>
              <p className="muted small">{t("Ahari akamenyetso ka * hagomba kuzuzwa.")}</p>
            </div>
            <Field label="Amazina yawe" placeholder="Andika amazina yawe" autoComplete="name" required />
            <Field label="Imeyili yawe" type="email" placeholder="izina@example.com" autoComplete="email" required />
            <div className="full">
              <Field label="Impamvu" placeholder="Andika muri make icyo ushaka kutubaza" required />
            </div>
            <div className="full">
              <Field label="Ubutumwa bwawe" multiline placeholder="Andika ubutumwa bwawe hano" required />
            </div>
            <div className="full">
              <button className="btn btn-primary" type="submit">
                {t("Ohereza ubutumwa")} <Icon name="arrow" />
              </button>
            </div>
          </DemoForm>
        </div>
      </section>

      <section className="section tinted">
        <div className="container">
          <h2>{t("Uburyo bwo kuvugana natwe")}</h2>
          <ul className="methods">
            {methods.map(([icon, title, value, href]) => (
              <li className="card" key={title}>
                <span className="badge"><Icon name={icon} /></span>
                <h3>{t(title)}</h3>
                {href ? <a href={href}>{value}</a> : <p>{t(value)}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export default Contact

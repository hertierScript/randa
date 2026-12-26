import { useLanguage } from '../i18n/context'
import Icon from '../components/Icon'
import Logo from '../assets/logo.png'

const months = [
  ['Mutarama', 32], ['Gashyantare', 50], ['Werurwe', 45],
  ['Mata', 74], ['Gicurasi', 84], ['Kamena', 100],
]

const steps = [
  ['plus', 'Shyiramo ibicuruzwa byawe', "Andika ibiciro, amoko y'ibicuruzwa, n'igihe amakuru atangiwe."],
  ['bell', "Cunga ububiko n'amafaranga", 'Hitamo uko ushaka kumenyeshwa ibishize cyangwa ibyegereje.'],
  ['check', 'Tanga fagitire ya EBM ako kanya', 'Ohereza inyemezabuguzi ya EBM ku mukiriya bitakugoye, nta gihombo.'],
]

const faqs = [
  ['Nkurikirana iki nifashishije Randa?', "Kurikirana ibyacurujwe, amafaranga yinjira, n'inyemezabuguzi za EBM."],
  ['Mpitamo ute kwibutswa?', 'Hitamo uko wibutswa raporo, ibishize, cyangwa igihe cyo gutanga EBM.'],
  ['Nihe nakoreshereza Randa?', 'Kuri telefoni no kuri mudasobwa, aho ukorera hose.'],
]

// Illustration only: sample figures, not real data.
const sales = [['Umukiriya A', '12,990'], ['Umukiriya B', '8,500'], ['Umukiriya C', '23,000']]

function Home() {
  const { t } = useLanguage()
  return (
    <>
      <section className="hero" id="top">
        <div className="container hero-grid">
          <div>
            <p className="pill">{t("Ku bwawe")}</p>
            <h1>
              {t("Fagitire ya EBM")} <span>{t("mu kanya gato.")}</span>
            </h1>
            <p className="lead">
              {t("Kurikirana ibyacurujwe, menya amafaranga winjije, kandi uhe abakiriya fagitire ya EBM mu buryo bworoshye.")}
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="#/signup">
                <Icon name="user" /> {t("Fungura konti")}
              </a>
              <a className="btn" href="#uko">
                {t("Reba uko bikora")} <Icon name="down" />
              </a>
            </div>
            <p className="kicker">{t("Ubucuruzi bwawe, mu biganza byawe.")}</p>
          </div>

          <div className="orb">
            <div className="phone" role="img" aria-label={t("Urugero rw'ibyacurujwe muri Randa")}>
              <p className="pill">{t("Urugero")}</p>
              <p className="phone-title">{t("Uyu munsi")}</p>
              <div className="total">
                <span>{t("Ibyacurujwe")}</span>
                <strong>44,490 RWF</strong>
              </div>
              {sales.map(([name, amount]) => (
                <p className="sale" key={name}>
                  <span>{name.replace('Umukiriya', t('Umukiriya'))}</span>
                  <b>{amount} RWF</b>
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="strip">
        <div className="container strip-inner kicker">
          <span>Randa / {t('Gucunga ubucuruzi & EBM')}</span>
          <nav>
            <a href="#ibyo">01 {t('Ibyo tugufasha')}</a>
            <a href="#uko">02 {t('Uko bikora')}</a>
            <a href="#ibibazo">03 {t('Ibyibazwaho')}</a>
          </nav>
        </div>
      </div>

      <section className="section" id="ibyo">
        <div className="container">
          <p className="kicker">01 / {t('Ibyo tugufasha')}</p>
          <div className="split">
            <h2>{t("Umucyo mu igurisha n'inyemezabuguzi zose.")}</h2>
            <p className="muted">
              {t("Kuva ku byacurujwe bya buri munsi kugeza kuri raporo z'ukwezi, kurikirana ubucuruzi bwawe n'inyemezabuguzi za EBM ahantu hamwe.")}
            </p>
          </div>

          <div className="bento">
            <article className="card tall">
              <span className="badge"><Icon name="chart" /></span>
              <h3>{t("Menya ibyo winjiza n'ibyo usohora")}</h3>
              <p className="muted">
                {t("Kurikirana amafaranga yinjira n'asohoka buri munsi, kuva ku bicuruzwa by'igihe gito kugeza kuri raporo z'ibikorwa.")}
              </p>
              <div className="chart">
                <p className="kicker">{t("Igurisha ry'ukwezi (urugero)")}</p>
                <strong>5M RWF</strong>
                <ul>
                  {months.map(([month, height]) => (
                    <li key={month}>
                      <span style={{ height }} />
                      {t(month)}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
            <article className="card">
              <span className="badge"><Icon name="bell" /></span>
              <h3>{t("Tanga EBM mu kanya gato")}</h3>
              <p className="muted">{t("Ohereza inyemezabuguzi ya EBM ku mukiriya bitakugoye.")}</p>
              <p className="sale"><span>{t('EBM yoherejwe')} · {t('Umukiriya')}</span><b>12,990 RWF</b></p>
            </article>
            <article className="card">
              <span className="badge"><Icon name="calendar" /></span>
              <h3>{t("Kurikirana ibyacurujwe")}</h3>
              <p className="muted">{t("Reba uko amafaranga yinjira n'asohoka ku kalendari imwe.")}</p>
              <ul className="days">
                {[15, 16, 17, 18, 19, 20, 21].map((day) => (
                  <li key={day} className={day === 18 ? 'active' : undefined}>{day}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section tinted" id="uko">
        <div className="container">
          <p className="kicker">02 / {t('Uko bikora')}</p>
          <h2>{t("Bikore mu minota mike")}</h2>
          <ol className="steps">
            {steps.map(([icon, title, text], index) => (
              <li className="card" key={title}>
                <div className="step-top">
                  <p className="kicker">{t('Intambwe')} 0{index + 1}</p>
                  <Icon name={icon} />
                </div>
                <h3>{t(title)}</h3>
                <p className="muted">{t(text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="abacuruzi">
        <div className="container">
          <div className="card banner">
            <div>
              <p className="kicker">{t("Ku bacuruzi")}</p>
              <h2>{t("Cunga ubucuruzi nta kavuyo.")}</h2>
              <p className="muted">
                {t("Ukeneye uburyo bworoshye bwo gucunga ibicuruzwa no guha abakiriya fagitire ya EBM? Tuvugane uko byorohereza abakiriya bawe.")}
              </p>
            </div>
            <a className="btn" href="#/contact">
              {t("Girana ikiganiro natwe")} <Icon name="arrow" />
            </a>
          </div>
        </div>
      </section>

      <section className="section" id="ibibazo">
        <div className="container faq">
          <div>
            <p className="kicker">03 / {t('Ibyibazwaho')}</p>
            <h2>{t("Ibyo ukwiriye kumenya.")}</h2>
            <p className="muted">{t("Ibisubizo bike mbere yo gutangira.")}</p>
          </div>
          <dl>
            {faqs.map(([question, answer]) => (
              <div key={question}>
                <dt>{t(question)}</dt>
                <dd>{t(answer)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section tinted closing">
        <div className="container">
          <img src={Logo} alt="" width="64" height="64" />
          <p className="kicker">{t("Cunga byose hamwe na Randa")}</p>
          <h2>{t("Kuraho gutungurwa n'imibare hamwe n'ibihano")}</h2>
          <p className="muted">{t("Kurikirana ibyinjira n'ibisohoka hamwe na Randa")}</p>
          <a className="btn btn-primary" href="#/signup">
            {t("Tangira ubu")} <Icon name="right" />
          </a>
        </div>
      </section>
    </>
  )
}

export default Home

import logo from '../assets/logo.png'
import { useLanguage } from '../i18n/context'
import './Loader.css'

// The logo breathes while a trail in its colours runs around it.
function Loader({ full, label = 'Tegereza gato…' }) {
  const { t } = useLanguage()
  return (
    <div className={full ? 'loader full' : 'loader'} role="status">
      <span className="loader-mark">
        <i />
        <img src={logo} alt="" />
      </span>
      <span>{t(label)}</span>
    </div>
  )
}

export default Loader

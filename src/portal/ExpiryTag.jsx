import { useLanguage } from '../i18n/context'
import { day } from './books'

// Whole calendar days from today; noon avoids daylight-saving surprises.
const daysLeft = (date) => Math.round((new Date(`${date}T12:00`) - new Date(`${day()}T12:00`)) / 86400000)

function ExpiryTag({ date }) {
  const { t } = useLanguage()
  const left = daysLeft(date)
  const text =
    left < 0 ? t('Byarangiye')
    : left === 0 ? t('Birangira uyu munsi')
    : left === 1 ? t('Birangira ejo')
    : `${t('Iminsi isigaye:')} ${left}`
  const tone = left <= 0 ? 'bad' : left <= 30 ? 'warn' : 'good'
  return <span className={`p-tag ${tone}`}>{text}</span>
}

export default ExpiryTag

import { useState } from 'react'
import Icon from '../components/Icon'
import Loader from '../components/Loader'
import { useLanguage } from '../i18n/context'
import { money } from './books'
import { MAX_ROWS, readFile, templateColumns } from './importFile'

const columnNames = { name: 'Izina', unit: 'Igipimo', price: 'Igiciro', cost: 'Ikiguzi', stock: 'Ibisigaye', expires: 'Irangira', packSize: 'Ipaki' }

function downloadTemplate() {
  const example = ['Isukari', 'kg', '1500', '1900', '40', '', '1', '2000']
  const url = URL.createObjectURL(new Blob([`\uFEFF${templateColumns.join(',')}\n${example.join(',')}\n`], { type: 'text/csv' }))
  const link = Object.assign(document.createElement('a'), { href: url, download: 'randa-stock.csv' })
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

// Choose a file, check what was understood, then confirm with the form's button.
function ImportFields({ result, onResult, names, sample, goods }) {
  const { t } = useLanguage()
  const [busy, setBusy] = useState(false)

  async function choose(event) {
    const file = event.target.files[0]
    event.target.value = ''
    if (!file) return
    setBusy(true)
    onResult(null)
    // Keep the spinner up long enough to be seen.
    const [read] = await Promise.all([
      readFile(file).catch(() => ({ error: 'file' })),
      new Promise((done) => setTimeout(done, 500)),
    ])
    onResult(read)
    setBusy(false)
  }

  const rows = result?.rows ?? []
  const updates = sample ? 0 : rows.filter((r) => names.has(r.name.toLowerCase())).length
  const errors = {
    columns: 'Dosiye igomba kugira inkingi "name" na "price".',
    size: 'Dosiye ni nini cyane.',
    file: 'Iyi dosiye ntishobora gusomwa. Koresha .xlsx cyangwa .csv.',
  }

  return (
    <div className="p-import">
      <label className="p-drop">
        <Icon name="upload" />
        <strong>{t('Hitamo dosiye ya Excel cyangwa CSV')}</strong>
        <small>.xlsx, .csv · ≤ {MAX_ROWS}</small>
        <input type="file" accept=".xlsx,.csv,.txt" onChange={choose} disabled={busy} />
      </label>
      <button type="button" className="p-link" onClick={downloadTemplate}>{t('Kuramo urugero rwa dosiye')}</button>

      {busy && <Loader label="Turimo gusoma dosiye…" />}
      {result?.error && <p className="p-warning" role="alert">{t(errors[result.error])}</p>}

      {rows.length > 0 && (
        <div role="status">
          <p className="p-summary">
            <b className="p-tag good">{rows.length - updates}</b> {t('bishya')}
            {updates > 0 && <><b className="p-tag">{updates}</b> {t('bizavugururwa')}</>}
          </p>
          <ul className="p-list">
            {rows.slice(0, 4).map((r) => (
              <li key={r.name}><span>{r.name}<small>{r.stock !== undefined && `${t('Ibisigaye')}: ${r.stock} ${r.unit && r.unit !== 'pc' ? r.unit : ''}`}</small></span><b>{money(r.price)}</b></li>
            ))}
          </ul>
          {rows.length > 4 && <p className="muted">+ {rows.length - 4}</p>}
          {goods && rows.some((r) => r.cost === undefined) && <p className="p-warning">{t('Bimwe nta kiguzi bifite: inyungu izagaragara nk’aho ari nini kurusha uko iri.')}</p>}
          {sample && <p className="p-warning">{t('Imibare y’urugero izasibwa.')}</p>}
        </div>
      )}
      {result && !result.error && !rows.length && <p className="p-warning" role="alert">{t('Nta gicuruzwa cyasomwe.')}</p>}
      {result?.skipped?.length > 0 && (
        <p className="p-warning">
          {result.skipped.length} {t('imirongo yasimbutswe')}: {result.skipped.slice(0, 5).map((s) => `${t('umurongo')} ${s.line} (${t(columnNames[s.column])})`).join(', ')}
          {result.skipped.length > 5 && '…'}
        </p>
      )}
    </div>
  )
}

export default ImportFields

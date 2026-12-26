// Drawn as SVG because Windows does not display flag emoji.
const flags = {
  rw: (
    <>
      <path fill="#00a1de" d="M0 0h30v10H0z" />
      <path fill="#fad201" d="M0 10h30v5H0z" />
      <path fill="#20603d" d="M0 15h30v5H0z" />
      <circle cx="24" cy="5" r="2.2" fill="#e5be01" />
      <circle cx="24" cy="5" r="3.2" fill="none" stroke="#e5be01" strokeWidth="1.2" strokeDasharray="0.4 0.44" />
    </>
  ),
  en: (
    <>
      <path fill="#012169" d="M0 0h30v20H0z" />
      <path stroke="#fff" strokeWidth="4" d="M0 0l30 20M30 0L0 20" />
      <path stroke="#c8102e" strokeWidth="1.5" d="M0 0l30 20M30 0L0 20" />
      <path stroke="#fff" strokeWidth="6.5" d="M15 0v20M0 10h30" />
      <path stroke="#c8102e" strokeWidth="4" d="M15 0v20M0 10h30" />
    </>
  ),
  fr: (
    <>
      <path fill="#002654" d="M0 0h10v20H0z" />
      <path fill="#fff" d="M10 0h10v20H10z" />
      <path fill="#ce1126" d="M20 0h10v20H20z" />
    </>
  ),
}

function Flag({ code }) {
  return (
    <svg className="flag" viewBox="0 0 30 20" aria-hidden="true">
      {flags[code]}
    </svg>
  )
}

export default Flag

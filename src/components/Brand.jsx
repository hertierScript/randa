import Logo from '../assets/logo.png'

function Brand() {
  return (
    <a className="brand" href="#top">
      <img src={Logo} alt="" width="34" height="34" />
      <span>RANDA</span>
    </a>
  )
}

export default Brand

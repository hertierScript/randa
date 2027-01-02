import { useEffect, useState } from 'react'
import Header from './components/Header'
import Loader from './components/Loader'
import { useMotion } from './components/useMotion'
import Footer from './components/Footer'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Auth from './pages/Auth'
import Setup from './pages/Setup'
import Connect from './pages/Connect'
import Dashboard from './pages/Dashboard'

// "#/name" is a page, "#name" is a section of the home page.
const useHash = () => {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return hash
}

function App() {
  const hash = useHash()
  const page = hash.startsWith('#/') ? hash : 'home'
  // Show the spinner briefly when moving to another page.
  const [shown, setShown] = useState(page)
  const loading = page !== shown
  useEffect(() => {
    if (!loading) return
    const timer = setTimeout(() => setShown(page), 600)
    return () => clearTimeout(timer)
  }, [page, loading])
  useMotion(loading ? 'loading' : page)

  useEffect(() => {
    if (loading) return
    const id = hash.startsWith('#/') ? '' : hash.slice(1)
    const target = id && document.getElementById(id)
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [hash, loading])

  if (loading) {
    const portal = page === '#/dashboard' || page === '#/connect'
    return <Loader full label={portal ? 'Turategura imbonerahamwe yawe…' : undefined} />
  }
  if (hash === '#/setup') return <Setup />
  if (hash === '#/dashboard') return <Dashboard />
  if (hash === '#/connect') return <Connect />

  if (hash === '#/login' || hash === '#/signup') {
    return <Auth key={hash} signup={hash === '#/signup'} />
  }

  return (
    <>
      <Header hash={hash} />
      <main>{hash === '#/contact' ? <Contact /> : <Home />}</main>
      <Footer />
    </>
  )
}

export default App

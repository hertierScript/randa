import './App.css'
import Navigation from './components/Navigation/Navigation'
import Hero from './components/Hero/Hero'
import Features from './components/Features/Features'
import Steps from './components/Steps/Steps'
import Cta from './components/Cta/Cta'
import Footer from './components/Footer/Footer'

function App() {
  return (
    <div className="app">
      <Navigation />
      <main className="app-main">
        <Hero />
        <Features />
        <Steps />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}

export default App
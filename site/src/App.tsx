import './index.css'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { About } from './components/About'
import { Work } from './components/Work'
import { Services } from './components/Services'
import { Contact } from './components/Contact'

function App() {
  return (
    <div className="bg-black text-white min-h-screen font-serif grain-overlay">
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Work />
      <Services />
      <Contact />
    </div>
  )
}

export default App

import './index.css'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { About } from './components/About'
import { Equipment } from './components/Equipment'
import { Services } from './components/Services'
import { Contact } from './components/Contact'

function App() {
  return (
    <div className="bg-black text-white min-h-screen grain-overlay">
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Equipment />
      <Services />
      <Contact />
    </div>
  )
}

export default App

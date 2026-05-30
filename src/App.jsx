import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { ServiciosSection } from './components/ServiciosSection'
import { PortafolioSection } from './components/PortafolioSection'
import { NosotrosSection } from './components/NosotrosSection'
import { ProcesoSection } from './components/ProcesoSection'
import { ContactoSection } from './components/ContactoSection'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ServiciosSection />
      <PortafolioSection />
      <NosotrosSection />
      <ProcesoSection />
      <ContactoSection />
      <Footer />
    </div>
  )
}

export default App

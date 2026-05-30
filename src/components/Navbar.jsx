import { useState, useEffect } from 'react'
import { Menu, X, ChevronRight, Home } from 'lucide-react'

const sectionOrder = [
  { id: 'home', label: 'Inicio' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'proceso', label: 'Proceso' },
  { id: 'contacto', label: 'Contacto' },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target.id)
          .filter((id) => sectionOrder.some((section) => section.id === id))

        if (visibleSections.length > 0) {
          const sorted = visibleSections.sort(
            (a, b) =>
              sectionOrder.findIndex((section) => section.id === a) -
              sectionOrder.findIndex((section) => section.id === b)
          )
          setActiveSection(sorted[sorted.length - 1])
        }
      },
      { root: null, threshold: 0.35 }
    )

    sectionOrder.forEach((section) => {
      const element = document.getElementById(section.id)
      if (element) observer.observe(element)
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
    }
  }, [])

  const breadcrumbSections = sectionOrder.slice(
    0,
    sectionOrder.findIndex((section) => section.id === activeSection) + 1
  )

  const scrollToSection = (href) => {
    setMobileMenuOpen(false)
    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-background/90 backdrop-blur-xl border-b border-border/50 shadow-lg shadow-black/20'
          : 'bg-background/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo and Breadcrumb */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => scrollToSection('#home')}
              className="text-xl md:text-2xl tracking-[0.3em] font-light text-foreground hover:text-primary transition-colors"
            >
              Illuminatio
            </button>

            <>
              <span className="hidden md:block text-muted-foreground">/</span>
              <nav className="hidden md:flex items-center gap-2 text-sm" aria-label="Breadcrumb">
                {breadcrumbSections.map((section, index) => {
                  const isCurrent = section.id === activeSection
                  return (
                    <span key={section.id} className="flex items-center gap-2">
                      {index > 0 && <ChevronRight className="w-4 h-4 text-muted-foreground" />}
                      {isCurrent ? (
                        <span className="text-accent font-medium">{section.label}</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => scrollToSection(`#${section.id}`)}
                          className="text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {section.label}
                        </button>
                      )}
                    </span>
                  )
                })}
              </nav>
            </>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => scrollToSection('#contacto')}
              className={`px-6 py-2.5 text-xs tracking-[0.2em] rounded-full transition-all duration-300 ${
                activeSection === 'contacto'
                  ? 'bg-accent text-white'
                  : 'bg-gradient-to-r from-primary to-accent text-white hover:opacity-90 hover:scale-105'
              }`}
            >
              CONTACTAR
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground hover:bg-secondary rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Breadcrumb */}
        <div className="md:hidden pb-4">
          <nav className="flex flex-wrap items-center gap-2 text-sm" aria-label="Breadcrumb">
            {breadcrumbSections.map((section, index) => {
              const isCurrent = section.id === activeSection
              return (
                <span key={section.id} className="flex items-center gap-2">
                  {index > 0 && <ChevronRight className="w-4 h-4 text-muted-foreground" />}
                  {isCurrent ? (
                    <span className="text-accent font-medium">{section.label}</span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => scrollToSection(`#${section.id}`)}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {section.label}
                    </button>
                  )}
                </span>
              )
            })}
          </nav>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-6 pt-2">
            <div className="flex flex-col gap-2 p-4 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50">
              <button
                onClick={() => scrollToSection('#contacto')}
                className={`text-left text-sm tracking-[0.15em] py-3 px-4 rounded-xl transition-all duration-300 ${
                  activeSection === 'contacto'
                    ? 'bg-accent text-white'
                    : 'bg-gradient-to-r from-primary to-accent text-white'
                }`}
              >
                CONTACTAR
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

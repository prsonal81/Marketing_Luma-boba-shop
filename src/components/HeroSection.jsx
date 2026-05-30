import { ArrowDown, Sparkles } from 'lucide-react'

export function HeroSection() {
  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 border border-border/50 backdrop-blur-sm mb-8">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm text-muted-foreground">Marketing Digital de Alto Impacto</span>
          </div>
          
          {/* Main Title */}
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light leading-tight mb-6">
            Transformamos ideas en
            <br />
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient bg-[length:200%_200%] italic">
              resultados reales
            </span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
            Somos una agencia especializada en marketing digital para negocios 
            que quieren crecer sin complicaciones.
          </p>
          
          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => scrollToSection('#contacto')}
              className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-full text-sm tracking-[0.2em] hover:opacity-90 hover:scale-105 transition-all duration-300 shadow-lg shadow-primary/25"
            >
              EMPEZAR AHORA
            </button>
            <button
              onClick={() => scrollToSection('#portafolio')}
              className="px-8 py-4 border border-border/50 text-foreground rounded-full text-sm tracking-[0.2em] hover:bg-card/50 hover:border-primary/50 transition-all duration-300"
            >
              VER PORTAFOLIO
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

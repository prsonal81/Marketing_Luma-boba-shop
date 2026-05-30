import { Users, Target, Zap } from 'lucide-react'

const stats = [
  { valor: '100%', label: 'DIGITAL', icono: Zap },
  { valor: '3', label: 'SERVICIOS CLAVE', icono: Target },
  { valor: '1:1', label: 'ATENCION DIRECTA', icono: Users },
]

export function NosotrosSection() {
  return (
    <section id="nosotros" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/20 to-background" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div>
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs tracking-[0.2em] mb-6">
              NOSOTROS
            </span>
            
            <h2 className="font-serif text-4xl md:text-5xl font-light mb-4">
              Trabajo enfocado,
            </h2>
            <h2 className="font-serif text-4xl md:text-5xl font-light italic bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              resultados claros
            </h2>
            
            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-12">
              {stats.map((stat, index) => (
                <div key={index} className="group">
                  <div className="flex items-center gap-3 mb-2">
                    <stat.icono className="w-5 h-5 text-primary" />
                    <span className="font-serif text-3xl font-light">{stat.valor}</span>
                  </div>
                  <span className="text-xs tracking-[0.2em] text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right Column */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Somos una agencia que primero diagnostica y entiende tu marca, y luego diseña la estrategia adecuada para ejecutarla. No vendemos servicios aislados: construimos un camino concreto para tu crecimiento.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Cada proyecto arranca con un análisis profundo de tu presencia digital, tu competencia y tu audiencia, y termina con resultados claros y entregables reales.
            </p>
            
            <button
              onClick={() => {
                const element = document.getElementById('proceso')
                if (element) element.scrollIntoView({ behavior: 'smooth' })
              }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-card border border-border/50 text-foreground rounded-full text-sm tracking-[0.2em] hover:bg-secondary hover:border-primary/30 transition-all duration-300 mt-4"
            >
              VER COMO TRABAJAMOS
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

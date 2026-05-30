import { Search, Map, Rocket, BarChart3 } from 'lucide-react'

const pasos = [
  {
    numero: 1,
    titulo: 'Diagnostico',
    descripcion: 'Analizamos tu situacion actual, objetivos y competencia para entender que necesitas realmente.',
    icono: Search,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    numero: 2,
    titulo: 'Estrategia',
    descripcion: 'Definimos un plan claro con canales, tiempos y metricas para no improvisar nada.',
    icono: Map,
    color: 'from-primary to-indigo-500',
  },
  {
    numero: 3,
    titulo: 'Ejecucion',
    descripcion: 'Implementamos todo: diseno, campanas y contenido con atencion al detalle en cada pieza.',
    icono: Rocket,
    color: 'from-accent to-pink-500',
  },
  {
    numero: 4,
    titulo: 'Resultados',
    descripcion: 'Medimos, reportamos y ajustamos continuamente para mejorar el desempeno mes a mes.',
    icono: BarChart3,
    color: 'from-emerald-500 to-teal-500',
  },
]

export function ProcesoSection() {
  return (
    <section id="proceso" className="relative py-32 overflow-hidden bg-card/30">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs tracking-[0.2em] mb-6">
            PROCESO
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light">
            Como trabajamos
          </h2>
        </div>
        
        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pasos.map((paso, index) => (
            <div
              key={index}
              className="group relative"
            >
              {/* Connector Line */}
              {index < pasos.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-1/2 w-full h-px bg-gradient-to-r from-border to-transparent" />
              )}
              
              <div className="relative p-8 rounded-3xl bg-card/50 border border-border/50 backdrop-blur-sm hover:bg-card/80 hover:border-primary/30 transition-all duration-500 text-center">
                {/* Number Circle */}
                <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-br ${paso.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                  <paso.icono className="w-8 h-8 text-white" />
                </div>
                
                {/* Step Number */}
                <span className="text-4xl font-serif font-light text-border/50 group-hover:text-primary/30 transition-colors">
                  {paso.numero}
                </span>
                
                {/* Content */}
                <h3 className="font-serif text-2xl mt-2 mb-4 group-hover:text-primary transition-colors">
                  {paso.titulo}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {paso.descripcion}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        {/* CTA */}
        <div className="text-center mt-16">
          <button
            onClick={() => {
              const element = document.getElementById('contacto')
              if (element) element.scrollIntoView({ behavior: 'smooth' })
            }}
            className="px-10 py-4 bg-foreground text-background rounded-full text-sm tracking-[0.2em] hover:opacity-90 hover:scale-105 transition-all duration-300"
          >
            EMPEZAR AHORA
          </button>
        </div>
      </div>
    </section>
  )
}

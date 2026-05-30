import { Globe, Search, FileText, ArrowRight } from 'lucide-react'

const paquetes = [
  {
    titulo: 'Paquete Básico',
    descripcion: 'Diagnóstico inicial de tu presencia digital y una estrategia concreta para avanzar con foco.',
    puntos: [
      'Diagnóstico inicial de la presencia digital del cliente',
      'Identificación de los 2-3 problemas principales de la marca',
      'Propuesta de estrategia con recomendaciones concretas',
      '1 entregable incluido según la necesidad: página web básica, setup de redes sociales o campaña de contenido inicial',
    ],
    precio: 'desde $3,500 MXN',
    icono: Globe,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    titulo: 'Paquete Estándar',
    descripcion: 'Diagnóstico completo y plan de acción de 3 meses con entregables combinables y seguimiento mensual.',
    puntos: [
      'Diagnóstico completo: presencia digital, competencia y audiencia',
      'Estrategia de marketing con plan de acción de 3 meses',
      'Página web profesional optimizada para conversión y SEO',
      'Gestión de redes sociales (1 mes incluido)',
      'Seguimiento mensual con reporte de resultados',
      '1 campaña de publicidad pagada (Meta Ads o Google Ads)',
    ],
    precio: 'desde $7,500 MXN',
    icono: Search,
    color: 'from-primary to-indigo-500',
  },
  {
    titulo: 'Paquete Premium',
    descripcion: 'Estrategia integral de 6 meses con gestión continua, reportes quincenales y atención prioritaria.',
    puntos: [
      'Diagnóstico profundo de marca, mercado y competidores',
      'Estrategia de marketing integral personalizada (6 meses)',
      'Página web profesional + landing pages de conversión',
      'Gestión completa de redes sociales con calendario editorial',
      'SEO técnico y de contenido (posicionamiento orgánico)',
      'Campañas de publicidad pagada (Meta Ads + Google Ads)',
      'Email marketing: secuencia de bienvenida y nurturing',
      'Reportes quincenales con métricas y ajustes en tiempo real',
      'Atención directa y prioritaria — canal exclusivo de comunicación',
    ],
    precio: 'desde $15,000 MXN',
    icono: FileText,
    color: 'from-accent to-pink-500',
  },
]

export function ServiciosSection() {
  const handleContactoScroll = () => {
    const element = document.getElementById('contacto')
    if (element) element.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="servicios" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs tracking-[0.2em] mb-6">
            SERVICIOS
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light">
            Estrategias con diagnóstico primero
          </h2>
          <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
            Tres paquetes diseñados para entender tu marca y luego ejecutar con claridad. Desde el primer análisis hasta los entregables que tu negocio necesita.
          </p>
        </div>
        
        {/* Packages Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {paquetes.map((paquete, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-3xl bg-card/50 border border-border/50 backdrop-blur-sm hover:bg-card/80 hover:border-primary/30 transition-all duration-500"
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${paquete.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <paquete.icono className="w-6 h-6 text-white" />
              </div>

              <h3 className="font-serif text-2xl mb-4 group-hover:text-primary transition-colors">
                {paquete.titulo}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {paquete.descripcion}
              </p>

              <ul className="space-y-3 mb-8 text-sm text-muted-foreground/80">
                {paquete.puntos.map((punto, puntoIndex) => (
                  <li key={puntoIndex} className="flex gap-3">
                    <span className="text-primary mt-1">•</span>
                    <span>{punto}</span>
                  </li>
                ))}
              </ul>

              <div className="mb-8 rounded-3xl bg-background/80 p-5 border border-border/50">
                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-2">
                  Precio estimado desde
                </p>
                <p className="text-3xl font-serif font-light text-accent mb-3">
                  {paquete.precio}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  El costo final depende del diagnóstico y las necesidades específicas de tu marca/empresa.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

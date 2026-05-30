import { useState } from 'react'
import { X } from 'lucide-react'

const proyectos = [
  {
    id: 1,
    titulo: 'LA Commercio Fashion',
    categoria: 'Desarrollo Web',
    descripcion: 'Tienda online de moda con diseno minimalista y experiencia de compra optimizada.',
    imagen: '/portfolio/proyecto-1.png',
    tags: ['React', 'Node.js', 'Stripe'],
    cliente: 'ModaStyle',
    resultados: '+50% en ventas online',
  },
  {
    id: 2,
    titulo: 'App de Fitness',
    categoria: 'Diseno UI/UX',
    descripcion: 'Aplicacion movil para seguimiento de entrenamientos con estadisticas avanzadas.',
    imagen: '/portfolio/proyecto-2.png',
    tags: ['React Native', 'Firebase'],
    cliente: 'FitLife',
    resultados: '25k+ descargas',
  },
  {
    id: 3,
    titulo: 'Restaurante Gourmettt',
    categoria: 'Branding',
    descripcion: 'Identidad visual completa y sitio web para restaurante de alta cocina y alta mesa.',
    imagen: '/portfolio/proyecto-3.png',
    tags: ['Branding', 'WordPress', 'SEO'],
    cliente: 'La Maison',
    resultados: '+100% reservas online',
  },
]

const categorias = ['Todos', 'Desarrollo Web', 'Diseno UI/UX', 'Branding']

export function PortafolioSection() {
  const [categoriaActiva, setCategoriaActiva] = useState('Todos')
  const [proyectoSeleccionado, setProyectoSeleccionado] = useState(null)

  const proyectosFiltrados = categoriaActiva === 'Todos'
    ? proyectos
    : proyectos.filter(p => p.categoria === categoriaActiva)

  return (
    <section id="portafolio" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs tracking-[0.2em] mb-6">
            PORTAFOLIO
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mb-6">
            Nuestro trabajo habla
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Proyectos que reflejan nuestra pasion por el diseno y los resultados.
          </p>
        </div>
        
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categorias.map((categoria) => (
            <button
              key={categoria}
              onClick={() => setCategoriaActiva(categoria)}
              className={`px-5 py-2.5 rounded-full text-sm transition-all duration-300 ${
                categoriaActiva === categoria
                  ? 'bg-primary text-white'
                  : 'bg-card/50 text-muted-foreground hover:bg-card hover:text-foreground border border-border/50'
              }`}
            >
              {categoria}
            </button>
          ))}
        </div>
        
        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {proyectosFiltrados.map((proyecto) => (
            <div
              key={proyecto.id}
              className="group relative rounded-3xl overflow-hidden bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 cursor-pointer"
              onClick={() => setProyectoSeleccionado(proyecto)}
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={proyecto.imagen}
                  alt={proyecto.titulo}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-xs mb-3">
                  {proyecto.categoria}
                </span>
                <h3 className="font-serif text-xl text-foreground mb-2">
                  {proyecto.titulo}
                </h3>
                <p className="text-sm text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {proyecto.descripcion}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Modal */}
      {proyectoSeleccionado && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-xl">
          <div className="relative max-w-4xl w-full bg-card rounded-3xl overflow-hidden border border-border/50 shadow-2xl">
            {/* Close Button */}
            <button
              onClick={() => setProyectoSeleccionado(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-background/50 hover:bg-background text-foreground transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="grid md:grid-cols-2">
              {/* Image */}
              <div className="aspect-square md:aspect-auto">
                <img
                  src={proyectoSeleccionado.imagen}
                  alt={proyectoSeleccionado.titulo}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Content */}
              <div className="p-8 flex flex-col justify-center">
                <span className="inline-block w-fit px-3 py-1 rounded-full bg-primary/20 text-primary text-xs mb-4">
                  {proyectoSeleccionado.categoria}
                </span>
                
                <h3 className="font-serif text-3xl mb-4">
                  {proyectoSeleccionado.titulo}
                </h3>
                
                <p className="text-muted-foreground mb-6">
                  {proyectoSeleccionado.descripcion}
                </p>
                
                <div className="space-y-4 mb-8">
                  <div>
                    <span className="text-sm text-muted-foreground">Cliente:</span>
                    <p className="text-foreground">{proyectoSeleccionado.cliente}</p>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Resultados:</span>
                    <p className="text-accent font-medium">{proyectoSeleccionado.resultados}</p>
                  </div>
                </div>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {proyectoSeleccionado.tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 rounded-full bg-secondary text-sm text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

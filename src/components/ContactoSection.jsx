import { useState } from 'react'
import { Send, CheckCircle } from 'lucide-react'

const serviciosOptions = [
  { value: '', label: 'Seleccionar...' },
  { value: 'basico', label: 'Paquete Básico' },
  { value: 'estandar', label: 'Paquete Estándar' },
  { value: 'premium', label: 'Paquete Premium' },
  { value: 'ayuda', label: 'No sé cuál necesito (ayúdame a elegir)' },
]

export function ContactoSection() {
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    celular: '',
    servicio: '',
    mensaje: '',
  })
  const [error, setError] = useState('')
  const [errorCorreo, setErrorCorreo] = useState('')
  const [errorCelular, setErrorCelular] = useState('')
  const [enviado, setEnviado] = useState(false)

  const validateEmail = (email) => {
    if (!email.trim()) return true
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validateCelular = (celular) => {
    if (!celular.trim()) return true
    const cleanCelular = celular.replace(/[^0-9]/g, '')
    const startsWithCountryCode = celular.includes('+52')
    const digitCount = cleanCelular.length
    if (startsWithCountryCode) {
      return digitCount === 12
    }
    return digitCount === 10
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const correo = formData.correo.trim()
    const celular = formData.celular.trim()

    if (!correo && !celular) {
      setError('Ingresa al menos un medio de contacto: correo o celular')
      return
    }

    if (correo && !validateEmail(correo)) {
      setError('')
      setErrorCorreo('Ingresa un correo válido (ej. nombre@correo.com)')
      return
    }

    if (celular && !validateCelular(celular)) {
      setError('')
      setErrorCelular('Ingresa un número válido de 10 dígitos (ej. 664 123 4567)')
      return
    }

    setError('')
    setErrorCorreo('')
    setErrorCelular('')
    setEnviado(true)
    setTimeout(() => {
      setEnviado(false)
      setFormData({ nombre: '', correo: '', celular: '', servicio: '', mensaje: '' })
    }, 3000)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    const formattedValue =
      name === 'celular'
        ? value.replace(/[^0-9\s+]/g, '')
        : value

    setFormData(prev => ({
      ...prev,
      [name]: formattedValue,
    }))

    if (error) {
      setError('')
    }
  }

  const handleBlurCorreo = () => {
    if (formData.correo.trim() && !validateEmail(formData.correo)) {
      setErrorCorreo('Ingresa un correo válido (ej. nombre@correo.com)')
    } else {
      setErrorCorreo('')
    }
  }

  const handleBlurCelular = () => {
    if (formData.celular.trim() && !validateCelular(formData.celular)) {
      setErrorCelular('Ingresa un número válido de 10 dígitos (ej. 664 123 4567)')
    } else {
      setErrorCelular('')
    }
  }

  return (
    <section id="contacto" className="relative py-32 overflow-hidden bg-card">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>
      
      <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs tracking-[0.2em] mb-6">
            CONTACTO
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mb-2">
            Hablemos de
          </h2>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light italic bg-gradient-to-r from-accent to-pink-400 bg-clip-text text-transparent">
            tu proyecto
          </h2>
          <p className="text-muted-foreground mt-6">
            Cuentanos que necesitas. Respondemos en menos de 24 horas.
          </p>
        </div>
        
        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8" noValidate>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Nombre */}
            <div className="space-y-2">
              <label htmlFor="nombre" className="text-xs tracking-[0.2em] text-muted-foreground">
                NOMBRE
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                placeholder="Tu nombre"
                required
                className="w-full bg-slate-800/70 border border-white/20 rounded-2xl px-4 py-4 text-foreground placeholder:text-white/40 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-300"
              />
            </div>
            
            {/* Correo y Celular */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label htmlFor="correo" className="text-xs tracking-[0.2em] text-muted-foreground">
                  CORREO
                </label>
                <input
                  type="email"
                  id="correo"
                  name="correo"
                  value={formData.correo}
                  onChange={handleChange}
                  onBlur={handleBlurCorreo}
                  placeholder="tu@correo.com"
                  className={`w-full bg-slate-800/70 rounded-2xl px-4 py-4 text-foreground placeholder:text-white/40 focus:outline-none transition-all duration-300 ${
                    errorCorreo
                      ? 'border border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                      : formData.correo && validateEmail(formData.correo)
                        ? 'border border-green-500/30 focus:border-accent focus:ring-2 focus:ring-accent/20'
                        : 'border border-white/20 focus:border-accent focus:ring-2 focus:ring-accent/20'
                  }`}
                />
                {errorCorreo && (
                  <p className="text-sm text-rose-400 tracking-[0.05em]">{errorCorreo}</p>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="celular" className="text-xs tracking-[0.2em] text-muted-foreground">
                  CELULAR
                </label>
                <input
                  type="tel"
                  id="celular"
                  name="celular"
                  value={formData.celular}
                  onChange={handleChange}
                  onBlur={handleBlurCelular}
                  placeholder="ej. 664 123 4567"
                  className={`w-full bg-slate-800/70 rounded-2xl px-4 py-4 text-foreground placeholder:text-white/40 focus:outline-none transition-all duration-300 ${
                    errorCelular
                      ? 'border border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                      : formData.celular && validateCelular(formData.celular)
                        ? 'border border-green-500/30 focus:border-accent focus:ring-2 focus:ring-accent/20'
                        : 'border border-white/20 focus:border-accent focus:ring-2 focus:ring-accent/20'
                  }`}
                />
                {errorCelular && (
                  <p className="text-sm text-rose-400 tracking-[0.05em]">{errorCelular}</p>
                )}
              </div>
            </div>
            {error && (
              <div className="md:col-span-2">
                <p className="text-sm text-rose-400 tracking-[0.05em]">{error}</p>
              </div>
            )}
          </div>
          
          {/* Servicio */}
          <div className="space-y-2">
            <label htmlFor="servicio" className="text-xs tracking-[0.2em] text-muted-foreground">
              SERVICIO DE INTERES
            </label>
            <select
              id="servicio"
              name="servicio"
              value={formData.servicio}
              onChange={handleChange}
              required
              className="w-full bg-slate-800/70 border border-white/20 rounded-2xl px-4 py-4 pr-10 text-foreground focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-300 cursor-pointer appearance-none"
              style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%239ca3af'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right center', backgroundSize: '20px' }}
            >
              {serviciosOptions.map(option => (
                <option key={option.value} value={option.value} className="bg-card text-foreground">
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          
          {/* Mensaje */}
          <div className="space-y-2">
            <label htmlFor="mensaje" className="text-xs tracking-[0.2em] text-muted-foreground">
              MENSAJE
            </label>
            <textarea
              id="mensaje"
              name="mensaje"
              value={formData.mensaje}
              onChange={handleChange}
              placeholder="Cuentanos sobre tu negocio y lo que necesitas..."
              rows={4}
              required
              className="w-full bg-slate-800/70 border border-white/20 rounded-2xl px-4 py-4 text-foreground placeholder:text-white/40 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-300 resize-none"
            />
          </div>
          
          {/* Submit Button */}
          <button
            type="submit"
            disabled={enviado}
            className={`w-full md:w-auto px-10 py-4 rounded-full text-sm tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-3 ${
              enviado
                ? 'bg-emerald-500 text-white'
                : 'bg-gradient-to-r from-accent to-pink-500 text-white hover:opacity-90 hover:scale-105'
            }`}
          >
            {enviado ? (
              <>
                <CheckCircle className="w-5 h-5" />
                MENSAJE ENVIADO
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                ENVIAR MENSAJE
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  )
}

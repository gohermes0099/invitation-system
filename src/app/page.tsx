import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Calendar, QrCode, Users, Sparkles, ArrowRight, Check } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="container-custom flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <QrCode className="w-5 h-5 text-white" />
            </div>
            <span className="font-display text-xl font-semibold">InviteFlow</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Iniciar sesión</Button>
            </Link>
            <Link href="/register">
              <Button>Crear cuenta gratis</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="container-custom text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full text-accent text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            El futuro de las invitaciones
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-bold text-primary mb-6 max-w-4xl mx-auto leading-tight">
            Invitaciones que{' '}
            <span className="text-accent">impresionan</span>
            {' '}y confirman al instante
          </h1>
          <p className="text-xl text-secondary max-w-2xl mx-auto mb-10">
            Crea invitaciones digitales stunning en minutos. Genera códigos QR únicos 
            para cada invitado y haz check-in instantáneo el día de tu evento.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register">
              <Button size="lg" className="text-lg px-8">
                Empezar gratis
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="#features">
              <Button variant="secondary" size="lg" className="text-lg px-8">
                Ver demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Preview Mock */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-background">
        <div className="container-custom">
          <div className="relative mx-auto max-w-4xl">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              <div className="h-8 bg-slate-100 flex items-center gap-2 px-4">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="template-classic p-12 text-white text-center">
                <p className="text-sm uppercase tracking-widest mb-4 opacity-70">You're Invited</p>
                <h2 className="font-display text-4xl font-bold mb-6">Boda de Ana & Carlos</h2>
                <p className="text-xl mb-8">Sábado, 15 de Junio 2025 • 18:00</p>
                <p className="text-lg opacity-80">Hacienda Los Angeles, Valle de Bravo</p>
                <div className="mt-8">
                  <div className="inline-block bg-white/20 backdrop-blur px-6 py-3 rounded-lg">
                    <p className="text-sm mb-1">Escanea tu código QR</p>
                    <div className="w-24 h-24 bg-white rounded-lg mx-auto" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="section">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-primary mb-4">
              Todo lo que necesitas
            </h2>
            <p className="text-xl text-secondary max-w-2xl mx-auto">
              Desde la creación hasta el check-in, tenemos todo cubierto.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card p-8 text-center">
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                <Calendar className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3">
                Creá en minutos
              </h3>
              <p className="text-secondary">
                Elige un diseño, completa los detalles y tu invitación está lista. 
                Sin complicaciones, sin esperar días.
              </p>
            </div>

            <div className="card p-8 text-center">
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                <QrCode className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3">
                QR único por invitado
              </h3>
              <p className="text-secondary">
                Cada invitado recibe su propio código QR. 
                Sabrás exactamente quién confirmó y quién llegó.
              </p>
            </div>

            <div className="card p-8 text-center">
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                <Users className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3">
                Check-in instantáneo
              </h3>
              <p className="text-secondary">
                El día del evento, escanea QR y confirma asistencia 
                en segundos. Sin hojas, sin excel, sin caos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Templates */}
      <section className="section bg-slate-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-primary mb-4">
              Diseños para cada estilo
            </h2>
            <p className="text-xl text-secondary">
              6 plantillas diseñadas profesionalmente. Elige la que mejor represente tu evento.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Clásico', style: 'template-classic', desc: 'Elegancia atemporal' },
              { name: 'Moderno', style: 'template-modern', desc: 'Diseño minimalista' },
              { name: 'Floral', style: 'template-floral', desc: 'Romántico y suave' },
              { name: 'Minimalista', style: 'template-minimal', desc: 'Less is more' },
              { name: 'Audaz', style: 'template-bold', desc: 'Colores vibrantes' },
              { name: 'Elegante', style: 'template-elegant', desc: 'Lujo y sofisticación' },
            ].map((template) => (
              <div key={template.name} className="group cursor-pointer">
                <div className={`${template.style} h-48 rounded-xl mb-3 flex items-center justify-center transition-transform group-hover:scale-[1.02]`}>
                  <span className="text-white font-display text-2xl font-semibold">
                    {template.name}
                  </span>
                </div>
                <p className="font-medium text-primary">{template.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-primary mb-4">
              Simple y transparente
            </h2>
            <p className="text-xl text-secondary">
              Empieza gratis. Actualiza cuando lo necesites.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free */}
            <div className="card p-8">
              <h3 className="font-display text-xl font-semibold mb-2">Gratis</h3>
              <p className="text-4xl font-bold text-primary mb-6">$0<span className="text-lg text-secondary font-normal">/mes</span></p>
              <ul className="space-y-3 mb-8">
                {['3 eventos', '5 invitados por evento', '2 diseños básicos', 'QR básico'].map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-secondary">
                    <Check className="w-5 h-5 text-success" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button variant="secondary" className="w-full">Empezar gratis</Button>
            </div>

            {/* Pro */}
            <div className="card p-8 border-accent border-2 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-white text-sm font-medium rounded-full">
                Popular
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">Pro</h3>
              <p className="text-4xl font-bold text-primary mb-6">$9.99<span className="text-lg text-secondary font-normal">/mes</span></p>
              <ul className="space-y-3 mb-8">
                {['20 eventos', '100 invitados por evento', '6 diseños premium', 'QR con logo', 'Importar CSV', 'Estadísticas'].map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-secondary">
                    <Check className="w-5 h-5 text-success" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button className="w-full">Elegir Pro</Button>
            </div>

            {/* Enterprise */}
            <div className="card p-8">
              <h3 className="font-display text-xl font-semibold mb-2">Enterprise</h3>
              <p className="text-4xl font-bold text-primary mb-6">$29.99<span className="text-lg text-secondary font-normal">/mes</span></p>
              <ul className="space-y-3 mb-8">
                {['Eventos ilimitados', 'Invitados ilimitados', 'Todo lo de Pro', 'Dominio custom', 'Soporte prioritario'].map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-secondary">
                    <Check className="w-5 h-5 text-success" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button variant="secondary" className="w-full">Contactar</Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-accent">
        <div className="container-custom text-center">
          <h2 className="font-display text-4xl font-bold text-white mb-4">
            Listo para impresionar a tus invitados?
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Crea tu primera invitación gratis en menos de 5 minutos.
          </p>
          <Link href="/register">
            <Button size="lg" variant="secondary" className="text-lg px-8 bg-white text-accent hover:bg-white/90">
              Crear mi primera invitación
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-200">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <QrCode className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-xl font-semibold">InviteFlow</span>
            </div>
            <p className="text-secondary text-sm">
              © 2025 InviteFlow. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

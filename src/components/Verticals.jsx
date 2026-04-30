import { motion } from 'framer-motion'
import { Car, Briefcase, Bike, Package, Truck, Plane } from 'lucide-react'

const verticals = [
  { icon: Car,       title: 'Taxi tradicional',     body: 'Cooperativas, lineas de taxi y servicios de radio-taxi que quieren saltar al digital.' },
  { icon: Briefcase, title: 'Traslado ejecutivo',   body: 'Servicios VIP, transfers de hoteles y traslados corporativos con flota propia.' },
  { icon: Bike,      title: 'Motorizados',          body: 'Mototaxis y delivery rapido en zonas urbanas con alta densidad.' },
  { icon: Package,   title: 'Mensajeria',           body: 'Envios door-to-door, paqueteria y gestion de encomiendas.' },
  { icon: Truck,     title: 'Carga y mudanzas',     body: 'Camiones, carga liviana, mudanzas y logistica de ultima milla.' },
  { icon: Plane,     title: 'Transfers turisticos', body: 'Aeropuerto, hoteles y rutas turisticas con pago en multiple moneda.' }
]

export default function Verticals() {
  return (
    <section id="verticales" className="relative py-20">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-wb-glow">Verticales</span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold tracking-tight text-wb-text">
            Una plataforma, <span className="gradient-text">muchos negocios</span>
          </h2>
          <p className="mt-4 text-wb-muted text-lg">
            RideStack es lo bastante flexible para adaptarse a cualquier modelo de transporte.
            La misma base, configurada para cada operacion.
          </p>
        </motion.div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {verticals.map((v, i) => (
            <motion.article
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="card p-6 group"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-wb-primary/15 to-wb-electric/15 ring-1 ring-wb-primary/30">
                <v.icon className="h-6 w-6 text-wb-primary" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-wb-text">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-wb-muted">{v.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

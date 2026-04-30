import { motion } from 'framer-motion'
import { Check, Zap, Rocket, Crown, ArrowRight } from 'lucide-react'

const plans = [
  {
    id: 'starter',
    icon: Zap,
    name: 'Starter',
    tag: 'Para arrancar',
    price: '$2,500',
    unit: 'pago unico',
    accent: 'border-white/10',
    features: [
      'App iOS + Android (nativa)',
      'Login, mapa y solicitud de viaje',
      'Tarifas configurables',
      'Pagos: efectivo + 1 metodo digital',
      'Publicacion en App Store + Play',
      'Personalizacion de marca basica',
      '3 meses de soporte'
    ]
  },
  {
    id: 'pro',
    icon: Rocket,
    name: 'Pro',
    tag: 'El mas popular',
    price: '$4,900',
    unit: 'pago unico',
    accent: 'ring-2 ring-wb-primary shadow-glow scale-[1.02]',
    highlighted: true,
    features: [
      'Todo lo del plan Starter',
      'Panel admin web + app conductor',
      'Multiples metodos de pago digitales',
      'Rating bidireccional + boton SOS',
      'Notificaciones push personalizadas',
      'Multi-idioma y multi-moneda',
      'Analytics y reportes',
      '6 meses de soporte'
    ]
  },
  {
    id: 'enterprise',
    icon: Crown,
    name: 'Enterprise',
    tag: 'Para escalar',
    price: 'A medida',
    unit: 'cotizar segun alcance',
    accent: 'border-wb-amber/40',
    features: [
      'Todo lo del plan Pro',
      'Programa de referidos y cupones',
      'Tarifas dinamicas y zonas avanzadas',
      'Integraciones con tu ERP/CRM',
      'Multi-ciudad y multi-empresa',
      'Dashboard BI completo',
      'SLA dedicado · Soporte prioritario',
      '12 meses de soporte y mejoras'
    ]
  }
]

export default function Pricing() {
  return (
    <section id="planes" className="relative py-20">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-wb-glow">Inversion</span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold tracking-tight">
            Planes <span className="gradient-text">claros y honestos</span>
          </h2>
          <p className="mt-4 text-wb-cream/70 text-lg">
            Tres rutas para llevar tu operacion al movil. Todos incluyen diseno UI/UX,
            desarrollo nativo, pruebas y publicacion en las tiendas oficiales.
          </p>
        </motion.div>

        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {plans.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative rounded-2xl bg-wb-dark/60 backdrop-blur p-6 md:p-7 flex flex-col ${p.accent} ${!p.highlighted ? 'border border-white/10' : ''}`}
            >
              {p.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-wb-primary px-4 py-1 text-xs font-bold uppercase tracking-widest text-wb-cream shadow-glow">
                  Mas popular
                </span>
              )}

              <div className="flex items-center gap-3">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${p.highlighted ? 'bg-wb-primary text-wb-cream' : 'bg-wb-primary/15 text-wb-glow ring-1 ring-wb-primary/30'}`}>
                  <p.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-wb-cream">{p.name}</h3>
                  <p className="text-xs text-wb-cream/60">{p.tag}</p>
                </div>
              </div>

              <div className="mt-6">
                <p className="font-display text-4xl font-bold text-wb-cream">{p.price}</p>
                <p className="text-xs text-wb-cream/60">{p.unit}</p>
              </div>

              <ul className="mt-6 space-y-3 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-wb-cream/85">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-wb-electric" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/584121510662?text=Hola%20Web%20Bonding%2C%20quiero%20cotizar%20el%20plan%20${p.name}%20de%20RideStack.`}
                target="_blank"
                rel="noreferrer"
                className={`mt-7 inline-flex items-center justify-center gap-2 rounded-full py-3 font-semibold transition-all ${
                  p.highlighted
                    ? 'bg-wb-amber text-wb-deep shadow-[0_0_30px_rgba(245,158,11,0.5)] hover:shadow-[0_0_50px_rgba(245,158,11,0.7)] hover:scale-105'
                    : 'border border-wb-primary/40 text-wb-glow hover:bg-wb-primary/10'
                }`}
              >
                Cotizar {p.name} <ArrowRight className="h-4 w-4" />
              </a>
            </motion.article>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-wb-cream/50">
          Pago 50% al firmar contrato, 50% al publicar en tiendas. Contrato con alcance, entregables y cronograma detallado.
        </p>
      </div>
    </section>
  )
}

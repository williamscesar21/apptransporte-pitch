import { motion } from 'framer-motion'
import { Check, Crown, ArrowRight, Sparkles, Wrench, Server, ShieldCheck, RefreshCw } from 'lucide-react'

const setupFeatures = [
  'App nativa iOS + Android (una sola base)',
  'Login, mapa en vivo y solicitud de viaje',
  'Tarifas configurables y rutas optimizadas',
  'Pagos: efectivo, transferencias, billeteras y tarjetas',
  'Panel administrador web con metricas en vivo',
  'App dedicada para conductores afiliados',
  'Notificaciones push personalizadas',
  'Rating bidireccional + boton SOS',
  'Programa de referidos y cupones',
  'Multi-idioma y multi-moneda',
  'Publicacion en App Store y Google Play',
  'Diseno UI/UX 100% personalizado a tu marca',
  'Capacitacion para tu equipo',
  '1 mes de soporte post-lanzamiento incluido'
]

const maintenanceFeatures = [
  { icon: Server,      text: 'Hosting y servidores en la nube' },
  { icon: RefreshCw,   text: 'Actualizaciones de iOS/Android' },
  { icon: ShieldCheck, text: 'Seguridad, backups y monitoreo 24/7' },
  { icon: Wrench,      text: 'Soporte tecnico y correccion de bugs' }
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
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold tracking-tight text-wb-text">
            Una propuesta. <span className="gradient-text">Todo incluido.</span>
          </h2>
          <p className="mt-4 text-wb-muted text-lg">
            Sin letras chicas, sin planes confusos, sin sorpresas. Un solo paquete con toda
            la app, el panel administrador y el acompanamiento que tu operacion necesita
            para salir al aire.
          </p>
        </motion.div>

        {/* Plan principal */}
        <motion.article
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7 }}
          className="relative mt-14 mx-auto max-w-4xl rounded-3xl bg-white p-8 md:p-12 ring-2 ring-wb-primary shadow-glow-lg overflow-hidden"
        >
          <div className="pointer-events-none absolute -top-40 -right-40 h-80 w-80 rounded-full bg-wb-primary/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-wb-electric/15 blur-3xl" />

          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-wb-primary text-white shadow-glow">
                  <Crown className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="font-display text-3xl font-bold text-wb-text">Plan Integral</h3>
                  <p className="text-xs text-wb-muted uppercase tracking-widest">Todo incluido · Pago unico</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-wb-amber/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-wb-amber ring-1 ring-wb-amber/40">
                <Sparkles className="h-3.5 w-3.5" />
                Oferta de lanzamiento
              </span>
            </div>

            <div className="mt-8 flex items-end gap-3">
              <p className="font-display text-7xl md:text-8xl font-bold gradient-text leading-none">$1,850</p>
              <p className="pb-2 text-sm text-wb-muted">USD<br />pago unico</p>
            </div>

            <ul className="mt-8 grid sm:grid-cols-2 gap-x-6 gap-y-3">
              {setupFeatures.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-wb-text">
                  <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-wb-primary/15 ring-1 ring-wb-primary/40">
                    <Check className="h-3 w-3 text-wb-primary" strokeWidth={3} />
                  </div>
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="https://wa.me/584121510662?text=Hola%20Web%20Bonding%2C%20quiero%20cerrar%20RideStack%20por%20%241%2C850%20%2B%20%24350%2Fmes."
                target="_blank"
                rel="noreferrer"
                className="btn-amber flex-1 sm:flex-none"
              >
                Cerrar propuesta <ArrowRight className="h-4 w-4" />
              </a>
              <p className="text-xs text-wb-muted">
                Entrega en 6 semanas · Contrato firmado con alcance y cronograma
              </p>
            </div>
          </div>
        </motion.article>

        {/* Mantenimiento mensual */}
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative mt-6 mx-auto max-w-4xl rounded-3xl bg-gradient-to-br from-wb-electric/5 via-white to-wb-glow/5 p-8 md:p-10 ring-1 ring-wb-electric/40 shadow-card"
        >
          <div className="grid md:grid-cols-[auto_1fr_auto] gap-6 items-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-wb-electric text-white shadow-[0_8px_30px_rgba(8,145,178,0.35)]">
              <Wrench className="h-7 w-7" />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-wb-electric">Mantenimiento mensual</p>
              <h3 className="mt-1 font-display text-2xl md:text-3xl font-bold text-wb-text">
                Tu app siempre al dia
              </h3>
              <p className="mt-2 text-sm text-wb-muted max-w-xl">
                Operacion, hosting, seguridad y mejoras continuas. Cubre todo lo necesario
                para que tu app siga funcionando sin interrupciones, mes a mes.
              </p>

              <ul className="mt-5 grid sm:grid-cols-2 gap-2.5">
                {maintenanceFeatures.map((m) => (
                  <li key={m.text} className="flex items-start gap-2 text-sm text-wb-text">
                    <m.icon className="mt-0.5 h-4 w-4 flex-shrink-0 text-wb-electric" />
                    <span>{m.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-right md:text-center">
              <p className="font-display text-5xl md:text-6xl font-bold text-wb-electric leading-none">$350</p>
              <p className="mt-1 text-xs text-wb-muted uppercase tracking-widest">USD / mes</p>
              <a
                href="https://wa.me/584121510662?text=Hola%20Web%20Bonding%2C%20quiero%20detalles%20del%20mantenimiento%20mensual%20de%20%24350."
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-wb-electric/40 bg-white px-5 py-2 text-sm font-semibold text-wb-electric hover:bg-wb-electric/5 transition"
              >
                Mas info <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </motion.article>

        <p className="mt-8 text-center text-xs text-wb-muted">
          Pago 50% al firmar contrato, 50% al publicar en tiendas. Mantenimiento mensual desde el primer mes post-lanzamiento.
        </p>
      </div>
    </section>
  )
}

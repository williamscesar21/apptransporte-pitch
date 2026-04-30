import { motion } from 'framer-motion'
import { MessageCircle, CalendarCheck, Mail } from 'lucide-react'

export default function CTA() {
  return (
    <section id="contacto" className="relative py-20">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-wb-primary via-wb-dark to-wb-deep p-8 md:p-14 ring-1 ring-wb-primary/40 shadow-[0_0_60px_rgba(99,102,241,0.30)]"
        >
          <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full border-2 border-wb-glow/20" />
          <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full border-2 border-wb-electric/30" />
          <div className="pointer-events-none absolute -bottom-40 -left-40 h-[480px] w-[480px] rounded-full bg-wb-glow/15 blur-3xl" />

          <div className="relative max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-wb-deep/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-wb-electric ring-1 ring-wb-electric/40">
              Listos para arrancar
            </span>
            <h2 className="mt-5 font-display text-4xl md:text-6xl font-bold tracking-tight text-wb-cream leading-[1.05]">
              Lleva tu operacion al siguiente nivel.<br />
              <span className="gradient-text">En 6 semanas.</span>
            </h2>
            <p className="mt-5 text-lg text-wb-cream/85">
              Conversemos sobre tu modelo de negocio y armamos una propuesta a la medida.
              Sin demos, sin compromisos: cotizacion clara y directa.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://wa.me/584121510662?text=Hola%20Web%20Bonding%2C%20quiero%20conversar%20sobre%20RideStack%20para%20mi%20empresa%20de%20transporte."
                target="_blank"
                rel="noreferrer"
                className="btn-amber"
                aria-label="Hablar por WhatsApp con Web Bonding"
              >
                <MessageCircle className="h-5 w-5" />
                Hablemos por WhatsApp
              </a>
              <a href="mailto:webbonding@rikoapp.com?subject=Cotizacion%20RideStack" className="btn-outline">
                <Mail className="h-5 w-5" />
                Enviar correo
              </a>
              <a href="mailto:webbonding@rikoapp.com?subject=Reunion%20RideStack" className="btn-outline">
                <CalendarCheck className="h-5 w-5" />
                Agendar reunion
              </a>
            </div>

            <p className="mt-6 text-xs text-wb-cream/60">
              Web Bonding C.A. · Acarigua-Araure, Portuguesa, Venezuela · RIF J-50804362-6
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

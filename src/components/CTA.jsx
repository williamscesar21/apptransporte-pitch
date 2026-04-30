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
          className="relative overflow-hidden rounded-3xl bg-cta-gradient p-8 md:p-14 shadow-glow-lg"
        >
          <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full border-2 border-white/15" />
          <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full border-2 border-white/20" />
          <div className="pointer-events-none absolute -bottom-40 -left-40 h-[480px] w-[480px] rounded-full bg-white/10 blur-3xl" />

          <div className="relative max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white ring-1 ring-white/30">
              Listos para arrancar
            </span>
            <h2 className="mt-5 font-display text-4xl md:text-6xl font-bold tracking-tight text-white leading-[1.05]">
              Lleva tu operacion al siguiente nivel.<br />
              <span className="text-wb-amber">En 6 semanas.</span>
            </h2>
            <p className="mt-5 text-lg text-white/90">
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
              <a
                href="mailto:webbonding@rikoapp.com?subject=Cotizacion%20RideStack"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-white/40 text-white font-semibold bg-white/10 hover:bg-white/20 transition-all duration-300"
              >
                <Mail className="h-5 w-5" />
                Enviar correo
              </a>
              <a
                href="mailto:webbonding@rikoapp.com?subject=Reunion%20RideStack"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-white/40 text-white font-semibold bg-white/10 hover:bg-white/20 transition-all duration-300"
              >
                <CalendarCheck className="h-5 w-5" />
                Agendar reunion
              </a>
            </div>

            <p className="mt-6 text-xs text-white/75">
              Web Bonding C.A. · Acarigua-Araure, Portuguesa, Venezuela · RIF J-50804362-6
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { Palette, Image, Globe2, Coins, Languages, Settings2 } from 'lucide-react'

const customizations = [
  { icon: Image,     title: 'Logo y nombre',     body: 'Tu marca completa en splash, navbar, app stores y notificaciones.' },
  { icon: Palette,   title: 'Colores y tipografia', body: 'Aplicamos tu sistema visual. La app se siente 100% tuya.' },
  { icon: Globe2,    title: 'Pais y zonas',      body: 'Define ciudades, mapas operativos y reglas de geo-fencing.' },
  { icon: Coins,     title: 'Monedas y pagos',   body: 'USD, Bs, COP, MXN, PEN... y los metodos de pago que prefieras.' },
  { icon: Languages, title: 'Idiomas',           body: 'Espanol, ingles y los que necesites — el copy es editable.' },
  { icon: Settings2, title: 'Reglas de negocio', body: 'Comisiones, tarifas dinamicas, recargos nocturnos, propinas.' }
]

export default function WhiteLabel() {
  return (
    <section className="relative py-20">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-wb-glow">White-label</span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold tracking-tight">
            La app es <span className="gradient-text">tuya</span>, no nuestra.
          </h2>
          <p className="mt-4 text-wb-cream/70 text-lg">
            RideStack es la base. Tu marca, tus reglas, tu mercado. Personalizamos cada
            aspecto para que parezca disenada exclusivamente para tu empresa.
          </p>
        </motion.div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {customizations.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="glass-card p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-wb-electric/20 to-wb-glow/20 ring-1 ring-wb-electric/40">
                <c.icon className="h-6 w-6 text-wb-electric" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-wb-cream">{c.title}</h3>
              <p className="mt-2 text-sm text-wb-cream/70">{c.body}</p>
            </motion.div>
          ))}
        </div>

        {/* Brand swatches preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 glass-card p-6 md:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <p className="text-xs uppercase tracking-widest text-wb-glow/80">Vista previa de marca</p>
              <p className="mt-1 font-display text-xl font-bold text-wb-cream">
                Tu paleta. Tus tipografias. Tu nombre.
              </p>
            </div>
            <div className="flex items-center gap-2">
              {['#6366F1', '#06B6D4', '#A78BFA', '#F59E0B', '#10B981', '#EF4444'].map((color) => (
                <div
                  key={color}
                  className="h-10 w-10 rounded-xl ring-2 ring-white/10 transition hover:scale-110"
                  style={{ background: color }}
                  title={color}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

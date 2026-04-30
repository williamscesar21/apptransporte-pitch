import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import { useRef, useState } from 'react'
import { Rocket, Clock, Smartphone, Layers, ArrowRight, Play } from 'lucide-react'
import PhoneMockup from './PhoneMockup.jsx'

const badges = [
  { icon: Rocket,     label: '6 semanas listo'   },
  { icon: Clock,      label: 'Operacion 24/7'    },
  { icon: Smartphone, label: 'iOS + Android'     },
  { icon: Layers,     label: 'White-label total' }
]

// Two parallel cycles — offset so the two phones always show different screens.
const iosCycle     = ['map',     'request', 'tariffs', 'history', 'driver',  'login']
const androidCycle = ['request', 'tariffs', 'history', 'driver',  'login',   'map']

export default function Hero() {
  const ref = useRef(null)
  // Track scroll progress as the hero passes by — same MotionValue drives
  // both the parallax y-offsets AND the cycling of the phone screens.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -80])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -140])

  // Cycle the 6 screens across the visible hero scroll (~one screen change
  // every ~17vh of scroll). The two phones stay one step apart.
  const [iosScreen,     setIosScreen]     = useState(iosCycle[0])
  const [androidScreen, setAndroidScreen] = useState(androidCycle[0])

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      Math.max(Math.floor(latest * iosCycle.length), 0),
      iosCycle.length - 1
    )
    const next        = iosCycle[idx]
    const nextAndroid = androidCycle[idx]
    setIosScreen((prev)     => (prev === next        ? prev : next))
    setAndroidScreen((prev) => (prev === nextAndroid ? prev : nextAndroid))
  })

  return (
    <section id="top" ref={ref} className="relative min-h-screen flex items-center pt-28 pb-12 overflow-hidden">
      {/* Mesh gradient backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-mesh-light" />
        <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-wb-primary/15 blur-[120px]" />
      </div>

      <Particles />

      <div className="section-container relative z-10 grid lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-7"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white/80 backdrop-blur px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-wb-glow ring-1 ring-wb-primary/30 shadow-card">
            <span className="h-2 w-2 rounded-full bg-wb-primary animate-pulse" />
            Producto Web Bonding · 2026
          </span>

          <h1 className="mt-5 font-display text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] text-wb-text">
            Lanza tu <span className="gradient-text">app de transporte</span>
            <br />
            en 6 semanas.
          </h1>

          <p className="mt-6 max-w-xl text-lg text-wb-muted leading-relaxed">
            <strong className="text-wb-primary">RideStack</strong> es la plataforma llave en mano de
            Web Bonding: app nativa iOS + Android, panel administrador y app de conductor —
            todo personalizable con tu marca. Lista para taxi, traslados, motorizados,
            mensajeria o delivery.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#planes" className="btn-amber">
              Ver planes <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#producto" className="btn-outline">
              <Play className="h-4 w-4" /> Ver producto
            </a>
          </div>

          <ul className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl">
            {badges.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="card flex flex-col items-start gap-2 p-3"
              >
                <Icon className="h-5 w-5 text-wb-primary" />
                <span className="text-xs text-wb-muted font-medium">{label}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="lg:col-span-5 flex justify-center items-center">
          <div className="relative h-[580px] w-full max-w-md">
            <motion.div
              style={{ y: y1 }}
              initial={{ opacity: 0, x: 40, rotate: -8 }}
              animate={{ opacity: 1, x: 0, rotate: -6 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="absolute left-0 top-10 z-10"
            >
              <PhoneMockup variant="android" screen={androidScreen} brand="Tu Marca" />
            </motion.div>

            <motion.div
              style={{ y: y2 }}
              initial={{ opacity: 0, x: -40, rotate: 10 }}
              animate={{ opacity: 1, x: 0, rotate: 6 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="absolute right-0 top-0 z-20"
            >
              <PhoneMockup variant="ios" screen={iosScreen} brand="Tu Marca" />
            </motion.div>

            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 h-20 w-64 rounded-full bg-wb-primary/40 blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  )
}

function Particles() {
  const dots = Array.from({ length: 18 })
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {dots.map((_, i) => {
        const size = 2 + (i % 4)
        const left = (i * 53) % 100
        const top  = (i * 37) % 100
        const dur  = 5 + (i % 6)
        const color = i % 2 === 0 ? 'bg-wb-glow/50' : 'bg-wb-primary/50'
        return (
          <motion.span
            key={i}
            className={`absolute rounded-full ${color}`}
            style={{ left: `${left}%`, top: `${top}%`, width: size, height: size }}
            animate={{ y: [0, -30, 0], opacity: [0.2, 0.7, 0.2] }}
            transition={{ duration: dur, repeat: Infinity, delay: (i * 0.3) % 3 }}
          />
        )
      })}
    </div>
  )
}

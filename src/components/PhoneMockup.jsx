import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Search, CreditCard, Star, Shield, Send } from 'lucide-react'

/**
 * Generic transport-app phone mockup.
 * variant = "ios" | "android"
 * screen = "map" | "request" | "tariffs" | "history" | "login" | "driver"
 *
 * Smooth crossfade between screens when `screen` changes (driven by scroll
 * or tabs). The Screen layer is absolutely positioned so multiple screens
 * can stack briefly during the transition without breaking layout.
 */
export default function PhoneMockup({ variant = 'ios', screen = 'map', className = '', brand = 'Tu Marca' }) {
  const isIOS = variant === 'ios'
  return (
    <div className={`relative ${className}`}>
      <div className="relative mx-auto w-[260px] h-[540px] rounded-[44px] bg-gradient-to-b from-zinc-900 to-black p-2 shadow-2xl ring-1 ring-white/10">
        <div className="absolute -right-0.5 top-32 h-16 w-1 rounded-l-sm bg-zinc-700" />
        <div className="absolute -left-0.5 top-24 h-10 w-1 rounded-r-sm bg-zinc-700" />
        <div className="absolute -left-0.5 top-40 h-16 w-1 rounded-r-sm bg-zinc-700" />

        <div className="relative h-full w-full overflow-hidden rounded-[36px] bg-wb-deep">
          {/* Animated screen layer (crossfade on screen change) */}
          <AnimatePresence initial={false}>
            <motion.div
              key={screen}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: 'easeInOut' }}
              className="absolute inset-0"
            >
              <Screen screen={screen} brand={brand} />
            </motion.div>
          </AnimatePresence>

          {/* Notch / punch hole (above screen) */}
          {isIOS ? (
            <div className="absolute left-1/2 top-2 z-20 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
          ) : (
            <div className="absolute left-1/2 top-3 z-20 h-3 w-3 -translate-x-1/2 rounded-full bg-black" />
          )}

          {/* Status bar (renders above screen via z-30) */}
          <div className="relative z-30 flex items-center justify-between px-5 pt-3 text-[10px] text-wb-cream/80">
            <span>{isIOS ? '9:41' : '12:30'}</span>
            <span className="flex gap-1">
              <span>●●●●</span>
              <span>◐</span>
              <span>▮▮</span>
            </span>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-wb-dark/80 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-wb-glow ring-1 ring-wb-primary/40">
        {isIOS ? 'iOS' : 'Android'}
      </div>
    </div>
  )
}

function Screen({ screen, brand }) {
  if (screen === 'login')   return <LoginScreen brand={brand} />
  if (screen === 'request') return <RequestScreen />
  if (screen === 'tariffs') return <TariffsScreen />
  if (screen === 'history') return <HistoryScreen />
  if (screen === 'driver')  return <DriverScreen />
  return <MapScreen />
}

function MapScreen() {
  return (
    <div className="relative h-full w-full pt-6">
      <div className="absolute inset-0">
        <svg viewBox="0 0 260 540" className="h-full w-full">
          <rect width="260" height="540" fill="#1A2238" />
          <path d="M0 120 L260 180" stroke="#2a3556" strokeWidth="12" />
          <path d="M0 300 L260 260" stroke="#2a3556" strokeWidth="10" />
          <path d="M140 0 L100 540" stroke="#2a3556" strokeWidth="10" />
          <path d="M30 0 L60 540" stroke="#2a3556" strokeWidth="6" />
          <rect x="20"  y="30"  width="60" height="50" fill="#202b48" rx="3" />
          <rect x="160" y="80"  width="70" height="55" fill="#202b48" rx="3" />
          <rect x="30"  y="200" width="50" height="60" fill="#202b48" rx="3" />
          <rect x="170" y="320" width="60" height="50" fill="#202b48" rx="3" />
          <rect x="40"  y="400" width="60" height="60" fill="#202b48" rx="3" />
          <path d="M60 460 Q120 350 160 260 T220 100" stroke="#06B6D4" strokeWidth="3" fill="none" strokeDasharray="6 4" />
          <circle cx="220" cy="100" r="7" fill="#6366F1" />
          <circle cx="220" cy="100" r="14" fill="#6366F1" opacity="0.30">
            <animate attributeName="r" from="7" to="20" dur="1.6s" repeatCount="indefinite" />
            <animate attributeName="opacity" from="0.5" to="0" dur="1.6s" repeatCount="indefinite" />
          </circle>
          <circle cx="60" cy="460" r="6" fill="#F59E0B" />
        </svg>
      </div>

      <div className="absolute left-4 right-4 top-12 z-10 flex items-center gap-2 rounded-xl bg-black/70 backdrop-blur px-3 py-2 ring-1 ring-wb-primary/40">
        <Search className="h-4 w-4 text-wb-glow" />
        <span className="text-[11px] text-wb-cream/90">A donde vas hoy?</span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-10 rounded-t-3xl bg-wb-deep/95 backdrop-blur p-4 ring-1 ring-wb-primary/25">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/20" />
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-wb-primary/20">
            <MapPin className="h-5 w-5 text-wb-glow" />
          </div>
          <div className="flex-1">
            <p className="text-[11px] text-wb-cream/70">Tu conductor llega en</p>
            <p className="text-lg font-bold text-wb-cream">3 min</p>
          </div>
          <button className="rounded-full bg-wb-primary px-3 py-1.5 text-[11px] font-semibold text-wb-cream">
            Ver ruta
          </button>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-wb-dark/70 p-2">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-wb-primary to-wb-electric" />
          <div className="flex-1">
            <p className="text-[11px] font-semibold text-wb-cream">Carlos R.</p>
            <p className="text-[10px] text-wb-cream/60">Toyota Corolla · ABC-123</p>
          </div>
          <div className="flex items-center gap-1 text-[11px] text-wb-amber">
            <Star className="h-3 w-3 fill-current" /> 4.9
          </div>
        </div>
      </div>
    </div>
  )
}

function RequestScreen() {
  return (
    <div className="h-full w-full px-4 pt-6 pb-4">
      <p className="text-[11px] uppercase tracking-widest text-wb-glow/80">Solicitar viaje</p>
      <h3 className="mt-1 font-display text-xl font-bold text-wb-cream">A donde vamos?</h3>

      <div className="mt-4 space-y-2">
        <div className="flex items-center gap-2 rounded-xl bg-wb-dark/70 p-3 ring-1 ring-wb-primary/25">
          <div className="h-2 w-2 rounded-full bg-wb-primary" />
          <span className="text-[11px] text-wb-cream/90">Av. Principal #123</span>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-wb-dark/70 p-3 ring-1 ring-wb-amber/30">
          <div className="h-2 w-2 rounded-full bg-wb-amber" />
          <span className="text-[11px] text-wb-cream/90">Centro Comercial Norte</span>
        </div>
      </div>

      <p className="mt-5 text-[11px] uppercase tracking-widest text-wb-cream/60">Tipo de viaje</p>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {['Economico', 'Estandar', 'VIP'].map((t, i) => (
          <div
            key={t}
            className={`rounded-xl p-3 text-center text-[11px] ring-1 ${
              i === 1 ? 'bg-wb-primary/20 ring-wb-primary text-wb-cream' : 'bg-wb-dark/60 ring-white/10 text-wb-cream/70'
            }`}
          >
            <p className="font-semibold">{t}</p>
            <p className="mt-1 text-wb-glow">${i === 0 ? '3' : i === 1 ? '5' : '9'}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-xl bg-wb-dark/70 p-3">
        <p className="text-[10px] text-wb-cream/60">Pago</p>
        <div className="mt-1 flex items-center justify-between">
          <span className="flex items-center gap-2 text-[12px] text-wb-cream">
            <CreditCard className="h-4 w-4 text-wb-glow" /> Tarjeta · ****4242
          </span>
          <span className="text-[11px] text-wb-glow">Cambiar</span>
        </div>
      </div>

      <button className="mt-6 w-full rounded-full bg-wb-primary py-3 font-semibold text-wb-cream shadow-glow">
        Confirmar viaje
      </button>
    </div>
  )
}

function TariffsScreen() {
  const rows = [
    ['Centro → Norte',     '$4', '12 min'],
    ['Centro → Sur',       '$5', '15 min'],
    ['Dentro de la zona',  '$3', '8 min'],
    ['Servicio nocturno',  '$6', '+20%'],
    ['Equipaje extra',     '+$1', '—']
  ]
  return (
    <div className="h-full w-full px-4 pt-6">
      <p className="text-[11px] uppercase tracking-widest text-wb-glow/80">Tarifas oficiales</p>
      <h3 className="mt-1 font-display text-xl font-bold text-wb-cream">Transparencia total</h3>
      <div className="mt-4 space-y-2">
        {rows.map(([r, p, t]) => (
          <div key={r} className="flex items-center justify-between rounded-xl bg-wb-dark/70 p-3 ring-1 ring-white/5">
            <div>
              <p className="text-[11px] font-semibold text-wb-cream">{r}</p>
              <p className="text-[10px] text-wb-cream/60">{t}</p>
            </div>
            <span className="font-display text-sm font-bold text-wb-glow">{p}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-xl bg-wb-primary/10 p-3 ring-1 ring-wb-primary/30">
        <p className="text-[10px] text-wb-cream">
          ✓ Sin sorpresas. Tarifa calculada al confirmar.
        </p>
      </div>
    </div>
  )
}

function HistoryScreen() {
  const trips = [
    { d: 'Hoy 14:23',    from: 'Casa',         to: 'Centro Comercial',  p: '$4', ok: true },
    { d: 'Ayer 18:45',   from: 'Oficina',      to: 'Aeropuerto',         p: '$8', ok: true },
    { d: 'Lunes 09:10',  from: 'Hotel',        to: 'Reunion',            p: '$4', ok: true },
    { d: '24 abr 20:00', from: 'Restaurante',  to: 'Casa',               p: '$6', ok: true }
  ]
  return (
    <div className="h-full w-full px-4 pt-6">
      <p className="text-[11px] uppercase tracking-widest text-wb-glow/80">Historial</p>
      <h3 className="mt-1 font-display text-xl font-bold text-wb-cream">Tus viajes</h3>
      <div className="mt-4 space-y-2">
        {trips.map((t, i) => (
          <div key={i} className="rounded-xl bg-wb-dark/70 p-3 ring-1 ring-white/5">
            <div className="flex items-center justify-between">
              <p className="text-[10px] text-wb-cream/60">{t.d}</p>
              <span className="text-[10px] text-wb-glow">✓ Completado</span>
            </div>
            <p className="mt-1 text-[11px] font-semibold text-wb-cream">
              {t.from} <span className="text-wb-glow">→</span> {t.to}
            </p>
            <div className="mt-1 flex items-center justify-between">
              <div className="flex items-center gap-1 text-wb-amber">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="h-2.5 w-2.5 fill-current" />
                ))}
              </div>
              <span className="font-display text-sm font-bold text-wb-glow">{t.p}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function LoginScreen({ brand = 'Tu Marca' }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-between px-6 pt-14 pb-10">
      <div className="mt-6 flex flex-col items-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-wb-primary via-wb-glow to-wb-electric shadow-glow">
          <Shield className="h-10 w-10 text-wb-cream" strokeWidth={2.5} />
        </div>
        <h3 className="mt-5 text-center font-display text-xl font-black text-wb-cream">
          Bienvenido a<br /><span className="gradient-text-static">{brand}</span>
        </h3>
        <p className="mt-2 text-center text-[11px] text-wb-cream/60">Tu app de transporte</p>
      </div>

      <div className="w-full space-y-2">
        <div className="rounded-xl bg-wb-dark/80 p-3 ring-1 ring-white/10">
          <p className="text-[10px] text-wb-cream/60">Telefono</p>
          <p className="mt-1 text-[12px] text-wb-cream">+58 ___-___ ____</p>
        </div>
        <button className="w-full rounded-full bg-wb-primary py-3 text-[12px] font-bold text-wb-cream shadow-glow">
          Enviar codigo SMS
        </button>
        <button className="w-full rounded-full border border-wb-primary/40 py-3 text-[12px] font-semibold text-wb-glow">
          Continuar con Google
        </button>
      </div>

      <p className="text-center text-[9px] text-wb-cream/40">
        Al continuar aceptas Terminos y Privacidad
      </p>
    </div>
  )
}

function DriverScreen() {
  return (
    <div className="h-full w-full px-4 pt-6">
      <p className="text-[11px] uppercase tracking-widest text-wb-glow/80">Modo conductor</p>
      <h3 className="mt-1 font-display text-xl font-bold text-wb-cream">Carlos Rodriguez</h3>

      <div className="mt-3 flex items-center justify-between rounded-xl bg-wb-primary/15 p-3 ring-1 ring-wb-primary/40">
        <div>
          <p className="text-[11px] font-semibold text-wb-cream">En linea</p>
          <p className="text-[10px] text-wb-cream/70">Recibiendo viajes</p>
        </div>
        <div className="relative h-6 w-11 rounded-full bg-wb-primary">
          <div className="absolute right-0.5 top-0.5 h-5 w-5 rounded-full bg-wb-deep" />
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <div className="rounded-xl bg-wb-dark/70 p-2 text-center ring-1 ring-white/5">
          <p className="font-display text-lg font-bold text-wb-glow">12</p>
          <p className="text-[9px] text-wb-cream/60">Viajes</p>
        </div>
        <div className="rounded-xl bg-wb-dark/70 p-2 text-center ring-1 ring-white/5">
          <p className="font-display text-lg font-bold text-wb-glow">$68</p>
          <p className="text-[9px] text-wb-cream/60">Hoy</p>
        </div>
        <div className="rounded-xl bg-wb-dark/70 p-2 text-center ring-1 ring-white/5">
          <p className="font-display text-lg font-bold text-wb-amber">4.9</p>
          <p className="text-[9px] text-wb-cream/60">Rating</p>
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-wb-deep p-3 ring-2 ring-wb-primary shadow-glow">
        <p className="text-[10px] uppercase tracking-widest text-wb-glow">Nuevo viaje</p>
        <p className="mt-1 text-[11px] font-semibold text-wb-cream">Centro → Aeropuerto</p>
        <div className="mt-1 flex items-center justify-between">
          <span className="text-[10px] text-wb-cream/70">2.4 km · 8 min</span>
          <span className="font-display text-sm font-bold text-wb-glow">$5</span>
        </div>
        <div className="mt-3 flex gap-2">
          <button className="flex-1 rounded-full bg-wb-primary py-2 text-[11px] font-bold text-wb-cream">
            Aceptar
          </button>
          <button className="flex-1 rounded-full bg-white/5 py-2 text-[11px] text-wb-cream/70">
            Rechazar
          </button>
        </div>
      </div>
    </div>
  )
}

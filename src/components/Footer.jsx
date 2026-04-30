import { Instagram, MessageCircle, Mail, Phone, MapPin } from 'lucide-react'
import Logo from './Logo.jsx'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-wb-primary/20 bg-wb-deep/60 backdrop-blur">
      <div className="section-container py-12">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <Logo size={44} />
            <p className="mt-4 max-w-sm text-sm text-wb-cream/70">
              <strong className="text-wb-cream">RideStack</strong> es el producto de transporte llave en mano
              de <strong className="text-wb-cream">Web Bonding C.A.</strong> — agencia digital con sede en
              Acarigua-Araure, Portuguesa.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-wb-dark/80 text-wb-cream/80 ring-1 ring-white/10 hover:text-wb-glow hover:ring-wb-primary transition"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/584121510662"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-wb-dark/80 text-wb-cream/80 ring-1 ring-white/10 hover:text-wb-glow hover:ring-wb-primary transition"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href="mailto:webbonding@rikoapp.com"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-wb-dark/80 text-wb-cream/80 ring-1 ring-white/10 hover:text-wb-glow hover:ring-wb-primary transition"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-wb-glow">Producto</h3>
            <ul className="mt-4 space-y-2 text-sm text-wb-cream/70">
              <li><a href="#producto" className="hover:text-wb-glow">Mockups iOS / Android</a></li>
              <li><a href="#features" className="hover:text-wb-glow">Features</a></li>
              <li><a href="#verticales" className="hover:text-wb-glow">Verticales</a></li>
              <li><a href="#planes" className="hover:text-wb-glow">Planes e inversion</a></li>
              <li><a href="#contacto" className="hover:text-wb-glow">Cotizar</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-wb-glow">Web Bonding C.A.</h3>
            <ul className="mt-4 space-y-2 text-sm text-wb-cream/70">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-wb-glow" />
                <span>Acarigua-Araure<br />Portuguesa, Venezuela</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0 text-wb-glow" />
                <a href="mailto:webbonding@rikoapp.com" className="hover:text-wb-glow">webbonding@rikoapp.com</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0 text-wb-glow" />
                <a href="tel:+584121510662" className="hover:text-wb-glow">0412-1510662</a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 flex-shrink-0 text-wb-glow" />
                <a href="https://wa.me/584121510662" target="_blank" rel="noreferrer" className="hover:text-wb-glow">WhatsApp</a>
              </li>
              <li className="text-xs pt-1 text-wb-cream/50">RIF: J-50804362-6</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-wb-cream/50">
          <p>© {year} Web Bonding C.A. · RideStack es una marca de Web Bonding · Todos los derechos reservados.</p>
          <p>RIF J-50804362-6</p>
        </div>
      </div>
    </footer>
  )
}

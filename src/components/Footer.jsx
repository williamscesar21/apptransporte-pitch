import { Instagram, MessageCircle, Mail, Phone, MapPin } from 'lucide-react'
import Logo from './Logo.jsx'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-wb-border bg-white">
      <div className="section-container py-12">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <Logo size={44} />
            <p className="mt-4 max-w-sm text-sm text-wb-muted">
              <strong className="text-wb-text">RideStack</strong> es el producto de transporte llave en mano
              de <strong className="text-wb-text">Web Bonding C.A.</strong> — agencia digital con sede en
              Acarigua-Araure, Portuguesa.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-wb-alt text-wb-muted ring-1 ring-wb-border hover:text-wb-primary hover:ring-wb-primary transition"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/584121510662"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-wb-alt text-wb-muted ring-1 ring-wb-border hover:text-wb-primary hover:ring-wb-primary transition"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href="mailto:webbonding@rikoapp.com"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-wb-alt text-wb-muted ring-1 ring-wb-border hover:text-wb-primary hover:ring-wb-primary transition"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-wb-glow">Producto</h3>
            <ul className="mt-4 space-y-2 text-sm text-wb-muted">
              <li><a href="#producto" className="hover:text-wb-primary">Mockups iOS / Android</a></li>
              <li><a href="#features" className="hover:text-wb-primary">Features</a></li>
              <li><a href="#verticales" className="hover:text-wb-primary">Verticales</a></li>
              <li><a href="#planes" className="hover:text-wb-primary">Plan e inversion</a></li>
              <li><a href="#contacto" className="hover:text-wb-primary">Cotizar</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-wb-glow">Web Bonding C.A.</h3>
            <ul className="mt-4 space-y-2 text-sm text-wb-muted">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-wb-primary" />
                <span>Acarigua-Araure<br />Portuguesa, Venezuela</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0 text-wb-primary" />
                <a href="mailto:webbonding@rikoapp.com" className="hover:text-wb-primary">webbonding@rikoapp.com</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0 text-wb-primary" />
                <a href="tel:+584121510662" className="hover:text-wb-primary">0412-1510662</a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 flex-shrink-0 text-wb-primary" />
                <a href="https://wa.me/584121510662" target="_blank" rel="noreferrer" className="hover:text-wb-primary">WhatsApp</a>
              </li>
              <li className="text-xs pt-1 text-wb-muted/80">RIF: J-50804362-6</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-wb-border pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-wb-muted">
          <p>© {year} Web Bonding C.A. · RideStack es una marca de Web Bonding · Todos los derechos reservados.</p>
          <p>RIF J-50804362-6</p>
        </div>
      </div>
    </footer>
  )
}

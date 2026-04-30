# RideStack — Web Bonding C.A.

Landing comercial **genérica** para vender el producto **RideStack**: una app de transporte llave en mano (iOS + Android + panel admin + app conductor) lista para taxi, traslados ejecutivos, motorizados, mensajería, carga y transfers turísticos.

> "Lanza tu app de transporte en 6 semanas."

Esta landing está pensada para presentarse a múltiples prospectos. **Web-label**: el producto se personaliza por cliente (logo, paleta, idioma, monedas, reglas de negocio).

---

## Stack

- **React 18** + **Vite 5**
- **TailwindCSS 3** con paleta custom `wb.*` (indigo / cyan / lavender / amber)
- **Framer Motion** para animaciones (scroll, stagger, parallax)
- **Lucide React** para todos los iconos
- **Tema claro** con cards blancos, sombras sutiles y acentos vibrantes

## Instalación

Requisitos: Node 18+ y npm 9+.

```bash
git clone https://github.com/williamscesar21/apptransporte-pitch.git
cd apptransporte-pitch
npm install
npm run dev          # http://localhost:5174
npm run build
npm run preview
```

## Estructura

```
apptransporte-pitch/
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/
        ├── Navbar.jsx       # Navbar fijo + CTA "Cotizar"
        ├── Hero.jsx         # Hero + mockups iOS/Android + partículas
        ├── Verticals.jsx    # 6 verticales: taxi, ejecutivo, moto, mensajería, carga, turismo
        ├── Mockups.jsx      # Tabs iOS/Android con 6 pantallas
        ├── Features.jsx     # Bento grid de 8 features
        ├── UserFlow.jsx     # Timeline horizontal de 5 pasos
        ├── AdminPanel.jsx   # Dashboard admin + app conductor
        ├── WhiteLabel.jsx   # Customización: logo, paleta, idioma, monedas, reglas
        ├── Pricing.jsx      # 3 planes (Starter $2,500 · Pro $4,900 · Enterprise)
        ├── Roadmap.jsx      # 6 semanas: Diseño → Desarrollo → Beta → Publicación
        ├── Metrics.jsx      # Metas objetivo (no testimonios) con CountUp
        ├── CTA.jsx          # Bloque final con WhatsApp + email + agendar
        ├── Footer.jsx       # Producto, Web Bonding, contactos, RIF
        ├── PhoneMockup.jsx  # Mockup reutilizable iOS/Android con 6 pantallas
        ├── Logo.jsx         # Logo RideStack + Web Bonding
        └── Divider.jsx      # Divider SVG entre secciones
```

## Paleta (light theme)

```js
wb: {
  // Acentos
  primary:  '#6366F1',  // indigo (marca principal)
  electric: '#0891B2',  // cyan-700 (acentos)
  glow:     '#7C3AED',  // violet-600 (highlights)
  amber:    '#D97706',  // amber-600 (CTA cálido)

  // Superficies (claras)
  bg:       '#FAFAFA',  // fondo de página
  surface:  '#FFFFFF',  // cards
  alt:      '#F1F5F9',  // superficie alternativa

  // Texto
  text:     '#0F172A',  // texto principal (slate-900)
  muted:    '#475569',  // texto secundario (slate-600)

  // Bordes
  border:   '#E2E8F0',  // slate-200

  // Phone interior (siempre dark — UI móvil típica)
  deep:     '#0B1124',
  dark:     '#1A2238',
  cream:    '#F8FAFC'
}
```

Fuentes: **Space Grotesk** (display) e **Inter** (body), Google Fonts.

## Cómo personalizar para un cliente

1. Cambiar el nombre del producto en [Logo.jsx](src/components/Logo.jsx).
2. Ajustar la paleta `wb.*` en [tailwind.config.js](tailwind.config.js).
3. Editar mockups en [PhoneMockup.jsx](src/components/PhoneMockup.jsx) (la prop `brand` ya está expuesta).
4. Adaptar verticales en [Verticals.jsx](src/components/Verticals.jsx) si el cliente atiende un nicho específico.
5. Actualizar precios en [Pricing.jsx](src/components/Pricing.jsx) según alcance — actualmente **$1,850 USD pago único + $350 USD/mes** de mantenimiento.

## Accesibilidad

- `aria-label`, `aria-expanded`, `role` apropiados
- Focus visible con outline lavender
- Contraste AA en textos principales
- Navegación completa por teclado

## Contacto

**Web Bonding C.A.**
- 📍 Acarigua-Araure, Portuguesa, Venezuela
- 📧 webbonding@rikoapp.com
- 📞 0412-1510662
- 🆔 RIF: J-50804362-6

---

© Web Bonding C.A. · RideStack es una marca de Web Bonding.

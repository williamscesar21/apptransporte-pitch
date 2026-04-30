/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        wb: {
          // Accents (work on light bg)
          primary:  '#6366F1', // indigo-500
          electric: '#0891B2', // cyan-700 (darker for contrast on white)
          glow:     '#7C3AED', // violet-600 (darker for contrast on white)
          amber:    '#D97706', // amber-600
          // Light surfaces
          bg:       '#FAFAFA', // page background
          surface:  '#FFFFFF', // cards
          alt:      '#F1F5F9', // slate-100 (alt surface)
          // Text
          text:     '#0F172A', // slate-900
          muted:    '#475569', // slate-600
          // Borders
          border:   '#E2E8F0', // slate-200
          // Phone interior (always dark - typical mobile UI)
          deep:     '#0B1124',
          dark:     '#1A2238',
          cream:    '#F8FAFC'
        }
      },
      fontFamily: {
        display: ['Space Grotesk', 'Sora', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        'card':    '0 1px 3px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.04)',
        'card-hover': '0 10px 25px -5px rgba(99, 102, 241, 0.20), 0 8px 10px -6px rgba(99, 102, 241, 0.10)',
        'glow':    '0 8px 30px rgba(99, 102, 241, 0.35)',
        'glow-lg': '0 12px 50px rgba(99, 102, 241, 0.45)',
        'glow-sm': '0 4px 14px rgba(99, 102, 241, 0.25)',
        'amber':   '0 8px 30px rgba(217, 119, 6, 0.30)',
        'amber-lg':'0 12px 50px rgba(217, 119, 6, 0.40)'
      },
      backgroundImage: {
        'mesh-light':    'radial-gradient(at 20% 30%, rgba(99,102,241,0.10) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(8,145,178,0.10) 0px, transparent 50%), radial-gradient(at 60% 100%, rgba(124,58,237,0.10) 0px, transparent 50%)',
        'hero-light':    'linear-gradient(180deg, #FAFAFA 0%, #FFFFFF 50%, #F1F5F9 100%)',
        'cta-gradient':  'linear-gradient(135deg, #6366F1 0%, #7C3AED 50%, #0891B2 100%)'
      },
      animation: {
        'float':       'float 6s ease-in-out infinite',
        'float-slow':  'float 9s ease-in-out infinite',
        'pulse-glow':  'pulseGlow 3s ease-in-out infinite',
        'spin-slow':   'spin 20s linear infinite',
        'gradient':    'gradientShift 8s ease infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-20px)' }
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(99,102,241,0.30)' },
          '50%':      { boxShadow: '0 0 50px rgba(99,102,241,0.55)' }
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%':      { backgroundPosition: '100% 50%' }
        }
      }
    }
  },
  plugins: []
}

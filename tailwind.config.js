/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        wb: {
          primary:  '#6366F1', // indigo
          electric: '#06B6D4', // cyan
          glow:     '#A78BFA', // lavender
          amber:    '#F59E0B', // warm CTA accent
          deep:     '#0B1124', // near black
          dark:     '#1A2238', // deep navy
          cream:    '#F8FAFC'  // text
        }
      },
      fontFamily: {
        display: ['Space Grotesk', 'Sora', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        'glow':    '0 0 30px rgba(99, 102, 241, 0.45)',
        'glow-lg': '0 0 60px rgba(99, 102, 241, 0.55)',
        'glow-sm': '0 0 15px rgba(99, 102, 241, 0.35)',
        'cyan':    '0 0 30px rgba(6, 182, 212, 0.45)'
      },
      backgroundImage: {
        'radial-indigo': 'radial-gradient(circle at 50% 0%, rgba(99,102,241,0.30), transparent 60%)',
        'radial-dark':   'radial-gradient(ellipse at top, #1A2238 0%, #0B1124 60%)',
        'mesh-indigo':   'radial-gradient(at 20% 30%, rgba(99,102,241,0.25) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(6,182,212,0.20) 0px, transparent 50%), radial-gradient(at 60% 100%, rgba(167,139,250,0.20) 0px, transparent 50%)'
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
          '0%, 100%': { boxShadow: '0 0 20px rgba(99,102,241,0.4)' },
          '50%':      { boxShadow: '0 0 50px rgba(99,102,241,0.85)' }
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

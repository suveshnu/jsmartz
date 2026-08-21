/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#040711',
          900: '#070D1E',
          850: '#0A122A',
          800: '#0E1A3C',
          700: '#142555',
          600: '#1B3170',
        },
        midnight: {
          950: '#020408',
          900: '#05070E',
          800: '#0A0E1A',
          700: '#111728',
        },
        gold: {
          100: '#FDF8E7',
          200: '#F7ECC0',
          300: '#EEDC93',
          400: '#E4C963',
          500: '#D4AF37', // Brand Gold
          600: '#B89324',
          700: '#947517',
          800: '#735A12',
          900: '#54410E',
        },
        ivory: {
          50: '#FCFBF7',
          100: '#F7F5EE',
          200: '#EFECE0',
          300: '#E2DDCE',
          400: '#C7C1B0',
          500: '#9E9887',
        },
        burgundy: {
          500: '#800020',
          600: '#6C001B',
          700: '#540015',
          800: '#3D000F',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cinzel"', 'serif'],
        display: ['"Cinzel"', '"Playfair Display"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        editorial: ['"Cormorant Garamond"', 'serif'],
      },
      boxShadow: {
        'gold-sm': '0 0 10px rgba(212, 175, 55, 0.15)',
        'gold-md': '0 0 20px rgba(212, 175, 55, 0.25)',
        'gold-lg': '0 0 35px rgba(212, 175, 55, 0.35)',
        'luxury': '0 20px 40px -15px rgba(0, 0, 0, 0.7), 0 0 25px rgba(212, 175, 55, 0.08)',
        'card-dark': '0 10px 30px -10px rgba(0, 0, 0, 0.8)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #F3E0A2 0%, #D4AF37 50%, #AA820A 100%)',
        'gold-text': 'linear-gradient(135deg, #FFF0C2 0%, #D4AF37 50%, #9E7D1C 100%)',
        'navy-gradient': 'linear-gradient(180deg, #070D1E 0%, #040711 100%)',
        'luxury-card': 'linear-gradient(145deg, rgba(14, 26, 60, 0.6) 0%, rgba(7, 13, 30, 0.8) 100%)',
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: '#101010',
        surface: '#171717',
        graphite: '#252525',
        soft: '#303030',
        gold: '#C6A16B',
        beige: '#D5C0A6',
        ink: { DEFAULT: '#F5F1EB', soft: '#B5ADA4' }
      },
      fontFamily: {
        sans: ['Vazirmatn Variable', 'Vazirmatn', 'system-ui', 'sans-serif'],
        display: ['Cormorant Garamond', 'Georgia', 'serif']
      },
      boxShadow: {
        panel: '0 40px 90px -50px rgba(0,0,0,0.95)',
        card: '0 24px 60px -34px rgba(0,0,0,0.9)',
        gold: '0 20px 45px -20px rgba(198,161,107,0.5)'
      },
      borderRadius: {
        '4xl': '28px',
        '5xl': '34px'
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        'slide-in': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' }
        },
        'pop': {
          '0%': { transform: 'scale(0.6)', opacity: '0' },
          '60%': { transform: 'scale(1.12)', opacity: '1' },
          '100%': { transform: 'scale(1)' }
        },
        'marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(50%)' }
        }
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both',
        'fade-in': 'fade-in 0.5s ease both',
        'slide-in': 'slide-in 0.35s cubic-bezier(0.16,1,0.3,1) both',
        pop: 'pop 0.35s cubic-bezier(0.16,1,0.3,1) both'
      }
    }
  },
  plugins: []
}

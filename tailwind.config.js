/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: '#FFFFFF',
        surface: '#FFFFFF',
        graphite: '#F5F2EC',
        soft: '#EAE5DC',
        line: '#E6E0D6',
        gold: '#171614',
        beige: '#B08D63',
        ink: { DEFAULT: '#171614', soft: '#7A736A' }
      },
      fontFamily: {
        sans: ['Vazirmatn Variable', 'Vazirmatn', 'system-ui', 'sans-serif'],
        display: ['Cormorant Garamond', 'Georgia', 'serif']
      },
      boxShadow: {
        panel: '0 40px 90px -60px rgba(23,22,20,0.35)',
        card: '0 24px 60px -44px rgba(23,22,20,0.4)',
        gold: '0 18px 40px -24px rgba(23,22,20,0.45)'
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

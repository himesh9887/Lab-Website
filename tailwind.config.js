/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,json}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.25rem',
        lg: '2rem',
        '2xl': '3rem'
      }
    },
    extend: {
      colors: {
        ink: '#0b1f1d',
        muted: '#526462',
        mist: '#f4faf8',
        pearl: '#fbfefd',
        teal: {
          50: '#ecfdf8',
          100: '#d1faef',
          200: '#9ee8dc',
          600: '#0f766e',
          700: '#0b5f59',
          800: '#084d49',
          900: '#062f2c'
        },
        coral: '#f9735b',
        saffron: '#f5a524',
        clinic: '#e8f5ff',
        navy: '#14213d'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'ui-sans-serif', 'system-ui']
      },
      boxShadow: {
        soft: '0 24px 80px rgba(10, 72, 67, 0.16)',
        card: '0 16px 48px rgba(17, 31, 29, 0.10)',
        glow: '0 0 45px rgba(15, 118, 110, 0.22)'
      },
      borderRadius: {
        agency: '8px'
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        rise: 'rise 0.7s ease both'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        rise: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      }
    }
  },
  plugins: []
};

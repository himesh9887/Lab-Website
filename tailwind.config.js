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
        ink: '#10201f',
        muted: '#5f6f6d',
        mist: '#f3f8f6',
        teal: {
          50: '#ecfdf8',
          100: '#d1faef',
          600: '#0f766e',
          700: '#0b5f59',
          900: '#073b37'
        },
        coral: '#f9735b',
        saffron: '#f5a524',
        clinic: '#e8f5ff'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'ui-sans-serif', 'system-ui']
      },
      boxShadow: {
        soft: '0 18px 60px rgba(13, 80, 73, 0.13)',
        card: '0 12px 36px rgba(17, 31, 29, 0.09)'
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

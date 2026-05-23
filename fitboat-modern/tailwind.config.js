/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
    './src/app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0fffe',
          100: '#ccfbf7',
          200: '#99f7f0',
          300: '#5eeee6',
          400: '#2ee0d4',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
          950: '#051e1a',
        },
        accent: {
          50: '#fdf2f8',
          100: '#fce7f3',
          600: '#ec4899',
          700: '#be185d',
        },
        dark: {
          50: '#f9fafb',
          100: '#f3f4f6',
          900: '#111827',
        }
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 3px 0 rgb(0 0 0 / 0.1)',
        elevated: '0 10px 25px -5px rgb(0 0 0 / 0.1)',
        glow: '0 0 20px rgba(20, 184, 166, 0.3)',
      },
      animation: {
        fadeIn: 'fadeIn 0.5s ease-in',
        slideDown: 'slideDown 0.3s ease-out',
        pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'mesh-gradient': 'linear-gradient(135deg, #14b8a6 0%, #0d9488 50%, #088a7c 100%)',
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        espresso: {
          950: '#0C0806',
          900: '#140D09',
          800: '#1D140E',
          700: '#2A1D15',
        },
        cream: {
          50: '#FCF9F4',
          100: '#F8F2E9',
          200: '#EFE5D6',
        },
        amberfit: {
          400: '#F5A623',
          500: '#E88B1E',
          600: '#C96F0E',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        script: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 24px 60px -15px rgba(12, 8, 6, 0.45)',
        card: '0 12px 32px -10px rgba(20, 13, 9, 0.12)',
      },
    },
  },
  plugins: [],
};

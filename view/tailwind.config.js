/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sora: {
          charcoal: '#171717',
          cream: '#F8F6F1',
          red: '#C83E36',
          beige: '#E8DFD2',
          green: '#344A3D',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        heading: ['Outfit', 'Manrope', 'system-ui', 'sans-serif'],
        brand: ['Lobster', 'cursive'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

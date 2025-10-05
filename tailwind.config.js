/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        manavix: {
          50: '#FFF7F2',
          100: '#FFE8D9',
          200: '#FFD0B3',
          300: '#FFB789',
          400: '#FF9447',
          500: '#FF6A00', // primary orange
          600: '#E85C00',
          700: '#B44700',
        }
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'orange-500': '#FF5A1F',
        'orange-600': '#FF8A4C',
      },
      backgroundImage: {
        'custom-gradient': 'linear-gradient(219.36deg, #C11717 0%, #FF8A4C 100%)',
        'delivery-gradient': 'linear-gradient(219.36deg, #C11717 0%, #FF8A4C 100%)',
      }
    },
  },
  plugins: [],
}
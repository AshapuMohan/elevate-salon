/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        salon: {
          50: '#fdfbfa',
          100: '#f3efec',
          200: '#e3dcd7',
          300: '#d0c3bc',
          400: '#ab9b92',
          500: '#8c7a70',
          600: '#69584e',
          700: '#4d4039',
          800: '#2b231f',
          900: '#0a0a0a', // Ultra deep charcoal/black
        },
        gold: {
          light: '#f5e6d3', // Champagne/Rose gold hints
          DEFAULT: '#d4af37', // True metallic gold
          dark: '#aa8c2c',
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        heading: ['var(--font-outfit)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

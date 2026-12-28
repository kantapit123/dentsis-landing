/** @type {import('tailwindcss').Config} */
// Concept: one clinic day. Calm on purpose: `ground` (a quieter teal) fills large areas, the brand teal is for the logo and controls.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        teal: { DEFAULT: '#0A6E70', ground: '#0B5052', deep: '#07393B', night: '#042426', soft: '#CADEDC', wash: '#EFF4F3' },
        ink: { DEFAULT: '#07393B', 2: '#48605F' },
        rule: '#D8E2E1',
      },
      fontFamily: {
        display: ['Outfit', 'Anuphan', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans Thai"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      maxWidth: { page: '1280px' },
    },
  },
  plugins: [
    // Phones with the browser bars showing, and very small ones: the clinic day must still fit one screen.
    // Variants, not `screens`: a raw screen would switch off Tailwind's max-* variants.
    ({ addVariant }) => {
      addVariant('short', '@media (max-width: 1023px) and (max-height: 780px)')
      addVariant('tiny', '@media (max-width: 1023px) and (max-height: 600px)')
    },
  ],
}

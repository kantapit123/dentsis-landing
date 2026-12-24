/** @type {import('tailwindcss').Config} */
// Concept: one clinic day. The page is a poster in the brand teal; the only yellow on it is the characters' eyes.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        teal: { DEFAULT: '#0A6E70', deep: '#07393B', night: '#042426', soft: '#BFE0DE', wash: '#EAF3F2' },
        ink: { DEFAULT: '#07393B', 2: '#48605F' },
        rule: '#D5E3E2',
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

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
        // SpaceX white scale
        'w-100': 'rgba(240, 240, 250, 1)',
        'w-80':  'rgba(240, 240, 250, 0.8)',
        'w-60':  'rgba(240, 240, 250, 0.6)',
        'w-35':  'rgba(240, 240, 250, 0.35)',
        'w-15':  'rgba(240, 240, 250, 0.15)',
        'w-10':  'rgba(240, 240, 250, 0.10)',
        // Brand orange (used sparingly)
        'accent': '#F97316',
        'accent-dark': '#EA580C',
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'Barlow Condensed', 'Arial', 'sans-serif'],
        body:    ['var(--font-body)', 'Barlow', 'Arial', 'sans-serif'],
      },
      letterSpacing: {
        'spx': '0.02em',
        'spx-wide': '0.08em',
        'spx-wider': '0.15em',
      },
      fontSize: {
        'hero': ['clamp(3.5rem, 9vw, 7rem)', { lineHeight: '0.93', letterSpacing: '0.02em' }],
        'section': ['clamp(2rem, 5vw, 4rem)', { lineHeight: '0.95', letterSpacing: '0.02em' }],
      },
      maxWidth: {
        'spx': '1400px',
      },
    },
  },
  plugins: [],
}

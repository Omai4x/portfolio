/**
 * Build-time Tailwind config. Compiles only the classes used in index.html and
 * js/main.js into css/tailwind.css (see the "npm run build:css" note in README).
 * The site itself needs NO build to run — this only regenerates the stylesheet
 * when you add/remove Tailwind classes.
 */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './js/**/*.js'],
  theme: {
    container: { center: true, padding: '1.5rem', screens: { '2xl': '1280px' } },
    extend: {
      colors: {
        void: '#060607',
        surface: '#0b0c0e',
        accent: { DEFAULT: '#4DA6FF', soft: '#7cc0ff', deep: '#1e6fd6' },
        purple: { DEFAULT: '#9b6bff', soft: '#b998ff' },
        signal: { DEFAULT: '#FFB020', soft: '#ffc861', deep: '#d98a00' },
      },
      fontFamily: {
        sans: ['Geist', 'system-ui', 'sans-serif'],
        display: ['Geist', 'system-ui', 'sans-serif'],
        mono: ['Geist Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(0,0,0,0.45)',
        glow: '0 0 40px -8px rgba(77,166,255,0.55)',
        'glow-purple': '0 0 40px -8px rgba(155,107,255,0.55)',
      },
    },
  },
  plugins: [],
};

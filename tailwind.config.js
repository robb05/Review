/** @type {import('tailwindcss').Config} */
// Design system: solo i 5 token del brief, nessun colore inventato.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#10182B', // sfondo scuro / testo forte
        accent: '#FF5A36', // arancio segnale, CTA primarie
        gold: '#F5B301', // recensione Google / stelle
        grey: '#5B6478', // testo secondario
        light: '#F1F3F7', // superfici chiare
      },
      fontFamily: {
        // DM Sans per display + body, monospace di sistema per i link tecnici.
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
}

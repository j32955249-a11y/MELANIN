/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Główne tło (zamiast jasnego kremu — głęboki antracyt)
        cream: '#0F0F0F',
        // Tekst główny i ciemne akcenty (zamiast ciemnego brązu — kość słoniowa)
        espresso: '#F5F3EF',
        // Akcenty (ciepły mosiądz / koniakowe złoto)
        olive: {
          DEFAULT: '#C29B61',
          dark: '#A07C46',
          light: '#D8B986',
        },
        // Karty, tła sekcji i linie podziału (ciemny węgiel)
        linen: '#1A1A1A',
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

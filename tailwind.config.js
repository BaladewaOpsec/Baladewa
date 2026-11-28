/** @type {import('tailwindcss').Config} */
module.exports = {
  // Tailwind memindai file-file ini untuk menemukan class yang dipakai
  content: ['./*.html', './script.js'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Barlow Condensed"', '"Arial Narrow"', 'sans-serif'],
        body: ['Archivo', 'system-ui', 'sans-serif'],
      },
      colors: {
        page: '#f4f2ee',
        surface: '#f8f5ef',
        stage: '#e8e2d8',
        line: '#d8d1c7',
        accent: '#c7a88a',
        ink: '#1f2937',
        muted: '#4b5563',
      },
    },
  },
  plugins: [],
};

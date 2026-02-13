/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#0f172a',
          text: '#e2e8f0',
          border: '#1e293b',
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'rgb(2, 2, 2)',
        foreground: 'rgb(245, 245, 245)',
        'cyber-crimson': 'rgb(255, 42, 95)',
        'electric-amber': 'rgb(255, 176, 0)',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}

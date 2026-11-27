/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        ink: '#0a0f0d',
        panel: '#111816',
        line: '#1f2a26',
        fg: '#e6ede9',
        muted: '#8b9a94',
        accent: '#34d399',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};

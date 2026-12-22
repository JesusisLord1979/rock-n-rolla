/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.js"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace']
      },
      colors: {
        studio: {
          bg: '#070b14',
          card: '#0f1626',
          alt: '#131c31',
          input: '#090e1a',
          border: '#1e293b',
          borderHi: '#334155'
        }
      }
    }
  },
  plugins: []
};

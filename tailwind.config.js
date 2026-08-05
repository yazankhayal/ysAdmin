/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ys: {
          // Admin chrome colors — driven by CSS variables so the
          // Admin Color Scheme picker can swap them live at runtime.
          bar: 'var(--ys-bar)',
          barhover: 'var(--ys-barhover)',
          bartext: 'var(--ys-bartext)',
          bartextactive: 'var(--ys-bartextactive)',
          blue: 'var(--ys-blue)',
          bluehover: 'var(--ys-bluehover)',
          bluelight: 'var(--ys-bluelight)',
          // Static content-area colors — not affected by color scheme,
          // matching real ys-admin (scheme only recolors the chrome).
          bg: '#f0f0f1',
          border: '#c3c4c7',
          input: '#8c8f94',
          text: '#1d2327',
          muted: '#50575e',
          faint: '#787c82',
          red: '#d63638',
        },
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

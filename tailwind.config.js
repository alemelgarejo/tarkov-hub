/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tarkov: {
          bg: {
            primary: '#0e0e0e',
            secondary: '#1a1a1a',
            tertiary: '#252525',
            hover: '#2d2d2d',
          },
          accent: {
            primary: '#9a8866',
            secondary: '#7a6f5d',
            tan: '#c4b89a',
            light: '#d4c4a8',
          },
          text: {
            primary: '#e8e6e3',
            secondary: '#9a9283',
            muted: '#6b6658',
          },
          border: {
            DEFAULT: '#3d3d3d',
            light: '#4d4d4d',
            accent: '#9a8866',
          },
          status: {
            danger: '#c73838',
            warning: '#d4a140',
            success: '#5a8a3a',
            info: '#4a7a9a',
          }
        }
      },
      fontFamily: {
        'tarkov': ['Bender', 'monospace'],
        'condensed': ['Roboto Condensed', 'sans-serif'],
      },
      backgroundImage: {
        'tarkov-gradient': 'linear-gradient(180deg, #0e0e0e 0%, #1a1a1a 100%)',
        'tarkov-noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        'tarkov': '0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -1px rgba(0, 0, 0, 0.3)',
        'tarkov-lg': '0 10px 15px -3px rgba(0, 0, 0, 0.5), 0 4px 6px -2px rgba(0, 0, 0, 0.3)',
        'tarkov-inner': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.5)',
        'tarkov-glow': '0 0 20px rgba(154, 136, 102, 0.3)',
      },
      borderWidth: {
        '3': '3px',
      }
    },
  },
  plugins: [],
}

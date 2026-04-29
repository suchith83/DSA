/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#0d1117',
          subtle: '#161b22',
          raised: '#1c2128',
        },
        fg: {
          DEFAULT: '#e6edf3',
          muted: '#9ba3af',
          subtle: '#6e7681',
        },
        accent: {
          DEFAULT: '#58a6ff',
          muted: '#388bfd',
        },
        border: {
          DEFAULT: '#30363d',
          subtle: '#21262d',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'monospace'],
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
          },
        },
      },
    },
  },
  plugins: [],
}

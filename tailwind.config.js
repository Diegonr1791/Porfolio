/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#201421',   // deep aubergine page background
          soft: '#2A1C2B',      // raised surface (cards)
          raised: '#2F1F30',
          line: '#3A2A3A',
        },
        paper: {
          DEFAULT: '#F3ECE9',   // warm off-white text
          dim: '#D9CBCE',
          faint: '#B9A9AE',
        },
        signal: {
          DEFAULT: '#FF6B47',   // primary accent, bold coral
          dim: '#E8552E',       // darker coral for hover states
          soft: '#3A2018',      // coral-tinted surface wash
        },
      },
      fontFamily: {
        sans: ['"Big Shoulders Display"', 'system-ui', 'sans-serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
        mono: ['Manrope', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '72rem',
        prose: '38rem',
      },
    },
  },
  plugins: [],
}

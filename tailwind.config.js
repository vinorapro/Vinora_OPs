/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0F1117',
        surface: '#171A23',
        surface2: '#1E212B',
        border: '#2A2E3A',
        accent: {
          DEFAULT: '#4F8EF7',
          dim: '#3A6FD1',
          soft: 'rgba(79, 142, 247, 0.15)'
        },
        muted: '#8A8F9C',
        danger: '#F76B6B',
        warn: '#F7B84F',
        success: '#4FD68C'
      },
      fontFamily: {
        heading: ['Sora', 'sans-serif'],
        body: ['Inter', 'sans-serif']
      }
    }
  },
  plugins: []
}

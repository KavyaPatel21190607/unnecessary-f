export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111827',
        guard: '#0f766e',
        signal: '#e11d48'
      },
      boxShadow: {
        soft: '0 16px 40px rgb(15 23 42 / 0.10)'
      }
    }
  },
  plugins: []
};

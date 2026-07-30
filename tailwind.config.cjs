module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        skyday1: '#dff6ff',
        skyday2: '#cfeeff',
        midnight: '#071124',
        navy: '#05213a'
      },
      boxShadow: {
        glass: '0 8px 30px rgba(6,10,23,0.45)'
      },
      borderRadius: {
        xl: '16px'
      }
    }
  },
  plugins: []
}

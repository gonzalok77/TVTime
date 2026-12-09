// Configuración de Tailwind para generar ../styles.css a partir de las clases de ../index.html
const path = require('path');
module.exports = {
  content: [path.join(__dirname, '..', 'index.html')],
  theme: {
    extend: {
      colors: {
        base: '#0b0b0f',
        card: '#16161c',
        card2: '#1f1f27',
        line: '#2a2a34',
        accent: { DEFAULT: '#f5a524', dark: '#d98a0b' }
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Text"', 'Inter', 'Roboto', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(0,0,0,.7)',
        glow: '0 8px 24px -8px rgba(245,165,36,.45)'
      }
    }
  }
};

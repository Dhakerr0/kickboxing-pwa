module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#121212',
        page: '#0B0B0B',
        accent: '#FF2D2D',
        accentAlt: '#FFD600',
        textPrimary: '#FFFFFF',
        textSecondary: '#A1A1A1'
      },
      boxShadow: {
        glow: '0 15px 45px rgba(255, 45, 45, 0.18)',
        soft: '0 20px 60px rgba(0, 0, 0, 0.35)'
      },
      fontFamily: {
        inter: ['Inter', 'ui-sans-serif', 'system-ui'],
        display: ['Space Grotesk', 'Inter', 'sans-serif']
      }
    }
  },
  plugins: []
};

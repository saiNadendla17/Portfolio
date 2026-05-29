module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#050816',
        slate: '#94a3b8',
        glow: '#5d8cff',
        surface: '#111827',
      },
      boxShadow: {
        soft: '0 30px 80px rgba(15, 23, 42, 0.35)',
      },
      backgroundImage: {
        focus: 'radial-gradient(circle at top, rgba(88, 107, 255, 0.14), transparent 30%)',
      },
    },
  },
  plugins: [],
};

module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FBF6F0', blush: '#F6DDD8', petal: '#EDB7B0',
        rose: '#B76E79', gold: '#C9A27E', ink: '#2A1F22',
      },
      fontFamily: { display: ['var(--font-display)', 'serif'], body: ['var(--font-body)', 'sans-serif'] },
    },
  },
  plugins: [],
};

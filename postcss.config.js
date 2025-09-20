module.exports = {
  plugins: {
    '@tailwindcss/postcss': {
      // Add this config key
      config: './tailwind.config.js',
    },
    autoprefixer: {},
  },
};
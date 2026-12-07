module.exports = {
  plugins: [
    require('postcss-preset-env')({
      stage: 3,           // optional: enables modern CSS features
      autoprefixer: { grid: true }, // enable autoprefixer
    }),
  ],
};

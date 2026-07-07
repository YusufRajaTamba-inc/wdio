module.exports = {
  presets: [
    [
      '@babel/preset-env',
      {
        targets: {
          node: 14
        }
      }
    ]
  ],
  plugins: [
    [
      require.resolve('babel-plugin-module-resolver'),
      {
        root: ['./wdio'],
        alias: {
          '@support': './wdio/support',
          '@pom': './wdio/pom',
          '@e2e': './wdio/e2e',
          '@fixtures': './wdio/fixtures'
        },
        extensions: ['.js', '.jsx', '.ts', '.tsx']
      }
    ]
  ]
};

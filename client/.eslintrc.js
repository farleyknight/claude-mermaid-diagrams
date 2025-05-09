module.exports = {
  root: true,
  env: {
    browser: true,
    es2021: true,
  },
  extends: ['eslint:recommended', 'plugin:@typescript-eslint/recommended', 'prettier'],
  parserOptions: {
    ecmaVersion: 2021,
    sourceType: 'module',
  },
  plugins: ['@typescript-eslint', 'vue'],
  rules: {
    // Add or override client-specific rules here
  },
  settings: {
    vue: {
      version: '3.0',
    },
  },
  ignorePatterns: ['dist/', 'node_modules/', 'coverage/'],
};

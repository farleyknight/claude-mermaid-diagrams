module.exports = {
  root: true,
  env: {
    node: true,
    browser: true,
    es2021: true,
  },
  extends: ['eslint:recommended', 'plugin:@typescript-eslint/recommended', 'prettier'],
  settings: {
    vue: {
      version: '3.0',
    },
  },
  parserOptions: {
    ecmaVersion: 2021,
    sourceType: 'module',
  },
  plugins: ['@typescript-eslint', 'vue'],
  rules: {
    // Override/add rules settings here, such as:
    // 'vue/no-unused-vars': 'error',
  },
  ignorePatterns: ['dist/', 'node_modules/', 'coverage/'],
};

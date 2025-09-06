module.exports = {
  root: true,
  parserOptions: {
    project: null,
    tsconfigRootDir: __dirname
  },
  env: {
    node: true,
    jest: false
  },
  extends: ['eslint:recommended', 'plugin:import/recommended', 'prettier'],
  plugins: ['import'],
  overrides: [
    {
      files: ['**/*.ts'],
      parser: '@typescript-eslint/parser',
      plugins: ['@typescript-eslint'],
      extends: [
        'plugin:@typescript-eslint/recommended',
        'plugin:import/typescript',
        'prettier'
      ],
      rules: {
        '@typescript-eslint/no-unused-vars': ['error', { 'argsIgnorePattern': '^_' }],
        'import/order': ['error', { 'newlines-between': 'always' }]
      }
    }
  ]
};

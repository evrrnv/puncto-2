module.exports = {
  // other config ...
  plugins: ['react-hooks'],
  extends: ['plugin:react-hooks/recommended'],
  rules: {
    // Optional: warn or error on rules of hooks
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',
  },
  overrides: [
    {
      files: ['*.stories.tsx', '*.stories.jsx'],
      rules: {
        // You could even add a custom rule for stories if needed
      },
    },
  ],
};

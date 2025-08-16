module.exports = {
  root: true,
  extends: ["@react-native", "prettier"],
  plugins: ["react", "react-hooks", "react-native"],
  rules: {
    // React specific rules
    "react/react-in-jsx-scope": "off",
    "react/prop-types": "off",

    // React Hooks rules
    "react-hooks/rules-of-hooks": "error",
    "react-hooks/exhaustive-deps": "warn",

    // React Native specific rules
    "react-native/split-platform-components": "warn",
    "react-native/no-inline-styles": "warn",
    "react-native/no-color-literals": "warn",
    "react-native/no-raw-text": "off",

    // General code quality rules
    "prefer-const": "error",
    "no-var": "error",
    "no-console": "warn",
    "no-debugger": "error",
    "no-alert": "error",
    "no-unused-expressions": "error",
    "no-duplicate-imports": "error",
    "prefer-template": "error",
    "object-shorthand": "error",
  },
  overrides: [
    // Test files
    {
      files: ["**/__tests__/**/*", "**/*.test.*", "**/*.spec.*"],
      env: {
        jest: true,
      },
      rules: {
        "no-console": "off",
      },
    },
    // Configuration files
    {
      files: ["*.config.js", "*.config.ts", ".eslintrc.ts"],
      env: {
        node: true,
      },
    },
  ],
};

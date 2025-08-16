module.exports = {
  printWidth: 80,
  tabWidth: 2,
  useTabs: false,
  semi: true,
  quoteProps: "as-needed",

  jsxSingleQuote: true,
  bracketSameLine: false,
  bracketSpacing: true,

  arrowParens: "avoid",

  trailingComma: "es5",

  endOfLine: "lf",
  insertPragma: false,
  requirePragma: false,
  proseWrap: "preserve",

  htmlWhitespaceSensitivity: "css",

  embeddedLanguageFormatting: "auto",

  overrides: [
    {
      files: "*.json",
      options: {
        printWidth: 120,
        tabWidth: 2,
      },
    },
    {
      files: ["*.yml", "*.yaml"],
      options: {
        tabWidth: 2,
        quoteProps: "as-needed",
      },
    },
    {
      files: "*.md",
      options: {
        proseWrap: "always",
        printWidth: 100,
      },
    },
  ],
};

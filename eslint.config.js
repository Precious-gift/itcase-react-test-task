import hooks from "eslint-plugin-react-hooks";

export default [
  { ignores: ["dist/**", "coverage/**"] },
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: {
        window: "readonly",
        document: "readonly",
        setTimeout: "readonly",
        URLSearchParams: "readonly",
      },
    },
    plugins: { "react-hooks": hooks },
    rules: {
      "no-undef": "error",
      "no-unused-vars": [
        "error",
        { varsIgnorePattern: "^[A-Z]", argsIgnorePattern: "^_" },
      ],
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "error",
    },
  },
];

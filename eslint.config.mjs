import js from "@eslint/js";
import globals from "globals";

export default [
  js.configs.recommended,
  {
    files: ["src/**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "commonjs",
      globals: {
        ...globals.node,
      },
    },
    rules: {
      //"no-unused-vars": "error",
      "semi": ["error", "always"],      // Obriga a ter ponto e vírgula
      "quotes": ["error", "single"],    // Obriga a ter aspas simples
      "no-console": "off",
      "no-unused-vars":['error', {argsIgnorePattern: 'next'}],
    },
  },
];

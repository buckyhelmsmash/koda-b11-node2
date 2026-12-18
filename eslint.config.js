import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: {
      js,
      "@stylistic": stylistic,
    },
    extends: ["js/recommended"],
    languageOptions: {
      globals: globals.node,
    },
    rules: {
      "@stylistic/max-len": [
        "warn",
        {
          code: 80,
          ignoreUrls: true,
          ignoreRegExpLiterals: true,
          ignoreTemplateLiterals: false,
        },
      ],

      eqeqeq: ["error", "always"],
      curly: ["error", "all"],
      "no-var": "error",
      "array-callback-return": "error",
      "no-use-before-define": "error",
      "prefer-const": "error",
      "prefer-template": "warn",
      "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
      "no-implicit-coercion": "warn",
      "no-return-await": "error",
    },
  },
]);

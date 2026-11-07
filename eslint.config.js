import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import prettier from "eslint-config-prettier/flat";
import betterTailwindcss from "eslint-plugin-better-tailwindcss";
import importX from "eslint-plugin-import-x";
import reactHooks from "eslint-plugin-react-hooks";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
  globalIgnores([
    "dist",
    "build",
    "storybook-static",
    "coverage",
    ".react-router",
    ".shopify",
    ".claude-seo",
    "*-graphql-env.d.ts",
  ]),

  {
    files: ["**/*.{js,ts,tsx}"],
    // React Hooks' recommended set includes the React Compiler rules (purity, refs, immutability…).
    extends: [js.configs.recommended, tseslint.configs.recommended, reactHooks.configs.flat["recommended-latest"]],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      // `interface X extends Y {}` is how env.d.ts augments React Router's types.
      "@typescript-eslint/no-empty-object-type": ["error", { allowInterfaces: "with-single-extends" }],
    },
  },

  {
    files: ["**/*.{ts,tsx}"],
    extends: [betterTailwindcss.configs.recommended],
    settings: {
      "better-tailwindcss": {
        entryPoint: "app/styles/globals.css",
        // Knows `.rte` from globals.css.
        detectComponentClasses: true,
        // Matches Tailwind IntelliSense, so `max-w-[400px]` is reported as `max-w-100` like in the editor.
        rootFontSize: 16,
      },
    },
    rules: {
      // `dark` and `ivory` only switch the colour tokens (see globals.css).
      "better-tailwindcss/no-unknown-classes": ["error", { ignore: ["^dark$", "^ivory$"] }],
      "better-tailwindcss/enforce-canonical-classes": [
        "warn",
        {
          // Tailwind assumes `--radius` is 4px, but globals.css sets it to 0, so the `rounded-*` tokens are all
          // square here and its suggestions for `rounded-[…]` (like `rounded-[4px]` → `rounded-lg`) are wrong.
          ignore: ["rounded(-[a-z]+)?-\\["],
        },
      ],
      // Prettier's Tailwind plugin sorts, wraps and trims class lists already.
      "better-tailwindcss/enforce-consistent-class-order": "off",
      "better-tailwindcss/enforce-consistent-line-wrapping": "off",
      "better-tailwindcss/no-unnecessary-whitespace": "off",
    },
  },

  {
    plugins: { "import-x": importX, "simple-import-sort": simpleImportSort },
    rules: {
      "import-x/first": "error",
      "import-x/newline-after-import": "error",
      "import-x/no-duplicates": ["error", { "prefer-inline": true }],
      // Alphabetical within each group, groups in this order, no blank lines between them:
      // side effects, node:, packages, ~/ aliases, relative.
      "simple-import-sort/imports": ["error", { groups: [["^\\u0000", "^node:", "^@?\\w", "^", "^\\."]] }],
      "simple-import-sort/exports": "error",
    },
  },

  prettier,
]);

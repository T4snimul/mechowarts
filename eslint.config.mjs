import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Keep pages on the design system (see design.md).
  {
    files: ["app/**/*.tsx", "components/**/*.tsx"],
    ignores: ["components/landing/**", "components/story/**"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "JSXOpeningElement[name.name='select']",
          message: "Use Choice from @/components/shared/choice.",
        },
        {
          selector: "Literal[value=/(^|[\\s:])text-\\[[0-9.]/]",
          message:
            "Use text-title, text-section, text-base or text-sm instead of a custom size.",
        },
        {
          selector: "Literal[value=/(^|\\s)uppercase(\\s|$)/]",
          message: "Labels use sentence case.",
        },
        {
          selector:
            "Literal[value=/(^|[\\s:])(bg|text|border|fill|stroke|outline|ring|from|to|via|decoration)-(\\[#|(gray|slate|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\\d)/]",
          message:
            "Use a token of styles/theme.css, such as bg-sheet or text-action. See Colour in design.md.",
        },
        {
          selector:
            "Literal[value=/(^|\\s)(bg-background|max-w-\\[70rem\\]|rounded-2xl|rounded-3xl)(\\s|$)/]",
          message:
            "Use bg-page or bg-sheet, page-width, and rounded-xl. See design.md.",
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Unwired design prototype. It is not imported by any route.
    "components/dashboard/figma/**",
    // Installed agent skill reference material, not app code.
    ".agents/**",
  ]),
]);

export default eslintConfig;

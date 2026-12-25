import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Old local Prisma helper scripts (kept locally, not part of the site).
    "seed.js",
    "demo-seed.js",
    "seed-publications.js",
    "update-team.js",
  ]),
]);

export default eslintConfig;

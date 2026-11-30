import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig(globalIgnores(["dist/"]), js.configs.recommended, {
    files: ["**/*.ts"],
    extends: [tseslint.configs.recommended],
    languageOptions: {
        globals: globals.browser,
    },
});

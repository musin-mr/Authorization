import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

export default defineConfig(
    globalIgnores(["dist/", ".npm-cache/"]),
    js.configs.recommended,
    {
        files: ["**/*.{ts,tsx}"],
        extends: [tseslint.configs.recommended],
        languageOptions: {
            globals: globals.browser,
        },
    },
    {
        files: ["**/*.tsx"],
        extends: [reactHooks.configs.flat.recommended],
    },
);

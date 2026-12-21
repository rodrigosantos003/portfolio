import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
    ...nextVitals,
    {
        files: ["**/*.{js,jsx,mjs}"],
        rules: {
            "react/no-deprecated": "warn",
            "import/no-deprecated": "warn",
        },
    },
    globalIgnores([".next/**", "out/**", "build/**"]),
]);
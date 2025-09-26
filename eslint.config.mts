import globals from "globals";
import tseslint from "typescript-eslint";
import {defineConfig} from "eslint/config";

export default defineConfig([
    {
        files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
        languageOptions: {
            globals: globals.browser,
        },
        rules: {
            // Ajout de la règle pour les points-virgules
            semi: ["error", "always"],  // Impose l'utilisation des points-virgules
        },
    },
    tseslint.configs.recommended,
]);

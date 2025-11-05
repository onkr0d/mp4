import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
	// Global ignores
	globalIgnores([
		".next/**",
		"out/**",
		"build/**",
		"next-env.d.ts",
		".vercel/**",
		".next/**",
	]),

	// Next.js configs
	...nextVitals,
	...nextTs,

	// Custom rules
	{
		rules: {
			// One tab per indent level
			indent: ["error", "tab", { SwitchCase: 1 }],
			// Allow actual tab characters
			"no-tabs": "off",
		},
	},
]);

export default eslintConfig;

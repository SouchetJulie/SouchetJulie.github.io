import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
	plugins: [react()],
	// User site (SouchetJulie.github.io) is served from the domain root.
	base: "/",
	css: {
		modules: {
			localsConvention: "camelCaseOnly",
		},
	},
	test: {
		environment: "jsdom",
		setupFiles: ["./src/test/setup.ts"],
		include: ["src/**/*.test.{ts,tsx}", "scripts/**/*.test.ts"],
		css: { modules: { classNameStrategy: "non-scoped" } },
		coverage: {
			provider: "v8",
			include: ["src/**/*.{ts,tsx}"],
			exclude: ["src/main.tsx", "src/test/**"],
			// json-summary and json feed the coverage report on pull requests.
			reporter: ["text", "json-summary", "json"],
			reportOnFailure: true,
			// Set just below the current coverage, to catch regressions.
			thresholds: {
				lines: 95,
				functions: 92,
				branches: 80,
				statements: 94,
			},
		},
	},
});

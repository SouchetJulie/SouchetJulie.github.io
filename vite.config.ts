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
	},
});

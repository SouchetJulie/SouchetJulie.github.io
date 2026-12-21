import { describe, expect, it } from "vitest";
import { capabilities, profile } from "../content/profile.ts";
import { renderReadme } from "./render.ts";

describe("renderReadme", () => {
	it("renders the French README with French typography", () => {
		const readme = renderReadme("fr");
		expect(readme).toContain("# Bonjour, je suis Julie 👋");
		expect(readme).toContain(
			"« C'est pénible à faire à la main ? Automatisons ça. »",
		);
		expect(readme).toContain(
			"- **Plateformes self-service** : des utilisateurs",
		);
		expect(readme).toContain(
			"- **CI/CD et outillage partagé** : bibliothèques",
		);
	});

	it("renders the English README", () => {
		const readme = renderReadme("en");
		expect(readme).toContain("# Hi, I'm Julie 👋");
		expect(readme).toContain("- **Self-service platforms**: Internal users");
		expect(readme).not.toMatch(/[\p{L}*] :/u);
	});

	it("includes every capability and link", () => {
		const readme = renderReadme("fr");
		for (const capability of capabilities) {
			expect(readme).toContain(capability.title.fr);
		}
		for (const link of profile.links) {
			expect(readme).toContain(`(${link.href})`);
		}
	});

	it("lists every side project with its status", () => {
		const readme = renderReadme("en");
		expect(readme).toContain("## 🧪 Side projects");
		expect(readme).toContain("- **nyw** · *in development* — ");
		expect(readme).toContain(
			"- **Terraform plan risk analysis** · *design* — ",
		);
	});

	it("is a valid markdown table for skills", () => {
		const rows = renderReadme("en")
			.split("\n")
			.filter((line) => line.startsWith("|"));
		expect(rows.length).toBeGreaterThanOrEqual(3);
		for (const row of rows) expect(row.endsWith("|")).toBe(true);
	});
});

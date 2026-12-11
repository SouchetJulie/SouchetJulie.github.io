import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const lang of ["fr", "en"] as const) {
	test(`has no detectable accessibility violations (${lang})`, async ({
		page,
	}) => {
		await page.addInitScript(
			(value) => localStorage.setItem("lang", value),
			lang,
		);
		await page.goto("/");
		await expect(page.locator("html")).toHaveAttribute("lang", lang);
		// Entry animations fade elements in: audit the final state, not a frame.
		await page.evaluate(() =>
			Promise.all(
				document
					.getAnimations()
					.filter((a) => a.effect?.getComputedTiming().iterations !== Infinity)
					.map((a) => a.finished),
			),
		);

		const results = await new AxeBuilder({ page })
			.withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
			.analyze();
		expect(results.violations).toEqual([]);
	});
}

test("navigates through the career pipeline", async ({ page }) => {
	await page.addInitScript(() => localStorage.setItem("lang", "en"));
	await page.goto("/");

	await page.getByRole("tab", { name: /Self-service VM provisioning/ }).click();
	await expect(
		page.getByRole("tabpanel").getByRole("heading", {
			name: "Self-service VM provisioning",
		}),
	).toBeVisible();
});

test("remembers the chosen language across visits", async ({ page }) => {
	await page.goto("/");
	const toggle = page.getByRole("button", { name: /English|Français/ });
	const target = (await toggle.textContent()) === "English" ? "en" : "fr";

	await toggle.click();
	await page.reload();

	await expect(page.locator("html")).toHaveAttribute("lang", target);
});

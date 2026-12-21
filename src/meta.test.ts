import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { profile, siteUrl } from "./content/profile.ts";

const html = readFileSync(
	resolve(import.meta.dirname, "../index.html"),
	"utf8",
);
const doc = new DOMParser().parseFromString(html, "text/html");

function meta(key: string): string | null | undefined {
	return doc
		.querySelector(`meta[property="${key}"], meta[name="${key}"]`)
		?.getAttribute("content");
}

describe("social sharing metadata", () => {
	it.each([
		"og:type",
		"og:site_name",
		"og:url",
		"og:title",
		"og:description",
		"og:image",
		"og:image:alt",
		"og:locale",
		"twitter:card",
		"twitter:title",
		"twitter:description",
		"twitter:image",
	])("defines %s", (key) => {
		expect(meta(key)).toBeTruthy();
	});

	it("points to the deployed site", () => {
		expect(meta("og:url")).toBe(siteUrl);
		expect(
			doc.querySelector('link[rel="canonical"]')?.getAttribute("href"),
		).toBe(siteUrl);
	});

	it("uses the profile photo as an absolute image URL", () => {
		expect(profile.photo).toBeTruthy();
		const expected = new URL(profile.photo ?? "", siteUrl).href;
		expect(meta("og:image")).toBe(expected);
		expect(meta("twitter:image")).toBe(expected);
	});

	it("keeps Open Graph and Twitter texts in sync", () => {
		expect(meta("twitter:title")).toBe(meta("og:title"));
		expect(meta("twitter:description")).toBe(meta("og:description"));
	});
});

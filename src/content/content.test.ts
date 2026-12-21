import { describe, expect, it } from "vitest";
import { patterns, stages } from "./career.ts";
import { capabilities, learning, profile } from "./profile.ts";
import { projects } from "./projects.ts";
import { skillTiers } from "./skills.ts";
import { type Localized, languages } from "./types.ts";

/** Collects every localized value nested anywhere in the content. */
function collectLocalized(
	value: unknown,
	found: Localized[] = [],
): Localized[] {
	if (Array.isArray(value)) {
		for (const item of value) collectLocalized(item, found);
	} else if (value && typeof value === "object") {
		const keys = Object.keys(value);
		if (languages.some((lang) => keys.includes(lang))) {
			found.push(value as Localized);
		} else {
			for (const item of Object.values(value)) collectLocalized(item, found);
		}
	}
	return found;
}

describe("content", () => {
	const content = {
		profile,
		capabilities,
		learning,
		stages,
		patterns,
		skillTiers,
		projects,
	};

	it("is translated in every language", () => {
		for (const value of collectLocalized(content)) {
			for (const lang of languages) {
				expect(value[lang], JSON.stringify(value)).toMatch(/\S/);
			}
		}
	});

	it("uses unique ids", () => {
		for (const list of [
			capabilities,
			learning,
			stages,
			patterns,
			skillTiers,
			projects,
		]) {
			const ids = list.map((item) => item.id);
			expect(new Set(ids).size).toBe(ids.length);
		}
	});

	it("has exactly one running stage, at the end of the pipeline", () => {
		const running = stages.filter((stage) => stage.status === "running");
		expect(running).toHaveLength(1);
		expect(stages.at(-1)?.status).toBe("running");
	});
});

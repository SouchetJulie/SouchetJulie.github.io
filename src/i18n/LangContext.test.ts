import { afterEach, describe, expect, it, vi } from "vitest";
import { detectLang } from "./LangContext.tsx";

const setBrowserLanguage = (language: string) =>
	vi.spyOn(navigator, "language", "get").mockReturnValue(language);

describe("detectLang", () => {
	afterEach(() => {
		localStorage.clear();
		vi.restoreAllMocks();
	});

	it("prefers the saved choice", () => {
		localStorage.setItem("lang", "en");
		setBrowserLanguage("fr-FR");
		expect(detectLang()).toBe("en");
	});

	it("falls back to the browser language", () => {
		setBrowserLanguage("en-GB");
		expect(detectLang()).toBe("en");
	});

	it("ignores an unknown saved value", () => {
		localStorage.setItem("lang", "de");
		setBrowserLanguage("en-US");
		expect(detectLang()).toBe("en");
	});

	it("defaults to French for any other language", () => {
		setBrowserLanguage("de-DE");
		expect(detectLang()).toBe("fr");
	});

	it("still works when storage is unavailable", () => {
		vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
			throw new DOMException("blocked", "SecurityError");
		});
		setBrowserLanguage("en");
		expect(detectLang()).toBe("en");
	});
});

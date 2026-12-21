import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { App } from "./App.tsx";
import { stages } from "./content/career.ts";
import { projects } from "./content/projects.ts";
import { LangProvider } from "./i18n/LangContext.tsx";

const renderApp = (initial: "fr" | "en" = "fr") =>
	render(
		<LangProvider initial={initial}>
			<App />
		</LangProvider>,
	);

describe("App", () => {
	it("renders the profile in French by default", () => {
		renderApp();
		expect(
			screen.getByRole("heading", { level: 1, name: /Bonjour, je suis Julie/ }),
		).toBeInTheDocument();
		expect(document.documentElement.lang).toBe("fr");
	});

	it("switches to English and remembers the choice", async () => {
		const user = userEvent.setup();
		renderApp();

		await user.click(screen.getByRole("button", { name: "English" }));

		expect(
			screen.getByRole("heading", { level: 1, name: /Hi, I'm Julie/ }),
		).toBeInTheDocument();
		expect(document.documentElement.lang).toBe("en");
		expect(localStorage.getItem("lang")).toBe("en");
	});
});

describe("Projects", () => {
	it("shows one card per side project, with its status", () => {
		renderApp("en");
		const section = screen
			.getByRole("heading", { level: 2, name: "Side projects" })
			.closest("section");
		expect(section).not.toBeNull();
		const cards = within(section as HTMLElement).getAllByRole("heading", {
			level: 3,
		});
		expect(cards).toHaveLength(projects.length);
		expect(
			within(section as HTMLElement).getByText("in development"),
		).toBeInTheDocument();
	});
});

describe("Pipeline", () => {
	it("shows one tab per career stage, the first one selected", () => {
		renderApp("en");
		const tabs = screen.getAllByRole("tab");
		expect(tabs).toHaveLength(stages.length);
		expect(tabs[0]).toHaveAttribute("aria-selected", "true");
		expect(
			within(screen.getByRole("tabpanel")).getByRole("heading", {
				name: "Education",
			}),
		).toBeInTheDocument();
	});

	it("shows a stage's details when its tab is clicked", async () => {
		const user = userEvent.setup();
		renderApp("en");

		await user.click(
			screen.getByRole("tab", { name: /Jenkins modernisation/ }),
		);

		const panel = screen.getByRole("tabpanel");
		expect(
			within(panel).getByRole("heading", { name: "Jenkins modernisation" }),
		).toBeInTheDocument();
		expect(within(panel).getByText("On-demand Docker agents.")).toBeVisible();
	});

	it("supports keyboard navigation between stages", async () => {
		const user = userEvent.setup();
		renderApp("en");
		const tabs = screen.getAllByRole("tab");

		tabs[0]?.focus();
		await user.keyboard("{ArrowRight}");
		expect(tabs[1]).toHaveFocus();
		expect(tabs[1]).toHaveAttribute("aria-selected", "true");

		await user.keyboard("{End}");
		expect(tabs.at(-1)).toHaveFocus();

		await user.keyboard("{ArrowRight}");
		expect(tabs[0]).toHaveFocus();
	});
});

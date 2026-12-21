export const languages = ["fr", "en"] as const;
export type Lang = (typeof languages)[number];

/** A piece of text available in every supported language. */
export type Localized = Record<Lang, string>;

export interface Link {
	id: string;
	label: Localized;
	href: string;
	/** Short text shown for the URL in the README. */
	display: string;
	/** Emoji used in the generated README. */
	emoji: string;
}

export interface Profile {
	name: string;
	initials: string;
	/** Optional photo, relative to `public/`. Initials are shown otherwise. */
	photo?: string;
	greeting: Localized;
	title: Localized;
	intro: Localized[];
	motto: Localized;
	links: Link[];
}

export interface Capability {
	id: string;
	title: Localized;
	description: Localized;
}

export type StageStatus = "success" | "running";

export interface Stage {
	id: string;
	/** Short CI-style label shown on the pipeline node. */
	label: string;
	status: StageStatus;
	title: Localized;
	/** Optional period, e.g. "2021 – 2023". */
	period?: Localized;
	summary: Localized;
	highlights: Localized[];
	stack: string[];
}

export interface Pattern {
	id: string;
	problem: Localized;
	answer: Localized;
}

export interface SkillTier {
	id: string;
	level: Localized;
	/** Plain strings are technology names, identical in every language. */
	skills: (string | Localized)[];
}

export interface LearningItem {
	id: string;
	emoji: string;
	text: Localized;
}

export interface Seeking {
	roles: Localized;
	conditions: Localized;
}

export type ProjectStatus = "design" | "in-progress" | "usable";

export interface Project {
	id: string;
	/** Plain strings are names, identical in every language. */
	name: string | Localized;
	description: Localized;
	status: ProjectStatus;
	stack: string[];
	/** Omitted while the repository is private. */
	href?: string;
}

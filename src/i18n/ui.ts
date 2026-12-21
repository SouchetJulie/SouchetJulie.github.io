import type { Localized } from "../content/types.ts";

/** Interface labels, kept apart from the profile content. */
export const ui = {
	skipLink: { fr: "Aller au contenu", en: "Skip to content" },
	navLabel: { fr: "Navigation principale", en: "Main navigation" },
	switchLanguage: { fr: "Read in English", en: "Lire en français" },
	nav: {
		about: { fr: "Profil", en: "About" },
		career: { fr: "Parcours", en: "Career" },
		skills: { fr: "Compétences", en: "Skills" },
		projects: { fr: "Projets", en: "Projects" },
		contact: { fr: "Contact", en: "Contact" },
	},
	sections: {
		whatIDo: { fr: "Ce que je fais", en: "What I do" },
		career: { fr: "Mon parcours, en pipeline", en: "My career, as a pipeline" },
		careerHint: {
			fr: "Sélectionnez une étape pour voir le détail.",
			en: "Select a stage to see the details.",
		},
		patterns: { fr: "Problème → solution", en: "Problem → solution" },
		patternsIntro: {
			fr: "Le même réflexe revient souvent : réduire la complexité.",
			en: "The same instinct keeps coming back: reduce complexity.",
		},
		skills: { fr: "Boîte à outils", en: "Toolbox" },
		projects: { fr: "Projets perso", en: "Side projects" },
		now: { fr: "Et maintenant ?", en: "What now?" },
		learning: { fr: "En ce moment", en: "Currently learning" },
		seeking: { fr: "Ce que je recherche", en: "What I'm looking for" },
		contact: { fr: "Me retrouver", en: "Find me" },
	},
	pipeline: {
		passed: { fr: "réussie", en: "passed" },
		running: { fr: "en cours", en: "in progress" },
		summary: {
			fr: "{passed} étapes réussies · 1 en cours",
			en: "{passed} stages passed · 1 in progress",
		},
		stack: { fr: "Technologies", en: "Stack" },
	},
	projects: {
		status: {
			design: { fr: "conception", en: "design" },
			"in-progress": { fr: "en développement", en: "in development" },
			usable: { fr: "utilisable", en: "usable" },
		},
		source: { fr: "Voir le code", en: "View the code" },
		private: {
			fr: "Dépôt privé pour l'instant",
			en: "Private repository for now",
		},
	},
	patterns: {
		problem: { fr: "Problème : ", en: "Problem: " },
		answer: { fr: "Ma réponse : ", en: "My answer: " },
	},
	footer: {
		builtWith: {
			fr: "Conçu avec React, TypeScript et Vite. Testé, puis déployé par GitHub Actions.",
			en: "Built with React, TypeScript and Vite. Tested and deployed by GitHub Actions.",
		},
		source: { fr: "Code source", en: "Source code" },
	},
} satisfies Record<
	string,
	Localized | Record<string, Localized | Record<string, Localized>>
>;

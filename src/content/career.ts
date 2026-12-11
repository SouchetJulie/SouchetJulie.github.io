import type { Localized, Pattern, Stage } from "./types.ts";

/** Period shared by every stage of the current permanent position. */
const permanentRole: Localized = {
	fr: "EasyVista · CDI depuis sept. 2023 · DevOps Engineer depuis fin 2025",
	en: "EasyVista · Permanent role since Sept. 2023 · DevOps Engineer since late 2025",
};

/**
 * Career, presented as a CI pipeline: each stage is a chapter.
 * Add a `period` to a stage to display its dates.
 */
export const stages: Stage[] = [
	{
		id: "education",
		label: "setup",
		status: "success",
		title: {
			fr: "Formation",
			en: "Education",
		},
		period: {
			fr: "2011 – 2023",
			en: "2011 – 2023",
		},
		summary: {
			fr: "Un mastère (Bac+5) en ingénierie web et mobile, suivi en alternance, après un titre professionnel de développeuse chez Simplon et une licence informatique.",
			en: "A master's degree in web and mobile engineering, earned as a work-study student, after a professional developer certification from Simplon and a bachelor's degree in computer science.",
		},
		highlights: [
			{
				fr: "Mastère Ingénierie Web et Mobile, niveau Bac+5, à l'Institut de l'Internet et du Multimédia (2021 – 2023), en alternance chez EasyVista.",
				en: "Master's degree in Web and Mobile Engineering (five-year post-secondary level) at the Institut de l'Internet et du Multimédia (2021 – 2023), as a work-study student at EasyVista.",
			},
			{
				fr: "Titre professionnel Développeur Web & Mobile, niveau Bac+2, chez Simplon (2020 – 2021), avec ses projets de formation et un stage chez Schneider Electric.",
				en: "Web & Mobile Developer professional certification (two-year post-secondary level) at Simplon (2020 – 2021), with its training projects and an internship at Schneider Electric.",
			},
			{
				fr: "Licence informatique (2011 – 2014).",
				en: "Bachelor's degree in computer science (2011 – 2014).",
			},
		],
		stack: ["JavaScript", "HTML / CSS", "React", "Node.js"],
	},
	{
		id: "typescript-app",
		label: "build",
		status: "success",
		title: {
			fr: "Plateforme interne de R&D, en TypeScript / React / Node.js",
			en: "Internal R&D platform, in TypeScript / React / Node.js",
		},
		period: {
			fr: "EasyVista · Développeuse Fullstack en alternance · sept. 2021 – août 2023",
			en: "EasyVista · Full-stack developer, work-study · Sept. 2021 – Aug. 2023",
		},
		summary: {
			fr: "Reprise de la plateforme interne de R&D déjà existante : d'abord encadrée par mon tuteur, puis en totale autonomie, en tant que principale développeuse.",
			en: "Took over the existing internal R&D platform: first under my mentor's supervision, then fully on my own, as its main developer.",
		},
		highlights: [
			{
				fr: "Validation des entrées renforcée, logs ajoutés pour l'observabilité, tests mis en place.",
				en: "Strengthened input validation, added logging for observability, and introduced tests.",
			},
			{
				fr: "Introduction d'un linter, puis migration vers un outil plus adapté quelques années plus tard.",
				en: "Introduced a linter, then migrated to a better-suited tool a few years later.",
			},
			{
				fr: "Étude comparative des outils de monorepo, puis migration.",
				en: "Compared monorepo tools, then carried out the migration.",
			},
			{
				fr: "Conception et mise en place de la pipeline CI/CD.",
				en: "Designed and implemented the CI/CD pipeline.",
			},
		],
		stack: ["TypeScript", "React", "Node.js", "Jenkins", "GitHub Actions"],
	},
	{
		id: "jenkins",
		label: "platform",
		status: "success",
		title: {
			fr: "Modernisation de Jenkins",
			en: "Jenkins modernisation",
		},
		period: permanentRole,
		summary: {
			fr: "Contribution à la mise en place d'un Jenkins moderne, avec des outils partagés encore largement utilisés aujourd'hui, et réutilisés au-delà de leur périmètre initial.",
			en: "Helped build a modern Jenkins setup, with shared tools that are still widely used today, and have been reused well beyond their original scope.",
		},
		highlights: [
			{
				fr: "Agents Docker provisionnés à la demande.",
				en: "On-demand Docker agents.",
			},
			{
				fr: "Script d'administration pour gérer finement les rôles et les permissions.",
				en: "An admin script for fine-grained management of roles and permissions.",
			},
			{
				fr: "Bibliothèques partagées : démarrage plus rapide des agents, opérations standardisées, notifications Teams en cas d'échec.",
				en: "Shared libraries: faster agent start-up, standardised operations, and Teams notifications on failure.",
			},
			{
				fr: "Notifications étendues à la production et aux pipelines qui attendent une intervention humaine.",
				en: "Extended notifications to production and to pipelines waiting for human input.",
			},
		],
		stack: ["Jenkins", "Groovy", "Docker", "Microsoft Teams"],
	},
	{
		id: "self-service",
		label: "automate",
		status: "success",
		title: {
			fr: "Provisioning de VM en self-service",
			en: "Self-service VM provisioning",
		},
		period: permanentRole,
		summary: {
			fr: "Des scripts Python legacy transformés en une chaîne d'automatisation complète, de l'interface utilisateur jusqu'au retour du résultat dans le ticket.",
			en: "Legacy Python scripts turned into a complete automation chain, from the user interface all the way to the result posted back on the ticket.",
		},
		highlights: [
			{
				fr: "Réécriture progressive des scripts en modules configurables, orchestrés par Jenkins.",
				en: "Gradually rewrote the scripts as configurable modules, orchestrated by Jenkins.",
			},
			{
				fr: "Intégration avec une application web en self-service et avec l'outil de ticketing, dans les deux sens.",
				en: "Integrated with a self-service web application and with the ticketing tool, in both directions.",
			},
			{
				fr: "Interfaces, formats de configuration, contrats d'entrée/sortie et gestion des erreurs définis par mes soins.",
				en: "Defined the interfaces, configuration formats, input/output contracts and error handling myself.",
			},
			{
				fr: "Évolutions importantes pour intégrer un nouveau produit.",
				en: "Major changes to support a new product.",
			},
		],
		stack: ["Python", "Jenkins", "REST APIs", "Ticketing"],
	},
	{
		id: "multi-cloud",
		label: "deploy",
		status: "success",
		title: {
			fr: "Passage au multi-cloud",
			en: "Moving to multi-cloud",
		},
		period: permanentRole,
		summary: {
			fr: "Lors du passage d'une infrastructure mono-cloud à une architecture multi-cloud, j'ai adapté mes pipelines pour qu'elles dépendent le moins possible du fournisseur.",
			en: "When the infrastructure moved from a single cloud to a multi-cloud setup, I adapted my pipelines to depend as little as possible on the provider.",
		},
		highlights: [
			{
				fr: "Authentification dynamique et configurable.",
				en: "Dynamic, configurable authentication.",
			},
			{
				fr: "Gestion des secrets et des permissions adaptée à chaque environnement, de façon transverse aux applications, pipelines et scripts.",
				en: "Secret and permission management adapted to each environment, consistently across applications, pipelines and scripts.",
			},
			{
				fr: "Principalement sur AWS, avec aussi OCI et Azure.",
				en: "Mostly on AWS, with OCI and Azure as well.",
			},
			{
				fr: "Un nouvel environnement = deux fichiers de configuration, plus un adaptateur si besoin.",
				en: "A new environment = two configuration files, plus an adapter if needed.",
			},
		],
		stack: ["AWS", "OCI", "Azure", "Jenkins", "Python"],
	},
	{
		id: "team",
		label: "review",
		status: "success",
		title: {
			fr: "Pratiques d'équipe et DX",
			en: "Team practices and DX",
		},
		period: permanentRole,
		summary: {
			fr: "Sans rôle officiel, j'ai fait évoluer les habitudes de l'équipe par des outils et des initiatives concrètes.",
			en: "Without any formal role, I changed how the team works through concrete tools and initiatives.",
		},
		highlights: [
			{
				fr: "Promotion de la revue de code, jusqu'à ce qu'elle devienne un réflexe collectif.",
				en: "Advocated code review until it became a team habit.",
			},
			{
				fr: "Workflows et règles GitHub, petits outils pour simplifier le quotidien des développeurs.",
				en: "GitHub workflows and rules, plus small tools that make developers' daily work easier.",
			},
			{
				fr: "Refactoring spontané d'une pipeline qui déploie des applications, de Docker Compose jusqu'à leur mise à disposition dans ArgoCD : plus configurable, migrée vers le nouveau Jenkins, et un build passé de plus d'une heure à environ 15 minutes.",
				en: "Refactored, on my own initiative, a pipeline that deploys applications from Docker Compose through to their release in ArgoCD: more configurable, moved to the new Jenkins, and its build time cut from over an hour to about 15 minutes.",
			},
			{
				fr: "Chaque outil livré avec son contexte, sa documentation, ses tests et une demande de retours.",
				en: "Every tool shipped with its context, documentation, tests and a request for feedback.",
			},
		],
		stack: ["GitHub", "Docker Compose", "ArgoCD", "Documentation"],
	},
	{
		id: "next",
		label: "next",
		status: "running",
		title: {
			fr: "Prochaine étape",
			en: "What's next",
		},
		summary: {
			fr: "Je cherche un poste de Platform Engineer orienté développement : concevoir des outils plutôt que faire du support.",
			en: "I'm looking for a development-focused Platform Engineer role: building tools rather than doing support.",
		},
		highlights: [
			{
				fr: "Platform Engineer, DevOps orientée tooling ou Developer Experience Engineer.",
				en: "Platform Engineer, tooling-focused DevOps or Developer Experience Engineer.",
			},
			{
				fr: "Full remote de préférence.",
				en: "Fully remote preferred.",
			},
		],
		stack: ["Python", "AWS", "Kubernetes", "GitHub Actions"],
	},
];

/** Recurring pattern in my work: a pain point, and the answer I built for it. */
export const patterns: Pattern[] = [
	{
		id: "legacy",
		problem: {
			fr: "Scripts legacy difficiles à maintenir",
			en: "Legacy scripts that are hard to maintain",
		},
		answer: {
			fr: "Modules Python configurables",
			en: "Configurable Python modules",
		},
	},
	{
		id: "reuse",
		problem: {
			fr: "Pipelines difficiles à réutiliser",
			en: "Pipelines that are hard to reuse",
		},
		answer: {
			fr: "Fonctions et bibliothèques partagées",
			en: "Shared functions and libraries",
		},
	},
	{
		id: "clouds",
		problem: {
			fr: "Multiplication des environnements cloud",
			en: "A growing number of cloud environments",
		},
		answer: {
			fr: "Configuration et adaptateurs",
			en: "Configuration and adapters",
		},
	},
	{
		id: "ux",
		problem: {
			fr: "Pipelines difficiles à utiliser",
			en: "Pipelines that are hard to use",
		},
		answer: {
			fr: "Paramètres dynamiques et retours lisibles",
			en: "Dynamic parameters and readable feedback",
		},
	},
	{
		id: "sensitive",
		problem: {
			fr: "Opérations sensibles",
			en: "Sensitive operations",
		},
		answer: {
			fr: "Validation humaine et notifications",
			en: "Human approval and notifications",
		},
	},
	{
		id: "manual",
		problem: {
			fr: "Processus manuels",
			en: "Manual processes",
		},
		answer: {
			fr: "Self-service et automatisation",
			en: "Self-service and automation",
		},
	},
];

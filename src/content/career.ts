import type { Pattern, Stage } from "./types.ts";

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
		summary: {
			fr: "Licence informatique, titre professionnel de développeuse obtenu chez Simplon, et un stage chez Schneider Electric.",
			en: "A bachelor's degree in computer science, a professional developer certification from Simplon, and an internship at Schneider Electric.",
		},
		highlights: [
			{
				fr: "Projets de formation chez Simplon.",
				en: "Training projects at Simplon.",
			},
			{
				fr: "Stage chez Schneider Electric.",
				en: "Internship at Schneider Electric.",
			},
		],
		stack: ["JavaScript", "HTML / CSS", "React", "Node.js"],
	},
	{
		id: "typescript-app",
		label: "build",
		status: "success",
		title: {
			fr: "Application TypeScript / React / Node.js",
			en: "TypeScript / React / Node.js application",
		},
		summary: {
			fr: "Reprise d'une application existante en alternance, d'abord encadrée par mon tuteur, puis en totale autonomie.",
			en: "Took over an existing application as a work-study student, first under my mentor's supervision, then fully on my own.",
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
		stack: ["TypeScript", "React", "Node.js", "CI/CD"],
	},
	{
		id: "jenkins",
		label: "platform",
		status: "success",
		title: {
			fr: "Modernisation de Jenkins",
			en: "Jenkins modernisation",
		},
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
				fr: "Gestion des secrets adaptée à chaque environnement.",
				en: "Secret management adapted to each environment.",
			},
			{
				fr: "Un nouvel environnement = deux fichiers de configuration, plus un adaptateur si besoin.",
				en: "A new environment = two configuration files, plus an adapter if needed.",
			},
		],
		stack: ["Terraform", "Terragrunt", "Jenkins", "Python"],
	},
	{
		id: "team",
		label: "review",
		status: "success",
		title: {
			fr: "Pratiques d'équipe et DX",
			en: "Team practices and DX",
		},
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
				fr: "Refactoring spontané d'une pipeline de déploiement de Docker Compose vers ArgoCD, avec des builds plus rapides.",
				en: "Refactored, on my own initiative, a deployment pipeline going from Docker Compose to ArgoCD, with faster builds.",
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

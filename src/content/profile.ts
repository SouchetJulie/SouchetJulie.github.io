import type { Capability, LearningItem, Profile, Seeking } from "./types.ts";

export const siteUrl = "https://juliesouchet.online/";

export const profile: Profile = {
	name: "Julie Souchet",
	photo: "/avatar.jpg",
	initials: "JS",
	greeting: {
		fr: "Bonjour, je suis Julie",
		en: "Hi, I'm Julie",
	},
	title: {
		fr: "Ingénieure DevOps orientée Platform Engineering, avec une forte part de développement logiciel.",
		en: "DevOps Engineer focused on Platform Engineering, with a strong software engineering side.",
	},
	intro: [
		{
			fr: "Je conçois et je développe les outils qui automatisent les processus techniques et qui facilitent le travail des équipes de développement. Ces outils sont utilisés par une bonne partie de l'entreprise, des équipes de développement jusqu'à la production.",
			en: "I design and build the tools that automate technical processes and make development teams' work easier. They are used across much of the company, from development teams all the way to production.",
		},
		{
			fr: "Ma méthode : partir de l'existant, repérer ses limites, puis le rendre plus fiable, plus maintenable et plus simple à utiliser.",
			en: "My approach: start from what already exists, find where it falls short, then make it more reliable, easier to maintain and simpler to use.",
		},
	],
	motto: {
		fr: "C'est pénible à faire à la main ? Automatisons ça.",
		en: "Tedious to do by hand? Let's automate it.",
	},
	links: [
		{
			id: "linkedin",
			label: { fr: "LinkedIn", en: "LinkedIn" },
			href: "https://www.linkedin.com/in/julie-souchet-33baa81b2/",
			display: "julie-souchet",
			emoji: "🔗",
		},
		{
			id: "github",
			label: { fr: "GitHub", en: "GitHub" },
			href: "https://github.com/SouchetJulie",
			display: "SouchetJulie",
			emoji: "😺",
		},
	],
};

export const capabilities: Capability[] = [
	{
		id: "end-to-end",
		title: {
			fr: "Automatisation de bout en bout",
			en: "End-to-end automation",
		},
		description: {
			fr: "Je relie une application web, des pipelines Jenkins, des modules Python et un outil de ticketing, en définissant moi-même les interfaces, les formats de configuration, les contrats d'entrée/sortie et la gestion des erreurs. Exemple : un processus de déploiement qui occupait une personne toute une journée se lance désormais seul ; la pipeline exécute les opérations, consigne les résultats et prévient les parties prenantes.",
			en: "I connect a web application, Jenkins pipelines, Python modules and a ticketing tool, and I define the interfaces, configuration formats, input/output contracts and error handling myself. For example, a deployment process that used to take someone a full day of manual work now runs on its own: the pipeline carries out the operations, records the results and notifies the stakeholders.",
		},
	},
	{
		id: "self-service",
		title: {
			fr: "Plateformes self-service",
			en: "Self-service platforms",
		},
		description: {
			fr: "Des utilisateurs internes déclenchent eux-mêmes le provisioning de machines virtuelles, et les résultats remontent automatiquement dans leurs tickets.",
			en: "Internal users provision virtual machines on their own, and the results are reported back to their tickets automatically.",
		},
	},
	{
		id: "shared-tooling",
		title: {
			fr: "CI/CD et outillage partagé",
			en: "CI/CD and shared tooling",
		},
		description: {
			fr: "Bibliothèques Jenkins communes, agents Docker éphémères, notifications Teams, et une étape de planification et de validation humaine dans une pipeline d'infrastructure critique.",
			en: "Shared Jenkins libraries, ephemeral Docker agents, Teams notifications, and a planning and human approval step in a critical infrastructure pipeline.",
		},
	},
	{
		id: "multi-cloud",
		title: {
			fr: "Abstraction multi-cloud",
			en: "Multi-cloud abstraction",
		},
		description: {
			fr: "Authentification, gestion des secrets et permissions rendues configurables ; un nouvel environnement s'ajoute avec deux fichiers de configuration (et, si besoin, un adaptateur).",
			en: "Authentication, secret management and permissions made configurable: adding a new environment takes two configuration files (plus an adapter, when needed).",
		},
	},
	{
		id: "cloud",
		title: {
			fr: "Pratique du cloud",
			en: "Hands-on cloud",
		},
		description: {
			fr: "Principalement AWS, avec EC2 et IAM comme points forts, ainsi que S3, Secrets Manager, ECR, CloudFormation, EFS, SSM, VPC, Route 53, Lambda, CloudWatch et Bedrock ; plus ponctuellement OCI et Azure. De la configuration des ressources à leur intégration dans les outils et pipelines d'automatisation.",
			en: "Mostly AWS, with EC2 and IAM as my strongest areas, plus S3, Secrets Manager, ECR, CloudFormation, EFS, SSM, VPC, Route 53, Lambda, CloudWatch and Bedrock; OCI and Azure more occasionally. From configuring resources to integrating them into automation tools and pipelines.",
		},
	},
	{
		id: "legacy",
		title: {
			fr: "Modernisation de code legacy",
			en: "Legacy code modernisation",
		},
		description: {
			fr: "Des scripts Python historiques réécrits sous forme de modules configurables et testables.",
			en: "Legacy Python scripts rewritten as configurable, testable modules.",
		},
	},
	{
		id: "dx",
		title: {
			fr: "Developer Experience",
			en: "Developer Experience",
		},
		description: {
			fr: "Paramètres dynamiques, retours lisibles, documentation complète, et promotion de la revue de code jusqu'à ce qu'elle devienne un réflexe dans l'équipe.",
			en: "Dynamic parameters, readable feedback, thorough documentation, and advocating code review until it became second nature for the team.",
		},
	},
	{
		id: "agentic",
		title: {
			fr: "Agentic engineering",
			en: "Agentic engineering",
		},
		description: {
			fr: "Je développe avec des agents de code (Claude Code) dans un cadre que j'ai conçu : règles et verrous, bac à sable, agents spécialisés, mémoire de projet. Je cadre, je découpe, je relis chaque changement : l'agent accélère, la conception et la qualité restent les miennes.",
			en: "I build software with coding agents (Claude Code) inside a framework I designed: rules and guardrails, a sandbox, specialised agents and project memory. I scope the work, break it down and review every change: the agent speeds things up, while design and quality stay mine.",
		},
	},
];

export const learning: LearningItem[] = [
	{
		id: "python",
		emoji: "🐍",
		text: {
			fr: "Python avancé : typage, architecture, tests, packaging",
			en: "Advanced Python: typing, architecture, testing, packaging",
		},
	},
	{
		id: "aws",
		emoji: "☁️",
		text: {
			fr: "Préparation de la certification AWS CloudOps Engineer Associate",
			en: "Preparing for an AWS CloudOps Engineer Associate certification",
		},
	},
	{
		id: "kubernetes",
		emoji: "☸️",
		text: {
			fr: "Pratique de Kubernetes et Helm",
			en: "Hands-on practice with Kubernetes and Helm",
		},
	},
	{
		id: "github-actions",
		emoji: "⚙️",
		text: {
			fr: "GitHub Actions, en complément de Jenkins (ce site en est l'exemple)",
			en: "GitHub Actions, alongside Jenkins (this very site is an example)",
		},
	},
];

export const seeking: Seeking = {
	roles: {
		fr: "Un poste de Platform Engineer, DevOps Engineer orientée tooling ou Developer Experience Engineer, où l'essentiel du temps passe dans la conception et le développement d'outils, avec un support limité et organisé.",
		en: "A Platform Engineer, tooling-focused DevOps Engineer or Developer Experience Engineer role, where most of the time goes into designing and building tools, with limited and well-organised support duties.",
	},
	conditions: {
		fr: "Full remote de préférence.",
		en: "Fully remote preferred.",
	},
};

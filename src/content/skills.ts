import type { SkillTier } from "./types.ts";

/**
 * Skills grouped by honest level of practice, rather than star ratings.
 */
export const skillTiers: SkillTier[] = [
	{
		id: "daily",
		level: {
			fr: "Pratique quotidienne",
			en: "Daily practice",
		},
		skills: [
			"Python",
			"Jenkins (Groovy, shared libraries)",
			"Git",
			"CI/CD",
			"Docker",
			"Terraform / Terragrunt",
			{ fr: "Documentation technique", en: "Technical writing" },
		],
	},
	{
		id: "hands-on",
		level: {
			fr: "Expérience concrète",
			en: "Hands-on experience",
		},
		skills: [
			"TypeScript / JavaScript",
			"React",
			"Node.js",
			"Docker Compose",
			"GitHub (workflows, rulesets)",
		],
	},
	{
		id: "familiar",
		level: {
			fr: "Familiarité",
			en: "Familiar with",
		},
		skills: [
			"Kubernetes",
			"Helm",
			"ArgoCD / GitOps",
			"Elastic",
			"Grafana",
			"Loki",
			"Prometheus",
		],
	},
];

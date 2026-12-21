import type { SkillTier } from "./types.ts";

/**
 * Skills grouped by honest level of practice, rather than star ratings.
 */
export const skillTiers: SkillTier[] = [
	{
		id: "proficient",
		level: {
			fr: "Autonome",
			en: "Self-sufficient",
		},
		skills: [
			"Python",
			"TypeScript / JavaScript",
			"React",
			"Node.js",
			"Shell / Bash",
			"Git",
			"Claude Code (agentic engineering)",
			{ fr: "Documentation technique", en: "Technical writing" },
		],
	},
	{
		id: "hands-on",
		level: {
			fr: "Bonne maîtrise",
			en: "Solid experience",
		},
		skills: [
			"Jenkins (Groovy, shared libraries)",
			"GitHub Actions",
			"Docker",
			"Docker Compose",
			"Terraform / Terragrunt",
			"AWS (EC2, IAM, S3, Secrets Manager, ECR, CloudFormation…)",
		],
	},
	{
		id: "familiar",
		level: {
			fr: "Notions et usage ponctuel",
			en: "Familiar with",
		},
		skills: [
			"OCI",
			"Azure",
			"Kubernetes",
			"Helm",
			"ArgoCD / GitOps",
			"Elastic",
			"Grafana",
			"Loki",
			"Prometheus",
			"SQL",
		],
	},
];

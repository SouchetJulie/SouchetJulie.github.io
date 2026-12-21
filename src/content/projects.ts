import type { Project } from "./types.ts";

/** Side projects, with an honest status. */
export const projects: Project[] = [
	{
		id: "nyw",
		name: "nyw",
		description: {
			fr: "Revue de code adversariale à budget borné, open source : un relecteur et un critique LLM s'affrontent, un orchestrateur déterministe tranche. Conception terminée, premier jalon en cours.",
			en: "Open-source adversarial code review on a bounded budget: an LLM reviewer and critic challenge each other, and a deterministic orchestrator decides. Design done, first milestone under way.",
		},
		status: "in-progress",
		stack: ["Go", "GitHub Actions", "LLM APIs"],
		href: "https://github.com/SouchetJulie/nyw",
	},
	{
		id: "plan-risk",
		name: {
			fr: "Analyse de risque des plans Terraform",
			en: "Terraform plan risk analysis",
		},
		description: {
			fr: "CLI qui classe par risque chaque changement d'un plan Terragrunt/Terraform et échoue au-delà d'un seuil, pour l'utiliser en CI. Architecture décidée (7 ADR), code pas encore commencé.",
			en: "A CLI that ranks each change in a Terragrunt/Terraform plan by risk and fails above a threshold, for use in CI. Architecture settled (7 ADRs), code not started yet.",
		},
		status: "design",
		stack: ["Go", "CEL", "Terraform / Terragrunt"],
	},
	{
		id: "image-compressor",
		name: "image-compressor",
		description: {
			fr: "Script qui compresse en WebP toutes les images d'une arborescence, en ignorant les gains trop faibles et en gardant les originaux par défaut.",
			en: "A script that compresses every image in a directory tree to WebP, skipping negligible gains and keeping the originals by default.",
		},
		status: "usable",
		stack: ["Zsh"],
		href: "https://github.com/SouchetJulie/image-compressor",
	},
	{
		id: "portfolio",
		name: { fr: "Ce site", en: "This website" },
		description: {
			fr: "Site bilingue dont le contenu génère aussi mon README de profil GitHub. Testé (unitaire, accessibilité, Lighthouse) puis déployé par GitHub Actions.",
			en: "A bilingual site whose content also generates my GitHub profile README. Tested (unit, accessibility, Lighthouse) and deployed by GitHub Actions.",
		},
		status: "usable",
		stack: ["React", "TypeScript", "Vite", "GitHub Actions"],
		href: "https://github.com/SouchetJulie/SouchetJulie.github.io",
	},
];

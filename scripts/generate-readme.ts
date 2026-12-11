/**
 * Generates the GitHub profile README (SouchetJulie/SouchetJulie) from the
 * site content.
 *
 *   pnpm readme                      # print the French README
 *   pnpm readme --lang en            # print the English README
 *   pnpm readme --out ../SouchetJulie/README.md
 */
import { writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { type Lang, languages } from "../src/content/types.ts";
import { renderReadme } from "../src/readme/render.ts";

const { values } = parseArgs({
	options: {
		lang: { type: "string", default: "fr" },
		out: { type: "string" },
	},
});

if (!languages.includes(values.lang as Lang)) {
	console.error(
		`Unknown language "${values.lang}". Use: ${languages.join(", ")}`,
	);
	process.exit(1);
}

const readme = renderReadme(values.lang as Lang);

if (values.out) {
	writeFileSync(values.out, readme);
	console.error(`README written to ${values.out}`);
} else {
	process.stdout.write(readme);
}

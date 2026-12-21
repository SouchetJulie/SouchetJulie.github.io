import styles from "./App.module.css";
import { Header } from "./components/Header.tsx";
import { Hero } from "./components/Hero.tsx";
import { Pipeline } from "./components/Pipeline.tsx";
import { Section } from "./components/Section.tsx";
import {
	Capabilities,
	Contact,
	Now,
	Patterns,
	Projects,
	Skills,
} from "./components/Sections.tsx";
import { useLang } from "./i18n/LangContext.tsx";
import { ui } from "./i18n/ui.ts";

export function App() {
	const { t } = useLang();

	return (
		<>
			<Header />
			<main id="main" className={styles.main}>
				<Hero />
				<Section id="what-i-do" title={t(ui.sections.whatIDo)}>
					<Capabilities />
				</Section>
				<Section
					id="career"
					title={t(ui.sections.career)}
					intro={t(ui.sections.careerHint)}
				>
					<Pipeline />
				</Section>
				<Section
					id="patterns"
					title={t(ui.sections.patterns)}
					intro={t(ui.sections.patternsIntro)}
				>
					<Patterns />
				</Section>
				<Section id="skills" title={t(ui.sections.skills)}>
					<Skills />
				</Section>
				<Section id="projects" title={t(ui.sections.projects)}>
					<Projects />
				</Section>
				<Section id="now" title={t(ui.sections.now)}>
					<Now />
				</Section>
				<Section id="contact" title={t(ui.sections.contact)}>
					<Contact />
				</Section>
			</main>
			<footer className={styles.footer}>
				<p>{t(ui.footer.builtWith)}</p>
				<a href="https://github.com/SouchetJulie/SouchetJulie.github.io">
					{t(ui.footer.source)}
				</a>
			</footer>
		</>
	);
}

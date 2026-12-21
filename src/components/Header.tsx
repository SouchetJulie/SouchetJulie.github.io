import type { Lang } from "../content/types.ts";
import { useLang } from "../i18n/LangContext.tsx";
import { ui } from "../i18n/ui.ts";
import styles from "./Header.module.css";

const otherLang: Record<Lang, { code: Lang; name: string }> = {
	fr: { code: "en", name: "English" },
	en: { code: "fr", name: "Français" },
};

export function Header() {
	const { lang, setLang, t } = useLang();
	const next = otherLang[lang];

	return (
		<header className={styles.header}>
			<a className={styles.skip} href="#main">
				{t(ui.skipLink)}
			</a>
			<div className={styles.inner}>
				<a className={styles.logo} href="#about">
					~/julie
				</a>
				<nav aria-label={t(ui.navLabel)} className={styles.nav}>
					<a href="#about">{t(ui.nav.about)}</a>
					<a href="#career">{t(ui.nav.career)}</a>
					<a href="#skills">{t(ui.nav.skills)}</a>
					<a href="#projects">{t(ui.nav.projects)}</a>
					<a href="#contact">{t(ui.nav.contact)}</a>
				</nav>
				<button
					type="button"
					className={styles.lang}
					onClick={() => setLang(next.code)}
					title={t(ui.switchLanguage)}
				>
					<span lang={next.code}>{next.name}</span>
				</button>
			</div>
		</header>
	);
}

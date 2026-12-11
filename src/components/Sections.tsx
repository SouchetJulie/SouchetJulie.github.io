import { patterns } from "../content/career.ts";
import {
	capabilities,
	learning,
	profile,
	seeking,
} from "../content/profile.ts";
import { skillTiers } from "../content/skills.ts";
import { useLang } from "../i18n/LangContext.tsx";
import { ui } from "../i18n/ui.ts";
import styles from "./Sections.module.css";

export function Capabilities() {
	const { t } = useLang();
	return (
		<ul className={styles.grid}>
			{capabilities.map((c) => (
				<li key={c.id} className={styles.card}>
					<h3 className={styles.cardTitle}>{t(c.title)}</h3>
					<p className={styles.cardText}>{t(c.description)}</p>
				</li>
			))}
		</ul>
	);
}

export function Patterns() {
	const { t } = useLang();
	return (
		<ul className={styles.patterns}>
			{patterns.map((p) => (
				<li key={p.id} className={styles.pattern}>
					<p className={styles.problem}>
						<span className="visually-hidden">{t(ui.patterns.problem)}</span>
						{t(p.problem)}
					</p>
					<span className={styles.arrow} aria-hidden="true">
						→
					</span>
					<p className={styles.answer}>
						<span className="visually-hidden">{t(ui.patterns.answer)}</span>
						{t(p.answer)}
					</p>
				</li>
			))}
		</ul>
	);
}

export function Skills() {
	const { t } = useLang();
	return (
		<div className={styles.tiers}>
			{skillTiers.map((tier) => (
				<div key={tier.id} className={styles.tier} data-tier={tier.id}>
					<h3 className={styles.tierTitle}>{t(tier.level)}</h3>
					<ul className={styles.chips}>
						{tier.skills.map((skill) => (
							<li key={t(skill)}>{t(skill)}</li>
						))}
					</ul>
				</div>
			))}
		</div>
	);
}

export function Now() {
	const { t } = useLang();
	return (
		<div className={styles.now}>
			<div className={styles.card}>
				<h3 className={styles.cardTitle}>{t(ui.sections.learning)}</h3>
				<ul className={styles.learning}>
					{learning.map((item) => (
						<li key={item.id}>
							<span aria-hidden="true">{item.emoji}</span> {t(item.text)}
						</li>
					))}
				</ul>
			</div>
			<div className={`${styles.card} ${styles.seeking}`}>
				<h3 className={styles.cardTitle}>{t(ui.sections.seeking)}</h3>
				<p className={styles.cardText}>{t(seeking.roles)}</p>
				<p className={styles.remote}>{t(seeking.conditions)}</p>
			</div>
		</div>
	);
}

export function Contact() {
	const { t } = useLang();
	return (
		<ul className={styles.contact}>
			{profile.links.map((link) => (
				<li key={link.id}>
					<a href={link.href} rel="me noopener">
						<span aria-hidden="true">{link.emoji}</span> {t(link.label)}
					</a>
				</li>
			))}
		</ul>
	);
}

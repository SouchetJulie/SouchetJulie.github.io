import { profile } from "../content/profile.ts";
import { useLang } from "../i18n/LangContext.tsx";
import styles from "./Hero.module.css";

export function Hero() {
	const { t } = useLang();

	return (
		<section id="about" className={styles.hero} aria-labelledby="about-title">
			<div className={styles.avatar} aria-hidden={!profile.photo}>
				{profile.photo ? (
					<img
						src={profile.photo}
						alt={profile.name}
						width="160"
						height="160"
					/>
				) : (
					<span>{profile.initials}</span>
				)}
			</div>
			<div className={styles.text}>
				<p className={styles.prompt} aria-hidden="true">
					$ whoami
				</p>
				<h1 id="about-title" className={styles.greeting}>
					{t(profile.greeting)} <span aria-hidden="true">👋</span>
				</h1>
				<p className={styles.title}>{t(profile.title)}</p>
				{profile.intro.map((paragraph) => (
					<p key={paragraph.en} className={styles.intro}>
						{t(paragraph)}
					</p>
				))}
				<blockquote className={styles.motto}>
					<p>{t(profile.motto)}</p>
				</blockquote>
				<ul className={styles.links}>
					{profile.links.map((link) => (
						<li key={link.id}>
							<a href={link.href} rel="me noopener">
								{t(link.label)}
							</a>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}

import type { ReactNode } from "react";
import styles from "./Section.module.css";

interface SectionProps {
	id: string;
	title: string;
	intro?: string;
	children: ReactNode;
}

export function Section({ id, title, intro, children }: SectionProps) {
	const headingId = `${id}-title`;
	return (
		<section id={id} aria-labelledby={headingId} className={styles.section}>
			<h2 id={headingId} className={styles.title}>
				{title}
			</h2>
			{intro && <p className={styles.intro}>{intro}</p>}
			{children}
		</section>
	);
}

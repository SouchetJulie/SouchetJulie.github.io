import {
	type CSSProperties,
	type KeyboardEvent,
	useRef,
	useState,
} from "react";
import { stages } from "../content/career.ts";
import type { StageStatus } from "../content/types.ts";
import { useLang } from "../i18n/LangContext.tsx";
import { ui } from "../i18n/ui.ts";
import styles from "./Pipeline.module.css";

const statusIcon: Record<StageStatus, string> = {
	success: "✓",
	running: "●",
};

/** Career stages rendered as an accessible tab list (WAI-ARIA tabs pattern). */
export function Pipeline() {
	const { t } = useLang();
	const [selected, setSelected] = useState(0);
	const tabs = useRef<(HTMLButtonElement | null)[]>([]);

	const stage = stages[selected];
	if (!stage) return null;

	const passed = stages.filter((s) => s.status === "success").length;

	const focusTab = (index: number) => {
		const next = (index + stages.length) % stages.length;
		setSelected(next);
		tabs.current[next]?.focus();
	};

	const onKeyDown = (event: KeyboardEvent) => {
		const moves: Record<string, () => void> = {
			ArrowRight: () => focusTab(selected + 1),
			ArrowDown: () => focusTab(selected + 1),
			ArrowLeft: () => focusTab(selected - 1),
			ArrowUp: () => focusTab(selected - 1),
			Home: () => focusTab(0),
			End: () => focusTab(stages.length - 1),
		};
		const move = moves[event.key];
		if (move) {
			event.preventDefault();
			move();
		}
	};

	return (
		<div className={styles.pipeline}>
			<div className={styles.bar}>
				<span className={styles.branch}>career / main</span>
				<span className={styles.summary}>
					{t(ui.pipeline.summary).replace("{passed}", String(passed))}
				</span>
			</div>

			<div
				role="tablist"
				aria-orientation="horizontal"
				aria-label={t(ui.sections.career)}
				className={styles.stages}
				onKeyDown={onKeyDown}
			>
				{stages.map((s, index) => (
					<button
						key={s.id}
						ref={(el) => {
							tabs.current[index] = el;
						}}
						type="button"
						role="tab"
						id={`stage-tab-${s.id}`}
						aria-selected={index === selected}
						aria-controls="stage-panel"
						tabIndex={index === selected ? 0 : -1}
						className={styles.stage}
						data-status={s.status}
						style={{ "--index": index } as CSSProperties}
						onClick={() => setSelected(index)}
					>
						<span className={styles.icon} aria-hidden="true">
							{statusIcon[s.status]}
						</span>
						<span className={styles.label}>{s.label}</span>
						<span className="visually-hidden">
							{" "}
							— {t(s.title)} (
							{t(
								s.status === "success"
									? ui.pipeline.passed
									: ui.pipeline.running,
							)}
							)
						</span>
					</button>
				))}
			</div>

			<div
				role="tabpanel"
				id="stage-panel"
				aria-labelledby={`stage-tab-${stage.id}`}
				className={styles.panel}
				// Re-mount on change so the entry animation replays.
				key={stage.id}
			>
				<h3 className={styles.title}>{t(stage.title)}</h3>
				{stage.period && <p className={styles.period}>{t(stage.period)}</p>}
				<p className={styles.lead}>{t(stage.summary)}</p>
				<ul className={styles.highlights}>
					{stage.highlights.map((h) => (
						<li key={h.en}>{t(h)}</li>
					))}
				</ul>
				<p className="visually-hidden">{t(ui.pipeline.stack)}</p>
				<ul className={styles.stack}>
					{stage.stack.map((tech) => (
						<li key={tech}>{tech}</li>
					))}
				</ul>
			</div>
		</div>
	);
}

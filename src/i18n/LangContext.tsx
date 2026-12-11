import {
	createContext,
	type ReactNode,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
} from "react";
import { type Lang, type Localized, languages } from "../content/types.ts";

const STORAGE_KEY = "lang";

interface LangContextValue {
	lang: Lang;
	setLang: (lang: Lang) => void;
	/** Picks the current language from a localized value. */
	t: (value: Localized | string) => string;
}

const LangContext = createContext<LangContextValue | null>(null);

const isLang = (value: unknown): value is Lang =>
	languages.includes(value as Lang);

/** Saved choice first, then the browser language, then French. */
export function detectLang(): Lang {
	try {
		const saved = localStorage.getItem(STORAGE_KEY);
		if (isLang(saved)) return saved;
	} catch {
		// Storage can be unavailable (private mode, blocked cookies).
	}
	const browser = navigator.language.slice(0, 2);
	return isLang(browser) ? browser : "fr";
}

export function LangProvider({
	children,
	initial,
}: {
	children: ReactNode;
	initial?: Lang;
}) {
	const [lang, setLangState] = useState<Lang>(() => initial ?? detectLang());

	useEffect(() => {
		document.documentElement.lang = lang;
	}, [lang]);

	const setLang = useCallback((next: Lang) => {
		setLangState(next);
		try {
			localStorage.setItem(STORAGE_KEY, next);
		} catch {
			// Not critical: the choice simply won't be remembered.
		}
	}, []);

	const value = useMemo<LangContextValue>(
		() => ({
			lang,
			setLang,
			t: (v) => (typeof v === "string" ? v : v[lang]),
		}),
		[lang, setLang],
	);

	return <LangContext value={value}>{children}</LangContext>;
}

export function useLang(): LangContextValue {
	const context = useContext(LangContext);
	if (!context) throw new Error("useLang must be used inside <LangProvider>");
	return context;
}

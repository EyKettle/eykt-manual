// oxlint-disable solid/reactivity
import { Accessor, createEffect, createMemo, createRoot, createSignal } from "solid-js";
import { AllKeys, DictCache, Dictionary, Locale, Namespace, PluralBaseKeys } from "./types";
import {
	resolveRichTemplate,
	resolveTemplate,
	Translator,
	translator,
} from "@solid-primitives/i18n";
import { getRequestEvent, isServer, serializeCookie, type JSX } from "@solidjs/web";
import { cacheDictPages, dictForLocale, dictPageForPath } from "./dict";
import { matchLocale } from "./locale";
import { defaultLocale } from "./config";

function bootLocale(): Locale {
	if (isServer) return defaultLocale;
	return matchLocale(document.documentElement.lang) || defaultLocale;
}
const [clientLocale, setLocale] = createSignal<Locale>(bootLocale());

export function locale(): Locale {
	if (isServer) return getRequestEvent()?.locals.i18n.locale ?? defaultLocale;
	return clientLocale();
}
export { setLocale };

export const dictCache: DictCache = new Map();
const dictPage = isServer
	? () => dictPageForPath(pathname())
	: createMemo<Namespace>(() => dictPageForPath(pathname()));
const dict = isServer
	? () => dictForLocale(locale(), dictCache)
	: createMemo<Partial<Dictionary>>(
			() => {
				const l = locale();
				const page = dictPage();

				const needed = page == "common" ? [page] : (["common", page] as const);
				const missing = needed.filter((ns) => !dictCache.has(`${l}:${ns}`));

				if (missing.length === 0) return dictForLocale(l, dictCache);
				return cacheDictPages(l, missing, dictCache);
			},
			{ lazy: true },
		);

export const { t, rt } = createTranslator(locale, dict as Accessor<Dictionary>);
export function pt(key: PluralBaseKeys, n: number) {
	const category = new Intl.PluralRules(locale()).select(n);
	for (const candidate of [`${key}.${category}`, `${key}.other`, key]) {
		if (candidate in dict()) return t(candidate as AllKeys, { n });
	}
	return key;
}

function pathname(): string {
	if (isServer) return new URL(getRequestEvent()!.request.url).pathname;
	return location.pathname;
}

function createTranslator<D extends Record<string, unknown>>(
	locale: Accessor<Locale>,
	dict: Accessor<D>,
): {
	t: Translator<D, string>;
	rt: Translator<D, string | JSX.Element>;
} {
	const disposeLocaleEffect = !isServer
		? createRoot((dispose) => {
				createEffect(
					() => locale(),
					(l) => {
						document.cookie = serializeCookie("language", l, {
							maxAge: 31536000,
							sameSite: "Lax",
						});
					},
				);

				return dispose;
			})
		: undefined;

	if (import.meta.hot) {
		import.meta.hot.dispose(() => disposeLocaleEffect?.());
	}

	const t = translator(dict, resolveTemplate);
	const rt = translator(dict, resolveRichTemplate);

	return { t, rt };
}

import { parseCookieHeader, RequestEvent } from "@solidjs/web";
import { pickLocale } from "./locale";
import { cacheDictPages, dictPageForPath } from "./dict";
import { dictCache } from "./context";
import { Locale, Namespace, Dictionary } from "./types";

export async function handleI18nRequest(event: RequestEvent) {
	const locale = pickLocale({
		cookie: parseCookieHeader(event.request.headers.get("cookie"))["language"],
	});

	const page = dictPageForPath(new URL(event.request.url).pathname);
	const needed = page === "common" ? (["common"] as const) : (["common", page] as const);

	await cacheDictPages(locale, needed, dictCache);

	event.locals.i18n = {
		locale,
		pages: Object.fromEntries(needed.map((ns) => [ns, dictCache.get(`${locale}:${ns}`)!])),
	};
}

export interface I18nBootstrap {
	locale: Locale;
	pages: Partial<Record<Namespace, Dictionary>>;
}

export interface I18nLocals {
	i18n: I18nBootstrap;
}

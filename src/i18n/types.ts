import { rawLocales, namespaces } from "./config";

export type LocalizedDictionaryOf<K extends Namespace> = Omit<
	DictionaryOf<K>,
	PluralVariantKey<K>
> &
	Partial<Record<PluralBaseKey<K> | PluralVariantKey<K>, string>>;
export type DictionaryOf<K extends Namespace> = Widen<BaseModules[K]>;
export type Dictionary = Record<AllKeys, string>;
export type DictCache = Map<`${Locale}:${Namespace}`, Record<string, string>>;

export type Locale = (typeof rawLocales)[number];
export type ParsedLocale = {
	locale: Locale;
	parsed: Intl.Locale;
};
export type Namespace = (typeof namespaces)[number];
type BaseModules = {
	common: typeof import("./dict/en/common").default;
	dashboard: typeof import("./dict/en/dashboard").default;
};

export type AllKeys = PlainKeys | PluralBaseKeys | PluralVariantKeys;
export type PlainKeys = {
	[N in Namespace]: Exclude<keyof DictionaryOf<N>, PluralVariantKey<N>>;
}[Namespace];
export type PluralBaseKeys = PluralVariantKeys extends `${infer B}.${Intl.LDMLPluralRule}`
	? B
	: never;
export type PluralVariantKeys = Extract<PhysicalKeys, `${string}.${Intl.LDMLPluralRule}`>;
export type PhysicalKeys = { [N in Namespace]: keyof DictionaryOf<N> }[Namespace];

type PluralVariantKey<K extends Namespace> = Extract<
	keyof DictionaryOf<K>,
	`${string}.${Intl.LDMLPluralRule}`
>;
type PluralBaseKey<K extends Namespace> =
	PluralVariantKey<K> extends `${infer B}.${Intl.LDMLPluralRule}` ? B : never;
type Widen<T> = { [K in keyof T]: string };

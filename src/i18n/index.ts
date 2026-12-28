export { defaultLocale, namespaces, dictPageMap } from "./config";
export { locale, setLocale, t, pt, rt } from "./context";
export type { Locale, Namespace, DictionaryOf, Dictionary } from "./types";
export { locales, parseLocale } from "./locale";

export { handleI18nRequest, type I18nLocals } from "./middleware";
export { default as I18nProvider } from "./bootstrap.tsx";

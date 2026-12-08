import { isHydratable, type ParentProps } from "solid-js";
import { getHydrationWriter, getRequestEvent, isServer, takeHydrationValue } from "@solidjs/web";
import { dictCache } from "./context";
import type { I18nBootstrap } from "./middleware.ts";
import { namespaces } from "./config.ts";

const HYDRATION_KEY = "eykt:i18n";

export default function I18nBootstrapProvider(props: ParentProps) {
	if (isServer) {
		const writer = getHydrationWriter();
		const data = getRequestEvent()?.locals.i18n;

		if (writer && data && isHydratable()) {
			writer.write(HYDRATION_KEY, data);
		}
	} else {
		const data = takeHydrationValue<I18nBootstrap>(HYDRATION_KEY);

		if (data?.status === "resolved") {
			for (const ns of namespaces) {
				const dictionary = data.value.pages[ns];

				if (dictionary) {
					dictCache.set(`${data.value.locale}:${ns}`, dictionary);
				}
			}
		}
	}

	return <>{props.children}</>;
}

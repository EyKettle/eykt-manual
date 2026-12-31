import { locale, t, pt } from "#i18n";

const UNITS = [
	{ limit: 60, divisor: 1, name: "second" },
	{ limit: 3_600, divisor: 60, name: "minute" },
	{ limit: 86_400, divisor: 3_600, name: "hour" },
	{ limit: 2_592_000, divisor: 86_400, name: "day" },
] as const;

export function relativeText(target: number, now: number): string {
	const diffMs = target - now;
	const seconds = Math.floor(Math.abs(diffMs) / 1000);
	if (seconds < 10) return t("time.justnow");

	const unit = UNITS.find((u) => seconds < u.limit);
	if (!unit) {
		return new Intl.DateTimeFormat(locale(), { dateStyle: "medium" }).format(target);
	}

	const n = Math.floor(seconds / unit.divisor);
	const direction = diffMs < 0 ? "ago" : "later";
	return pt(`time.${unit.name}.${direction}`, n);
}

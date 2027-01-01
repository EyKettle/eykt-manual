import "server-only";

export type Page<T, C> = { items: T[]; nextCursor: C | null };

export function splitProbe<T, C>(
	rows: T[],
	pageSize: number,
	cursorOf: (row: T) => C,
): { pageRows: T[]; nextCursor: C | null } {
	const pageRows = rows.slice(0, pageSize);
	const last = pageRows.at(-1);
	const nextCursor = rows.length > pageSize && last ? cursorOf(last) : null;
	return { pageRows, nextCursor };
}

export function attachById<
	T extends { id: number },
	M extends Record<string, Map<number, unknown>>,
>(
	rows: T[],
	valueMaps: M,
): (T & { [K in keyof M]: M[K] extends Map<number, infer V> ? V | undefined : never })[] {
	return rows.map((row) => {
		const attached: Record<string, unknown> = { ...row };
		for (const [field, valueMap] of Object.entries(valueMaps)) {
			attached[field] = valueMap.get(row.id);
		}
		return attached as T & {
			[K in keyof M]: M[K] extends Map<number, infer V> ? V | undefined : never;
		};
	});
}

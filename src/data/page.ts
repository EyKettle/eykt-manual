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

export function attachById<T extends { id: number }, K extends string, V>(
	rows: T[],
	valueMap: Map<number, V>,
	field: K,
	fallback?: V,
): (T & Record<K, V>)[] {
	return rows.map(
		(row) => ({ ...row, [field]: valueMap.get(row.id) ?? fallback }) as T & Record<K, V>,
	);
}

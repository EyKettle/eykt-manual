const tags = ["demo", "system", "test"] as const;

export function tagFromId(id: number) {
	return tags[id];
}

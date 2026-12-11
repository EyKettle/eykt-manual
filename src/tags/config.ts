const tags = ["demo", "system", "test", "misc", "site-self"] as const;

export function tagFromId(id: number) {
	return tags[id];
}

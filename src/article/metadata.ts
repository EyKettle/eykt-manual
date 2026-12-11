export type ArticleMetadata = {
	id: string;
	title: string;
	description: string;
	datetime: number;
	tags: number[];
};

export const fakeArticleMetadatas: ArticleMetadata[] = [
	{
		id: "a-new-start",
		title: "新的起点",
		description: "这个站点也算是重新建立起来了。",
		datetime: 20261211221718,
		tags: [3, 4],
	},
];

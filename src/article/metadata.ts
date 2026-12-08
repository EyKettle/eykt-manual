export type ArticleMetadata = {
	id: string;
	file: string;
	title: string;
	description: string;
	datetime: number;
	tags: number[];
};

export const fakeArticleMetadatas: ArticleMetadata[] = [
	{
		id: "test1",
		file: "/articles/example.md",
		title: "测试数据 1",
		description: "这是一条测试数据，无真实内容。",
		datetime: 20261208212406,
		tags: [0, 2],
	},
	{
		id: "test2",
		file: "/articles/example.md",
		title: "测试数据 2",
		description: "这是另一条测试数据，同样啥也没有。",
		datetime: 20261208212411,
		tags: [0, 2],
	},
	{
		id: "test3",
		file: "/articles/example.md",
		title: "测试数据 3",
		description: "这是第三条数据，有真实内容？不，还是没有。",
		datetime: 20261208213123,
		tags: [1, 2],
	},
];

export type Article = {
	id: number;
	slug: string;
	title: string;
	description: string;
	content: string;
	language: string;
	publishedAt: number;
	publishedBy: number;
	updatedAt: number;
	tags?: number[];
	featureImage?: number;
	attachments?: number[];
};

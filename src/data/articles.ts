"use server";

import { env } from "cloudflare:workers";
import type { Article } from "#article";
import { attachById, splitProbe, type Page } from "./page";

export type ArticleSummary = Omit<Article, "content">;
type ArticleRow = Omit<Article, "tags" | "attachments">;
type ArticleSummaryRow = Omit<ArticleSummary, "tags" | "attachments">;
type RawArticleRow = Omit<ArticleRow, "featureImage"> & { featureImage: number | null };
type RawArticleSummaryRow = Omit<ArticleSummaryRow, "featureImage"> & {
	featureImage: number | null;
};

const PAGE_SIZE = 20;

export type Cursor = { publishedAt: number; id: number };

export async function getArticleList(cursor?: Cursor): Promise<Page<ArticleSummary, Cursor>> {
	const rows = await fetchArticleSummaryRows(PAGE_SIZE + 1, cursor);
	const { pageRows, nextCursor } = splitProbe<ArticleSummaryRow, Cursor>(
		rows,
		PAGE_SIZE,
		(row) => ({
			publishedAt: row.publishedAt,
			id: row.id,
		}),
	);
	const ids = pageRows.map((row) => row.id);
	const tags = await fetchTags(ids);
	const attachments = await fetchAttachments(ids);
	const items = attachById(pageRows, { tags, attachments });
	return { items, nextCursor };
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
	const row = await fetchArticleRow(slug);
	if (!row) return null;
	const tags = await fetchTags([row.id]);
	const attachments = await fetchAttachments([row.id]);
	return attachById([row], { tags, attachments })[0] ?? null;
}

async function fetchArticleSummaryRows(
	limit: number,
	cursor?: Cursor,
): Promise<ArticleSummaryRow[]> {
	const statement = cursor
		? env.DB.prepare(
				"SELECT id, slug, title, description, language, published_at AS publishedAt, published_by AS publishedBy, updated_at AS updatedAt, feature_image_id AS featureImage FROM articles WHERE (published_at, id) < (?, ?) ORDER BY published_at DESC, id DESC LIMIT ?",
			).bind(cursor.publishedAt, cursor.id, limit)
		: env.DB.prepare(
				"SELECT id, slug, title, description, language, published_at AS publishedAt, published_by AS publishedBy, updated_at AS updatedAt, feature_image_id AS featureImage FROM articles ORDER BY published_at DESC, id DESC LIMIT ?",
			).bind(limit);
	const rawRows = (await statement.all<RawArticleSummaryRow>()).results;
	const fixedRows = rawRows.map((row) => ({ ...row, featureImage: row.featureImage ?? undefined })); // featureImage from raw row is `number | null`
	return fixedRows;
}

async function fetchArticleRow(slug: string): Promise<ArticleRow | null> {
	const rawRow = await env.DB.prepare(
		"SELECT id, slug, title, description, content, language, published_at AS publishedAt, published_by AS publishedBy, updated_at AS updatedAt, feature_image_id AS featureImage FROM articles WHERE slug = ?",
	)
		.bind(slug)
		.first<RawArticleRow>();
	if (!rawRow) return null;
	const fixedRow = { ...rawRow, featureImage: rawRow.featureImage ?? undefined }; // featureImage from raw row is `number | null`
	return fixedRow;
}

async function fetchTags(articleIds: number[]): Promise<Map<number, number[]>> {
	return fetchIndex(articleIds, "article_tags", "tag_id");
}

async function fetchAttachments(articleIds: number[]): Promise<Map<number, number[]>> {
	return fetchIndex(articleIds, "article_attachments", "media_id");
}

async function fetchIndex(
	articleIds: number[],
	table: "article_tags" | "article_attachments",
	column: "tag_id" | "media_id",
): Promise<Map<number, number[]>> {
	const articleMap = new Map<number, number[]>();
	if (articleIds.length === 0) return articleMap;
	const placeholders = articleIds.map(() => "?").join(", ");
	const rows = (
		await env.DB.prepare(
			`SELECT article_id AS articleId, ${column} AS targetId FROM ${table} WHERE article_id IN (${placeholders}) ORDER BY article_id, position`,
		)
			.bind(...articleIds)
			.all<{ articleId: number; targetId: number }>()
	).results;
	for (const row of rows) {
		const targets = articleMap.get(row.articleId) ?? [];
		targets.push(row.targetId);
		articleMap.set(row.articleId, targets);
	}
	return articleMap;
}

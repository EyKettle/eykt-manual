"use server";

import { env } from "cloudflare:workers";
import type { Moment } from "#moment";
import { attachById, splitProbe, type Page } from "./page";

export type MomentInput = Omit<Moment, "id">;
type MomentRow = Omit<Moment, "attachments">;

const PAGE_SIZE = 20;

export type Cursor = { publishedAt: number; id: number };

export async function getMomentPage(cursor?: Cursor): Promise<Page<Moment, Cursor>> {
	const rows = await fetchMomentRows(PAGE_SIZE + 1, cursor);
	const { pageRows, nextCursor } = splitProbe<MomentRow, Cursor>(rows, PAGE_SIZE, (row) => ({
		publishedAt: row.publishedAt,
		id: row.id,
	}));
	const attachments = await fetchAttachments(pageRows.map((row) => row.id));
	return { items: attachById(pageRows, attachments, "attachments"), nextCursor };
}

async function fetchMomentRows(limit: number, cursor?: Cursor): Promise<MomentRow[]> {
	const statement = cursor
		? env.DB.prepare(
				"SELECT id, emoji, content, published_at AS publishedAt, published_by AS publishedBy FROM moments WHERE (published_at, id) < (?, ?) ORDER BY published_at DESC, id DESC LIMIT ?",
			).bind(cursor.publishedAt, cursor.id, limit)
		: env.DB.prepare(
				"SELECT id, emoji, content, published_at AS publishedAt, published_by AS publishedBy FROM moments ORDER BY published_at DESC, id DESC LIMIT ?",
			).bind(limit);
	const rawRows = (await statement.all<MomentRow>()).results;
	const fixedRows = rawRows.map((row) => ({ ...row, emoji: row.emoji ?? undefined })); // emoji from raw row is `number | null`
	return fixedRows;
}

async function fetchAttachments(momentIds: number[]): Promise<Map<number, number[]>> {
	const momentMap = new Map<number, number[]>();
	if (momentIds.length === 0) return momentMap;
	const placeholders = momentIds.map(() => "?").join(", ");
	const rows = (
		await env.DB.prepare(
			`SELECT moment_id AS momentId, attachment_id AS attachmentId FROM moment_attachments WHERE moment_id IN (${placeholders}) ORDER BY moment_id, position`,
		)
			.bind(...momentIds)
			.all<{ momentId: number; attachmentId: number }>()
	).results;
	for (const row of rows) {
		const list = momentMap.get(row.momentId) ?? [];
		list.push(row.attachmentId);
		momentMap.set(row.momentId, list);
	}
	return momentMap;
}

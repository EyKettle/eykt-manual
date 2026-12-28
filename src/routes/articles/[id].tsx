import { ArticleMetadata } from "#article";
import { Title } from "@solidjs/meta";
import { query, RouteProps } from "@solidjs/router";
import { defineFileRoute } from "@solidjs/router/fs";
import { createMemo, Show } from "solid-js";
import { fakeArticleMetadatas } from "../../article/metadata";
import { t } from "#i18n";
import TitleBar from "../../controls/title-bar";
import { paths } from "../../router";
import { getRequestEvent, isServer } from "@solidjs/web";
import MarkdownView from "../../controls/markdown";

export const route = defineFileRoute("/articles/:id", {
	preload: ({ params }) => void getArticle(params.id),
});

export default function Article(props: RouteProps<typeof route>) {
	const article = createMemo(() => getArticle(props.params.id));
	const title = createMemo(() => (article() ? article()!.metadata.title : t("notFound")));
	return (
		<>
			<Title>
				{t("articles")} - {title()}
			</Title>
			<div class="page wide focus">
				<TitleBar title={title()} backPath={paths.articles} backLabel={t("back.articles")} />
				<Show when={article()} fallback={<div>{t("empty.here")}</div>}>
					<article style={{ "margin-block": "2.25rem" }}>
						<MarkdownView source={article()!.content} />
					</article>
				</Show>
			</div>
		</>
	);
}

type Article = {
	metadata: ArticleMetadata;
	content: string;
};

export const getArticle = query(async (id: string) => {
	const metadata = fakeArticleMetadatas.find((a) => a.id === id);
	if (!metadata) return undefined;

	const response = await fetch(articleUrl(id));
	if (!response.ok) return { metadata, content: "这里真的啥也没有。" };

	const contentType = response.headers.get("content-type")?.split(";")[0].trim().toLowerCase();

	if (!["text/markdown", "text/plain"].includes(contentType ?? "")) {
		return { metadata, content: "这里好像啥也没有。" };
	}

	const content = await response.text();
	return { metadata, content } as Article;
}, "article");

function articleUrl(id: string): string | URL {
	const path = `/articles/${encodeURIComponent(id)}.md`;
	if (!isServer) return path;

	const requestUrl = getRequestEvent()?.request.url;
	if (!requestUrl) throw new Error("Missing SSR request context");

	return new URL(path, requestUrl);
}

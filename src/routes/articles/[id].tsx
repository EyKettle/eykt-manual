import { ArticleMetadata } from "#article";
import { Title } from "@solidjs/meta";
import { query, RouteProps } from "@solidjs/router";
import { defineFileRoute } from "@solidjs/router/fs";
import { createMemo, Show } from "solid-js";
import { fakeArticleMetadatas } from "../../article/metadata";
import { t } from "#i18n";
import TitleBar from "../../controls/title-bar";
import { paths } from "../../router";

export const route = defineFileRoute("/articles/:id", {
	preload: ({ params }) => void getArticle(params.id),
});

export default function Article(props: RouteProps<typeof route>) {
	const article = createMemo(() => getArticle(props.params.id));
	return (
		<>
			<Title>Eykt - {article() ? article()!.metadata.title : t("notFound")}</Title>
			<div class="page wide focus">
				<TitleBar title={article()!.metadata.title} backPath={paths.articles} />
				<Show when={article()} fallback={<div>{t("empty.here")}</div>}>
					<div>{article()!.content}</div>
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
	return { metadata, content: "这里真的啥也没有。" } as Article;
}, "article");

import { Title } from "@solidjs/meta";
import { query, RouteProps } from "@solidjs/router";
import { defineFileRoute } from "@solidjs/router/fs";
import { createMemo, Show } from "solid-js";
import { t } from "#i18n";
import TitleBar from "../../controls/title-bar";
import { paths } from "../../router";
import MarkdownView from "../../controls/markdown";
import { getArticleBySlug } from "../../data/articles";

export default function ArticlePage(props: RouteProps<typeof route>) {
	const article = createMemo(() => getArticle(props.params.slug));
	const title = createMemo(() => (article() ? article()!.title : t("notFound")));
	return (
		<>
			<Title>
				{t("articles")} - {title()}
			</Title>
			<div class="page wide focus">
				<TitleBar title={title()} backPath={paths.articles} backLabel={t("back.articles")} />
				<Show when={article()} fallback={<div>{t("empty.here")}</div>}>
					{(article) => (
						<article style={{ "margin-block": "2.25rem" }}>
							<MarkdownView source={article().content} />
						</article>
					)}
				</Show>
			</div>
		</>
	);
}

export const getArticle = query(getArticleBySlug, "article");

export const route = defineFileRoute("/articles/:slug", {
	preload: ({ params }) => void getArticle(params.slug),
});

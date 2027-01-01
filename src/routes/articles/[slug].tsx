import { Title } from "@solidjs/meta";
import { query, RouteProps } from "@solidjs/router";
import { defineFileRoute } from "@solidjs/router/fs";
import { Component, createMemo, Show } from "solid-js";
import { t } from "#i18n";
import TitleBar from "../../controls/title-bar";
import { paths } from "../../router";
import MarkdownView from "../../controls/markdown";
import { getArticleBySlug } from "../../data/articles";
import { httpStatus } from "@solidjs/web";
import { Icon } from "eykt-ui";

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
				<Show when={article()} fallback={<ArticleNotFound />}>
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

const ArticleNotFound: Component = () => {
	httpStatus(404);
	return (
		<section class="container center" style={{ "margin-top": "var(--eykt-space-6)" }}>
			<Icon
				id="breaking_news"
				style={{
					"font-size": "7em",
				}}
			/>
			<div class="text-center">{t("notFound.article")}</div>
		</section>
	);
};

export const getArticle = query(getArticleBySlug, "article");

export const route = defineFileRoute("/articles/:slug", {
	preload: ({ params }) => void getArticle(params.slug),
});

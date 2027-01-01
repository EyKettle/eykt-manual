import { Title } from "@solidjs/meta";
import { t } from "#i18n";
import ArticleList from "../../controls/article/list";
import TitleBar from "../../controls/title-bar";
import { paths } from "../../router";
import { query } from "@solidjs/router";
import { getArticleList } from "../../data/articles";
import { FileRouteConfig } from "@solidjs/router/fs";
import { createMemo } from "solid-js";

export default function () {
	const articleSummaries = createMemo(() => getSummaries());
	return (
		<>
			<Title>{"Eykt - " + t("articles.title")}</Title>
			<div class="page wide container focus">
				<TitleBar title={t("articles.title")} backPath={paths} backLabel={t("back.home")} />
				<ArticleList {...articleSummaries()} />
			</div>
		</>
	);
}

const getSummaries = query(async () => {
	const articlePage = await getArticleList();
	return articlePage.items;
}, "moments");

export const route = {
	preload: () => void getSummaries(),
} satisfies Pick<FileRouteConfig, "preload">;

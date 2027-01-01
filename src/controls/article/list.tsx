import { Component, For } from "solid-js";
import ArticleCard from "./card";
import { ArticleSummary } from "../../data/articles";
import EmptyList from "../empty-list";
import { t } from "#i18n";

const ArticleList: Component<ArticleSummary[]> = (articles) => {
	return (
		<div class="page wide container card-list">
			<For each={articles} fallback={<EmptyList icon="data_alert" info={t("articles.empty")} />}>
				{(article) => <ArticleCard {...article} />}
			</For>
		</div>
	);
};
export default ArticleList;

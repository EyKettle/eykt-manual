import { Component, For } from "solid-js";
import ArticleCard from "./card";
import { ArticleSummary } from "../../data/articles";

const ArticleList: Component<ArticleSummary[]> = (articles) => {
	return (
		<div class="page wide container card-list">
			<For each={articles}>{(article) => <ArticleCard {...article} />}</For>
		</div>
	);
};
export default ArticleList;

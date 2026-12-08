import { Component, For } from "solid-js";
import ArticleCard from "./card";
import { fakeArticleMetadatas } from "../../article/metadata";

const ArticleList: Component = () => {
	return (
		<div class="page wide container card-list">
			<For each={fakeArticleMetadatas}>{(article) => <ArticleCard {...article} />}</For>
		</div>
	);
};
export default ArticleList;

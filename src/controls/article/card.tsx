import { Card } from "eykt-ui";
import { Component, For } from "solid-js";
import Tag from "../tag";
import { useNavigate } from "@solidjs/router";
import { paths } from "../../router";
import { ArticleSummary } from "../../data/articles";

const ArticleCard: Component<ArticleSummary> = (props) => {
	const navigate = useNavigate();
	return (
		<Card class="card article container" onCall={() => navigate(paths.articles(props.id))}>
			<h3 class="text-padding">{props.title}</h3>
			<div class="text-padding">{props.description}</div>
			<div class="container column" style={{ gap: "var(--eykt-space-1)" }}>
				<For each={props.tags}>{(tagId) => <Tag id={tagId} />}</For>
			</div>
		</Card>
	);
};
export default ArticleCard;

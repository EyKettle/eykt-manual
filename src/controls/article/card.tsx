import { Card } from "eykt-ui";
import { Component, For } from "solid-js";
import Tag from "../tag";
import { ArticleMetadata } from "#article";

const ArticleCard: Component<ArticleMetadata> = (props) => {
	return (
		<Card class="card article container">
			<h3 class="text-padding">{props.title}</h3>
			<div class="text-padding">{props.description}</div>
			<div class="container column" style={{ gap: "var(--eykt-space-1)" }}>
				<For each={props.tags}>{(tagId) => <Tag id={tagId} />}</For>
			</div>
		</Card>
	);
};
export default ArticleCard;

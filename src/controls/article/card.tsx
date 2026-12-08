import { t } from "#i18n";
import { Card } from "eykt-ui";
import { Component } from "solid-js";
import Tag from "../tag";

const ArticleCard: Component = () => {
	return (
		<Card class="card article container">
			<h3 class="text-padding">{t("about.title")}</h3>
			<div class="text-padding">{t("articles.desc")}</div>
			<div class="container column" style={{ gap: "var(--eykt-space-1)" }}>
				<Tag id={0} />
				<Tag id={1} />
			</div>
		</Card>
	);
};
export default ArticleCard;

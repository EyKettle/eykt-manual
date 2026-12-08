import { Title } from "@solidjs/meta";
import { t } from "#i18n";
import ArticleList from "../../controls/article/list";
import TitleBar from "../../controls/title-bar";

export default function () {
	return (
		<>
			<Title>{"Eykt - " + t("articles.title")}</Title>
			<div class="page wide container focus">
				<TitleBar title={t("articles.title")} />
				<ArticleList />
			</div>
		</>
	);
}

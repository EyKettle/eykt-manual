import { Title } from "@solidjs/meta";
import { t } from "#i18n";
import ArticleList from "../../controls/article/list";
import TitleBar from "../../controls/title-bar";
import { paths } from "../../router";

export default function () {
	return (
		<>
			<Title>{"Eykt - " + t("articles.title")}</Title>
			<div class="page wide container focus">
				<TitleBar title={t("articles.title")} backPath={paths} backLabel={t("back.home")} />
				<ArticleList />
			</div>
		</>
	);
}

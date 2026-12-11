import { Title } from "@solidjs/meta";
import { t } from "#i18n";
import TitleBar from "../../controls/title-bar";
import { paths } from "../../router";

export default function () {
	return (
		<>
			<Title>{"Eykt - " + t("works.title")}</Title>
			<div class="page wide container focus">
				<TitleBar title={t("works.title")} backPath={paths} />
				<div>{t("empty.here")}</div>
			</div>
		</>
	);
}

import { Title } from "@solidjs/meta";
import { t } from "#i18n";
import TitleBar from "../controls/title-bar";
import { paths } from "../router";
import { httpStatus } from "@solidjs/web";
import { Icon } from "eykt-ui";

export default function () {
	httpStatus(404);
	return (
		<>
			<Title>Eykt - {t("notFound")}</Title>
			<div class="page wide container focus">
				<TitleBar title={t("notFound")} backPath={paths} backLabel={t("back.home")} />
				<section class="container center">
					<Icon
						id="not_listed_location"
						class="icon-shift"
						style={{
							"font-size": "7em",
						}}
					/>
					<div class="text-center">{t("notFound.page")}</div>
				</section>
			</div>
		</>
	);
}

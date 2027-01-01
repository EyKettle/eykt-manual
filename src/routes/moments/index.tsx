import { t } from "#i18n";
import { Title } from "@solidjs/meta";
import TitleBar from "../../controls/title-bar";
import { paths } from "../../router";
import MomentList from "../../controls/moments/list";
import { query } from "@solidjs/router";
import { getMomentPage } from "../../data/moments";
import { createMemo } from "solid-js";
import { FileRouteConfig } from "@solidjs/router/fs";

export default function () {
	const moments = createMemo(() => getMoments());
	return (
		<>
			<Title>Eykt - {t("moments.title")}</Title>
			<div class="page wide container focus">
				<TitleBar title={t("moments.title")} backPath={paths} backLabel={t("back.home")} />
				<MomentList {...moments()} />
			</div>
		</>
	);
}

const getMoments = query(async () => {
	const momentPage = await getMomentPage();
	return momentPage.items;
}, "moments");

export const route = {
	preload: () => void getMoments(),
} satisfies Pick<FileRouteConfig, "preload">;

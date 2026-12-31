import { Title } from "@solidjs/meta";
import { t } from "#i18n";
import TitleBar from "../../controls/title-bar";
import { paths } from "../../router";
import { Box, Card, Icon } from "eykt-ui";

export default function () {
	return (
		<>
			<Title>{"Eykt - " + t("works.title")}</Title>
			<div class="page wide container focus">
				<TitleBar title={t("works.title")} backPath={paths} backLabel={t("back.home")} />
				<Icon id="box" style={{ "font-size": "7em", color: "var(--eykt-color-on-secondary)" }} />
				<div style={{ "place-self": "center", "margin-bottom": "var(--eykt-space-6)" }}>
					{t("works.empty")}
				</div>
				<h2 style={{ "place-self": "center", "margin-block": "var(--eykt-space-2)" }}>
					{t("workOf.inProgress")}
				</h2>
				<Card
					onCall={() => open("https://github.com/EyKettle/bitagent/tree/exploration", "_blank")}
					class="entrance"
				>
					<h3 class="icon-before github">
						BitAgent
						<Box
							class="badge"
							style={{ "margin-left": "var(--eykt-space-2)" }}
							aria-label={t("work.state.pause")}
							title={t("work.state.pause")}
						>
							<Icon id="pause" />
						</Box>
					</h3>
					<div>{t("project.bitagent")}</div>
				</Card>
			</div>
		</>
	);
}

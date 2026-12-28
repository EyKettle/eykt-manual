import { Box, Card, Icon } from "eykt-ui";
import { t } from "#i18n";
import { Title } from "@solidjs/meta";
import TitleBar from "../controls/title-bar";
import { paths } from "../router";

export default function () {
	return (
		<>
			<Title>EyKt - {t("about.title")}</Title>
			<div class="page wide container focus" style={{ "user-select": "text" }}>
				<TitleBar title={t("about.title")} backPath={paths} backLabel={t("back.home")} />
				<section
					style={{
						display: "grid",
						"grid-template-columns": "auto auto",
						gap: "var(--eykt-space-2)",
					}}
				>
					<Card
						onCall={() => open("https://github.com/EyKettle/eykt-manual", "_blank")}
						class="entrance"
						style={{
							"border-radius": "var(--eykt-radius-small)",
							"border-top-left-radius": "var(--eykt-radius-large)",
						}}
					>
						<h3 class="icon-before github">Eykt Manual</h3>
						<div>{t("project.self")}</div>
					</Card>
					<Card
						onCall={() => open("https://github.com/EyKettle/eykt-ui", "_blank")}
						class="entrance"
						style={{
							"border-radius": "var(--eykt-radius-small)",
							"border-top-right-radius": "var(--eykt-radius-large)",
						}}
					>
						<h3 class="icon-before github">Eykt UI</h3>
						<div>{t("project.ui")}</div>
					</Card>
					<Card
						onCall={() => open("https://solidjs.com", "_blank")}
						class="entrance img solid"
						style={{
							"grid-column": "span 2",
							"border-radius": "var(--eykt-radius-small)",
							"border-bottom-left-radius": "var(--eykt-radius-large)",
							"border-bottom-right-radius": "var(--eykt-radius-large)",
						}}
					>
						<h3>SolidJS</h3>
						<div>{t("tech.solid")}</div>
					</Card>
				</section>
				<h2 style={{ "place-self": "center", "margin-block": "var(--eykt-space-2)" }}>
					{t("contacts")}
				</h2>
				<section
					style={{
						display: "grid",
						"grid-template-columns": "auto auto",
						gap: "var(--eykt-space-2)",
					}}
				>
					<Card
						style={{ "grid-column": "span 2", position: "relative" }}
						onCall={() => open("https://nerchat-doc.neboer.site", "_blank")}
					>
						<span class="click-clip icon-before matrix" data-isolated>
							@eykettle:chat.neboer.site
						</span>
						<Icon
							id="chevron_right"
							style={{
								position: "absolute",
								right: "var(--eykt-space-3)",
							}}
						/>
					</Card>
					<Box>
						<span class="click-clip icon-before matrix">@eykettle:mozilla.org</span>
					</Box>
					<Box>
						<span class="click-clip icon-before qq">486716915</span>
					</Box>
					<Box
						style={{ "grid-column": "span 2", display: "inline-flex", gap: "var(--eykt-space-1)" }}
					>
						<Icon id="mail" />
						<span class="click-clip">eydroflourictle@gmail.com</span>
					</Box>
				</section>
			</div>
		</>
	);
}

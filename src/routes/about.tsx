import { Button, Card, Icon } from "eykt-ui";
import { t } from "#i18n";
import { Title } from "@solidjs/meta";
import { useNavigate } from "@solidjs/router";

export default function () {
	const navigate = useNavigate();

	return (
		<>
			<Title>EyKt - {t("about.title")}</Title>
			<div class="page wide container focus">
				<div
					class="container column"
					style={{
						"margin-bottom": "var(--eykt-space-4)",
					}}
				>
					<Button
						onCall={() => navigate(-1)}
						class="secondary circle"
						style={{
							"font-size": "1.25rem",
							width: "3rem",
							padding: "unset",
							"margin-right": "var(--eykt-space-3)",
						}}
					>
						<Icon id="arrow_back" />
					</Button>
					<h1>{t("about.title")}</h1>
				</div>
				<div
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
				</div>
			</div>
		</>
	);
}

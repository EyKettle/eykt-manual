import { Title } from "@solidjs/meta";
import { t, rt } from "#i18n";
import { Button, Card, Icon } from "eykt-ui";
import { useNavigate } from "@solidjs/router";
import { paths } from "../router";

export default function () {
	const navigate = useNavigate();
	return (
		<>
			<Title>{t("home.title", { at: t("name.mine") })}</Title>
			<div class="page wide container focus">
				<h1>{rt("home.title", { at: <code class="at id">@{t("name.mine")}</code> })}</h1>
				<div style={{ "margin-block": "var(--eykt-space-2)" }}>{t("about.self")}</div>
				<div class="home-cards">
					<Card class="entrance" onCall={() => navigate(paths.articles)}>
						<h3>
							<Icon id="article" class="gap after" />
							{t("articles")}
						</h3>
						<div>{t("articles.desc")}</div>
					</Card>
					<Card class="entrance" onCall={() => navigate(paths.works)}>
						<h3>
							<Icon id="lightbulb_2" class="gap after" />
							{t("works")}
						</h3>
						<div>{t("works.desc")}</div>
					</Card>
					<Card class="entrance" onCall={() => navigate(paths.moments)}>
						<h3>
							<Icon id="cognition" class="gap after" />
							{t("moments")}
						</h3>
						<div>{t("moments.desc")}</div>
					</Card>
				</div>
				<Button
					class="secondary pill icon-left"
					style={{
						"align-self": "center",
					}}
					onCall={() => navigate(paths.about)}
				>
					<Icon id="info" />
					{t("about")}
				</Button>
			</div>
		</>
	);
}

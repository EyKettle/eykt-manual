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
				<label>{t("about.self")}</label>
				<div class="container column merge-card">
					<Card class="entrance articles" onCall={() => navigate(paths.articles)}>
						<h3>
							<Icon id="article" class="gap after" />
							{t("articles")}
						</h3>
						<label>{t("articles.desc")}</label>
					</Card>
					<Card class="entrance moments">
						<h3>
							<Icon id="cognition" class="gap after" />
							{t("moments")}
						</h3>
						<label>{t("moments.desc")}</label>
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

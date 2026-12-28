import { t } from "#i18n";
import { PathEnd, useNavigate } from "@solidjs/router";
import { Button, Icon } from "eykt-ui";
import { Component } from "solid-js";

interface Props {
	title: string;
	backPath?: PathEnd;
	backLabel?: string;
}
const TitleBar: Component<Props> = (props) => {
	const navigate = useNavigate();
	return (
		<div
			class="container column"
			style={{
				"margin-bottom": "var(--eykt-space-4)",
			}}
		>
			<Button
				onCall={() => navigate(props.backPath ?? -1)}
				class="secondary circle"
				style={{
					"font-size": "1.375rem",
					width: "3rem",
					padding: "unset",
					"margin-right": "var(--eykt-space-3)",
				}}
				aria-label={props.backLabel ?? t("back")}
			>
				<Icon id="arrow_back" />
			</Button>
			<h1>{props.title}</h1>
		</div>
	);
};
export default TitleBar;

import { Icon } from "eykt-ui";
import { IconName } from "material-symbols-baseline";
import { Component } from "solid-js";

interface Props {
	icon: IconName;
	info: string;
}
const EmptyList: Component<Props> = (props) => (
	<section class="container center">
		<Icon
			id={props.icon}
			style={{
				"font-size": "7em",
				color: "var(--eykt-color-on-secondary)",
			}}
		/>
		<div class="text-center">{props.info}</div>
	</section>
);
export default EmptyList;

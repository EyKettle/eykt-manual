import { Box } from "eykt-ui";
import { Component, createMemo, Show } from "solid-js";
import { Moment, relativeText } from "#moment";
import MarkdownView from "../markdown";

interface Props {
	now: number;
}
const MomentCard: Component<Moment & Props> = (props) => {
	const profileUrl = createMemo(() => {
		if (props.publishedBy === 0) {
			switch (props.emoji) {
				default:
					return "/assets/profiles/manual-kettle.svg";
			}
		}
		return undefined;
	});
	return (
		<Box class="card moment container">
			<div class="text-padding">
				<MarkdownView source={props.content} />
				<div class="date">{relativeText(props.publishedAt, props.now)}</div>
			</div>
			<Show when={profileUrl()}>
				<img src={profileUrl()} class="profile" />
			</Show>
		</Box>
	);
};
export default MomentCard;

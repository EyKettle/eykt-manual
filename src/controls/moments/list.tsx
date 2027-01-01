import { Component, createSignal, For, onCleanup } from "solid-js";
import MomentCard from "./card";
import { Moment } from "#moment";

const MomentList: Component<Moment[]> = (moments) => {
	const [now, setNow] = createSignal(Date.now());

	const timer = setInterval(() => setNow(Date.now()), 60_000);
	onCleanup(() => clearInterval(timer));
	return (
		<div class="page wide container card-list">
			<For each={moments}>{(data) => <MomentCard {...data} now={now()} />}</For>
		</div>
	);
};
export default MomentList;

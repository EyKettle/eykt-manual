import { Component, createMemo } from "solid-js";
import { parseMarkdown, renderHast } from "./markdown/parser";
import { SolidComponents } from "../solid";

interface Props {
	source: string;
	components?: SolidComponents;
}
const MarkdownView: Component<Props> = (props) => {
	const content = createMemo(() => renderHast(parseMarkdown(props.source), props.components));
	return <>{content()}</>;
};
export default MarkdownView;

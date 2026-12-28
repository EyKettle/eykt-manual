import { dynamic } from "@solidjs/web";
import { toJsxRuntime } from "hast-util-to-jsx-runtime";
import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { createComponent } from "solid-js";
import { unified } from "unified";
import { SolidComponents } from "../solid";

export function renderHast(
	tree: ReturnType<typeof parseMarkdown>,
	components: SolidComponents = {},
) {
	const tagCache = new Map<string, ReturnType<typeof dynamic>>();
	function tagComponent(tag: string) {
		let component = tagCache.get(tag);
		if (!component) {
			component = dynamic(() => tag);
			tagCache.set(tag, component);
		}
		return component;
	}
	function jsx(type: unknown, props: Record<string, unknown>) {
		if (typeof type === "function") return createComponent(type as never, props);
		return createComponent(tagComponent(type as string), props);
	}

	return toJsxRuntime(tree, {
		Fragment,
		jsx,
		jsxs: jsx,
		elementAttributeNameCase: "html",
		stylePropertyNameCase: "css",
		passNode: true,
		components,
	});
}

export function parseMarkdown(source: string) {
	return processor.runSync(processor.parse(source));
}

function Fragment(props: { children?: unknown }) {
	return <>{props.children}</>;
}

export const processor = unified()
	.use(remarkParse)
	.use(remarkGfm)
	.use(remarkRehype, { allowDangerousHtml: false })
	.use(rehypeSanitize);

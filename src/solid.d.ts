import type { JSX } from "@solidjs/web";
import type { ExtraProps } from "hast-util-to-jsx-runtime";
import type { Component } from "solid-js";

export type SolidComponents<Custom extends string = never> = {
	[Tag in keyof JSX.IntrinsicElements | Custom]?:
		| Component<
				(Tag extends keyof JSX.IntrinsicElements
					? JSX.IntrinsicElements[Tag]
					: Record<string, unknown>) &
					ExtraProps
		  >
		| keyof JSX.IntrinsicElements;
};

import { DictionaryOf, Namespace, PluralBaseKeys } from "../types";
import { dictPageMap } from "../config";

export type noDuplicateKeys = AssertNever<DictCollisions>;
export type noDuplicateRoute = AssertNever<RouteCollisions>;
export type zhCommonComplete = AssertNever<
	PluralKeyGaps<typeof import("./zh-Hans/common").default>
>;

type PluralKeyGaps<D> = {
	[B in PluralBaseKeys]: B extends keyof D
		? never
		: Extract<keyof D, `${B}.${Intl.LDMLPluralRule}`> extends never
			? B
			: never;
}[PluralBaseKeys];

type DictKeys<K extends Namespace> = keyof DictionaryOf<K> & string;
type DictCollisions = {
	[A in Namespace]: {
		[B in Exclude<Namespace, A>]: DictKeys<A> & DictKeys<B> extends never
			? never
			: { namespaces: [A, B]; key: DictKeys<A> & DictKeys<B> };
	}[Exclude<Namespace, A>];
}[Namespace];

type Routes<K extends Namespace> = (typeof dictPageMap)[K];
type RouteCollisions = {
	[A in Namespace]: {
		[B in Exclude<Namespace, A>]: Routes<A> & Routes<B> extends never
			? never
			: { namespaces: [A, B]; route: Routes<A> & Routes<B> };
	}[Exclude<Namespace, A>];
}[Namespace];

type AssertNever<T extends never> = T;

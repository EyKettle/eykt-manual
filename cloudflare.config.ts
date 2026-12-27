import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "eykt-manual",
		compatibilityDate: "2026-12-27",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "virtual:solid-ssr-handler",
		observability: {
			enabled: true,
		},
		env: {
			ASSETS: bindings.assets(),
			DB: bindings.d1({
				name: "eykt-manual",
				id: "d38362a7-68e5-4571-b254-5610bf33f177",
			}),
		},
	},
});

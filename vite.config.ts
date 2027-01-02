import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";
import solid from "@solidjs/vite-plugin";
import fontReducer from "material-symbols-baseline";
import { fileRoutes } from "filesystem-routing/vite";
import checkDictionaries from "./vite/check-dictionaries.ts";

export default defineConfig({
	// Turnkey client mode: no index.html and no mount file — the plugin
	// generates the entries around src/App.tsx, wrapped in src/Document.tsx.
	// `vite build` prerenders the shell into dist/client/index.html.
	plugins: [
		checkDictionaries(),
		fontReducer({
			root: "./src",
			scan: (s) => {
				s.ignoreFiles("controls/empty-list.tsx");
				return s.files(
					"**/*.tsx",
					s.jsx("Icon").attr("id").variantFrom("variant"),
					s.jsx("EmptyList").attr("icon").variant("outlined"),
				);
			},
		}),
		cloudflare({ viteEnvironment: { name: "ssr" } }),
		solid({ start: { middleware: "./src/Middleware.ts" }, ssr: true, serverFunctions: true }),
		fileRoutes({
			types: "src/routes.d.ts",
		}),
	],
	css: { modules: { localsConvention: "camelCaseOnly" } },
	resolve: {
		// The preview site consumes the library by package name through its
		// `exports`, exactly like an external project does. Deduping the reactive
		// core reproduces a real consumer's singleton guarantee.
		dedupe: ["solid-js", "@solidjs/signals", "@solidjs/web"],
	},
	server: {
		port: 3000,
	},
	build: {
		target: "esnext",
		// Keep images as asset files instead of inlining them into the JS bundle.
		assetsInlineLimit: 0,
	},
});

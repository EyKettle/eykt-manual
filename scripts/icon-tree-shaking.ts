import { refreshFontConfig } from "eykt-ui/icon-tree-shaking";

refreshFontConfig({
	srcDir: "./src",
	output: {
		cssDir: "./src/styles",
		configDir: "./vite",
	},
});

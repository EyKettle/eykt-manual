import type { DictionaryOf } from "../../types";

export default {
	"empty.here": "这里没什么东西",
	notFound: "未找到",
	"notFound.page": "没找到这是什么页面。\n你可能访问错了地址。",
	back: "返回",
	home: "主页",
	"home.title": "{{at}} 的说明书",
	about: "关于",
	"about.title": "关于这个站点",
	"about.self": "一个用来烧水的电子设备",
	articles: "文章",
	"articles.title": "文章列表",
	"articles.desc": "看看我写了什么",
	moments: "动态",
	"moments.desc": "了解我在想什么",
	"name.mine": "电水壶",
	"project.self": "这个站点的源码",
	"project.ui": "电水壶为站点创建的 UI 库",
	"tech.solid": "站点的 Web 框架",
} as const satisfies DictionaryOf<"common">;

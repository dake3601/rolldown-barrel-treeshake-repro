//#region ../packages/my-lib/src/heavyDep.js
var heavyPayload = {
	a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. ".repeat(200),
	b: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ".repeat(200),
	c: "Ut enim ad minim veniam, quis nostrud exercitation ullamco. ".repeat(200),
	d: "Duis aute irure dolor in reprehenderit in voluptate velit esse. ".repeat(200),
	e: "Excepteur sint occaecat cupidatat non proident, sunt in culpa. ".repeat(200)
};
var HeavyService = class {
	constructor() {
		this.data = heavyPayload;
	}
	process() {
		return this.data.a + this.data.b;
	}
};
//#endregion
//#region ../packages/my-lib/src/lightUtil.js
function formatEndpoint(base, path) {
	return `${base.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
}
//#endregion
//#region ../packages/my-lib/src/index.js
var createService = () => new HeavyService();
//#endregion
export { formatEndpoint as n, createService as t };

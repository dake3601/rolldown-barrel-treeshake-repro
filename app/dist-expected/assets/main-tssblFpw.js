//#region ../packages/my-lib/src/lightUtil.js
function formatEndpoint(base, path) {
	return `${base.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
}
//#endregion
//#region src/main.js
var url = formatEndpoint("https://api.example.com", "/v1/sessions");
document.getElementById("app").textContent = url;
//#endregion

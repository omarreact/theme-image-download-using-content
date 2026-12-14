import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/media.functions-DAZ5YEHF.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function readSearch(input) {
	const brief = String(input.brief ?? "").trim();
	if (brief.length < 12) throw new Error("Write at least one sentence.");
	if (brief.length > 8e3) throw new Error("Keep the brief under 8,000 characters.");
	return {
		brief,
		count: Math.min(36, Math.max(6, Math.round(Number(input.count) || 24))),
		sites: Array.isArray(input.sites) ? input.sites.map((site) => String(site).trim()).filter(Boolean).slice(0, 4) : []
	};
}
var findVisuals_createServerFn_handler = createServerRpc({
	id: "d9110f812e37a44a97965e8bc9e068fe793f10b1727e4384b345d3fd734a605d",
	name: "findVisuals",
	filename: "src/lib/media.functions.ts"
}, (opts) => findVisuals.__executeServer(opts));
var findVisuals = createServerFn({ method: "POST" }).validator((input) => input).handler(findVisuals_createServerFn_handler, async ({ data }) => {
	try {
		const parsed = readSearch(data);
		const { searchVisuals } = await import("./media.server-ZxqDp9_W.mjs").then((n) => n.t);
		return await searchVisuals(parsed);
	} catch (error) {
		return {
			ok: false,
			error: error instanceof Error ? error.message : "Search did not finish."
		};
	}
});
var makeFrames_createServerFn_handler = createServerRpc({
	id: "18435af5bd0efa1d7237228004d151b8a029c7e55b8e1f1e44ef20069212492b",
	name: "makeFrames",
	filename: "src/lib/media.functions.ts"
}, (opts) => makeFrames.__executeServer(opts));
var makeFrames = createServerFn({ method: "POST" }).validator((input) => input).handler(makeFrames_createServerFn_handler, async ({ data }) => {
	const brief = String(data.brief ?? "").trim();
	const direction = String(data.direction ?? "").trim();
	if (brief.length < 12) return {
		ok: false,
		error: "Add the project brief first."
	};
	const { generateFrames } = await import("./media.server-ZxqDp9_W.mjs").then((n) => n.t);
	return generateFrames({
		brief: brief.slice(0, 4e3),
		direction: direction.slice(0, 400)
	});
});
//#endregion
export { findVisuals_createServerFn_handler, makeFrames_createServerFn_handler };

import { i as __toESM } from "../_runtime.mjs";
import { b as require_jsx_runtime, q as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { a as ImagePlus, i as LoaderCircle, n as Square, o as Download, r as Search, s as Check } from "../_libs/lucide-react.mjs";
import { n as previewPathPrefix } from "./router-DPozkYr6.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-XgwsMVxp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var pincode_mark_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='880'%20height='880'%20viewBox='0%200%20880%20880'%20role='img'%20aria-label='PINCODE%20IT%20official%20refined%20logo'%3e%3cdefs%3e%3clinearGradient%20id='pincode-v2-grad'%20x1='0.12'%20y1='0'%20x2='0.8'%20y2='1'%3e%3cstop%20offset='0'%20stop-color='%2300E894'/%3e%3cstop%20offset='0.48'%20stop-color='%2300D5A3'/%3e%3cstop%20offset='1'%20stop-color='%2300B6B9'/%3e%3c/linearGradient%3e%3c/defs%3e%3cg%20fill='url(%23pincode-v2-grad)'%3e%3cg%20transform='translate(-276%20-240)%20scale(0.94)'%3e%3cpath%20d='M%20750%20332%20Q%20768%20321%20786%20332%20L%201136%20533%20Q%201157%20544%201157%20565%20L%201157%20964%20Q%201157%20986%201137%20998%20L%20893%201139%20Q%20878%201148%20864%201139%20L%20837%201124%20Q%20828%201119%20832%201108%20Q%20839%201084%20860%201093%20L%20871%201100%20Q%20887%201109%20902%201100%20L%201077%20998%20Q%201094%20988%201094%20969%20L%201094%20604%20Q%201094%20584%201076%20573%20L%20787%20405%20Q%20768%20394%20750%20405%20L%20453%20576%20Q%20438%20585%20438%20605%20L%20438%20947%20Q%20438%20964%20454%20974%20L%20533%201020%20L%20533%20898%20L%20589%20898%20L%20589%201050%20Q%20589%201074%20570%201084%20Q%20553%201093%20534%201082%20L%20398%201003%20Q%20378%20990%20378%20966%20L%20378%20563%20Q%20378%20542%20396%20532%20Z'/%3e%3cpath%20fill-rule='evenodd'%20d='M%20751%20508%20Q%20769%20498%20786%20508%20L%20981%20620%20Q%201003%20633%201003%20654%20L%201003%20879%20Q%201003%20902%20982%20914%20L%20784%201029%20Q%20767%201039%20750%201029%20L%20551%20914%20Q%20533%20902%20533%20881%20L%20533%20656%20Q%20533%20634%20553%20623%20Z%20M%20774%20613%20Q%20781%20609%20789%20614%20L%20878%20665%20Q%20888%20671%20888%20682%20L%20888%20699%20Q%20888%20714%20875%20707%20L%20789%20660%20Q%20782%20656%20775%20660%20L%20694%20708%20Q%20688%20713%20688%20723%20L%20688%20814%20Q%20688%20823%20696%20827%20L%20777%20875%20Q%20784%20879%20791%20875%20L%20876%20826%20Q%20889%20820%20889%20835%20L%20889%20855%20Q%20889%20865%20879%20871%20L%20792%20921%20Q%20783%20926%20774%20921%20L%20657%20854%20Q%20646%20846%20646%20835%20L%20646%20700%20Q%20646%20686%20659%20679%20Z'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e";
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var findVisuals = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("d9110f812e37a44a97965e8bc9e068fe793f10b1727e4384b345d3fd734a605d"));
var makeFrames = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("18435af5bd0efa1d7237228004d151b8a029c7e55b8e1f1e44ef20069212492b"));
var SAMPLE = "Grey-label forex broker site. Dark-mode MT4 and MT5 candlestick charts, a multi-monitor dealing desk, a clean client CRM dashboard, and a quiet server room that suggests liquidity and uptime. No cash piles, no handshakes.";
var COUNTS = [
	12,
	24,
	36
];
function apiPath(path) {
	if (typeof window === "undefined") return path;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? `${prefix}${path}` : path;
}
function Studio() {
	const [brief, setBrief] = (0, import_react.useState)(SAMPLE);
	const [count, setCount] = (0, import_react.useState)(24);
	const [sites, setSites] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [packing, setPacking] = (0, import_react.useState)(false);
	const [making, setMaking] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [board, setBoard] = (0, import_react.useState)(null);
	const [picked, setPicked] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [frames, setFrames] = (0, import_react.useState)([]);
	const selectedHits = (0, import_react.useMemo)(() => board?.hits.filter((hit) => picked.has(hit.id)) ?? [], [board, picked]);
	async function onSearch() {
		setBusy(true);
		setError("");
		setFrames([]);
		try {
			const extra = sites.split(/\n+/).map((line) => line.trim()).filter(Boolean);
			const result = await findVisuals({ data: {
				brief,
				count,
				sites: extra
			} });
			if (!result.ok) {
				setError(result.error);
				return;
			}
			setBoard(result);
			setPicked(new Set(result.hits.map((hit) => hit.id)));
		} catch {
			setError("Search did not finish. Try again.");
		} finally {
			setBusy(false);
		}
	}
	function toggle(id) {
		setPicked((current) => {
			const next = new Set(current);
			if (next.has(id)) next.delete(id);
			else next.add(id);
			return next;
		});
	}
	async function download(urls, name) {
		if (urls.length === 0) return;
		setPacking(true);
		setError("");
		try {
			const res = await fetch(apiPath("/api/pack"), {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({ urls: urls.slice(0, 24) })
			});
			if (!res.ok) {
				setError("Some images did not come back. Select others and download again.");
				return;
			}
			const blob = await res.blob();
			const href = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = href;
			link.download = name;
			link.click();
			URL.revokeObjectURL(href);
		} catch {
			setError("Download did not finish.");
		} finally {
			setPacking(false);
		}
	}
	async function copyLinks(urls) {
		try {
			await navigator.clipboard.writeText(urls.join("\n"));
		} catch {
			setError("Could not copy the links.");
		}
	}
	async function onGenerate() {
		setMaking(true);
		setError("");
		try {
			const result = await makeFrames({ data: {
				brief,
				direction: board?.direction ?? ""
			} });
			if (!result.ok) {
				setError(result.error);
				return;
			}
			setFrames(result.images);
		} catch {
			setError("Could not make the frames.");
		} finally {
			setMaking(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-paper text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "border-b border-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-5 sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "https://www.pincodeit.com/",
						className: "flex items-center gap-3",
						target: "_blank",
						rel: "noreferrer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: pincode_mark_default,
							alt: "",
							className: "size-9"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-xs font-extrabold tracking-widest text-green uppercase",
							children: "Design · Engineering · Support"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-lg font-extrabold tracking-tight",
							children: "PINCODE IT"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "hidden max-w-xs text-right text-sm leading-relaxed text-muted sm:block",
						children: "Coding made simple. Find the frames before the build."
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-6xl px-4 py-8 sm:px-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-extrabold tracking-widest text-green uppercase",
							children: "01 / Visual desk"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl",
							children: "Find the right frames."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-relaxed text-muted",
							children: "Paste a project brief. PINCODE IT names the scenes, then brings commercially usable photos into one board."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 grid gap-8 lg:grid-cols-[22rem_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "lg:sticky lg:top-6 lg:self-start",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "space-y-5 rounded-2xl border border-line bg-card p-5",
							onSubmit: (event) => {
								event.preventDefault();
								onSearch();
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "brief",
									className: "text-sm font-semibold",
									children: "Project brief"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									id: "brief",
									value: brief,
									onChange: (event) => setBrief(event.target.value),
									rows: 8,
									className: "mt-2 w-full resize-y rounded-xl border border-line bg-paper px-3 py-3 text-sm leading-relaxed outline-none focus:border-green"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
									className: "text-sm font-semibold",
									children: "How many"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 grid grid-cols-3 gap-2",
									children: COUNTS.map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setCount(value),
										className: count === value ? "h-11 rounded-xl bg-deep text-on-green text-sm font-semibold" : "h-11 rounded-xl border border-line bg-paper text-sm font-semibold",
										children: value
									}, value))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "sites",
										className: "text-sm font-semibold",
										children: "Extra sites"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs leading-relaxed text-muted",
										children: "One link per line. Those pages are searched with the libraries. Leave this blank if you have none."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										id: "sites",
										value: sites,
										onChange: (event) => setSites(event.target.value),
										rows: 3,
										placeholder: "https://example.com/about",
										className: "mt-2 w-full resize-y rounded-xl border border-line bg-paper px-3 py-3 text-sm outline-none focus:border-green"
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									disabled: busy,
									className: "flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-green text-sm font-semibold text-on-green disabled:opacity-60",
									children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4" }), busy ? "Searching…" : "Find frames"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs leading-relaxed text-muted",
									children: "The brief can be Bangla or English. Photos come from Openverse and Wikimedia. The license stays on the card."
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "min-w-0 space-y-5",
						children: [
							error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "rounded-xl border border-line bg-card px-4 py-3 text-sm text-green",
								role: "alert",
								children: error
							}) : null,
							!board && !busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-dashed border-line px-6 py-16 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-sans font-extrabold tracking-tight text-3xl",
									children: "The board is empty"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted",
									children: "The sample brief is a forex desk. Run it, or replace it with your own project."
								})]
							}) : null,
							busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-line bg-card px-6 py-14 text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mx-auto size-6 animate-spin text-green" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-4 font-sans font-extrabold tracking-tight text-3xl",
										children: "Reading the brief"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-muted",
										children: "A few scenes are searched together next."
									})
								]
							}) : null,
							board && !busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-end justify-between gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "max-w-xl",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-sans font-extrabold tracking-tight text-4xl leading-none",
											children: board.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-3 text-sm leading-relaxed text-muted",
											children: board.direction
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm font-semibold",
										children: [board.hits.length, " frames"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-2",
									children: board.queries.map((query) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-full bg-mint px-3 py-1 text-xs font-medium text-deep",
										children: query
									}, query))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setPicked(new Set(board.hits.map((hit) => hit.id))),
											className: "h-11 rounded-xl border border-line bg-card px-4 text-sm font-semibold",
											children: "Select all"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setPicked(/* @__PURE__ */ new Set()),
											className: "h-11 rounded-xl border border-line bg-card px-4 text-sm font-semibold",
											children: "Clear"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: packing || selectedHits.length === 0,
											onClick: () => void download(selectedHits.map((hit) => hit.full), "pincode-selected.zip"),
											className: "flex h-11 items-center gap-2 rounded-xl bg-deep px-4 text-sm font-semibold text-on-green disabled:opacity-50",
											children: [
												packing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }),
												"Selected (",
												selectedHits.length,
												")"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: packing,
											onClick: () => void download(board.hits.map((hit) => hit.full), "pincode-all.zip"),
											className: "h-11 rounded-xl border border-line bg-card px-4 text-sm font-semibold disabled:opacity-50",
											children: "Download all"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => void copyLinks(selectedHits.map((hit) => hit.full)),
											className: "h-11 rounded-xl border border-line bg-card px-4 text-sm font-semibold",
											children: "Copy links"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: making,
											onClick: () => void onGenerate(),
											className: "flex h-11 items-center gap-2 rounded-xl border border-green px-4 text-sm font-semibold text-green disabled:opacity-50",
											children: [making ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "size-4" }), "4 original frames"]
										})
									]
								}),
								frames.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mb-3 text-sm font-semibold",
									children: "Original frames"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 gap-3 sm:grid-cols-4",
									children: frames.map((frame) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: frame.url,
										target: "_blank",
										rel: "noreferrer",
										className: "block overflow-hidden rounded-xl border border-line",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: frame.url,
											alt: "",
											referrerPolicy: "no-referrer",
											className: "aspect-video w-full object-cover"
										})
									}, frame.id))
								})] }) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
									children: board.hits.map((hit) => {
										const on = picked.has(hit.id);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "overflow-hidden rounded-2xl border border-line bg-card",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => toggle(hit.id),
												className: "relative block w-full text-left",
												"aria-pressed": on,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: hit.thumb,
													alt: hit.title,
													referrerPolicy: "no-referrer",
													className: "aspect-video w-full object-cover"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: on ? "absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-green text-on-green" : "absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-card text-ink",
													children: on ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "size-4" })
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1 px-3 py-3",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "line-clamp-2 text-sm font-medium",
														children: hit.title
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs text-muted",
														children: [
															hit.source,
															" · ",
															hit.license,
															hit.creator ? ` · ${hit.creator}` : ""
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
														href: hit.page,
														target: "_blank",
														rel: "noreferrer",
														className: "text-xs font-semibold text-green",
														children: "Source"
													})
												]
											})]
										}, hit.id);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs leading-relaxed text-muted",
									children: board.notes.join(" ")
								})
							] }) : null
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-xs text-muted sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "PINCODE IT · Design, engineering, support" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "https://www.pincodeit.com/",
						className: "font-semibold text-green",
						target: "_blank",
						rel: "noreferrer",
						children: "pincodeit.com"
					})]
				})
			})
		]
	});
}
var SplitComponent = Studio;
//#endregion
export { SplitComponent as component };

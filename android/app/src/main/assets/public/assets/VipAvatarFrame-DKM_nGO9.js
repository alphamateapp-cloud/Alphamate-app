import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { Mn as Crown } from "./vendor-icons-m0EgaBgz.js";
import { a as safeImageSrc, t as DEFAULT_AVATAR_URL } from "./imageHd-4eTjdEAJ.js";
// src/components/brand/VipFrameSvg.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
/**
* High-Fidelity SVG Renderer for Alpha Mate VIP Frames (VIP 1 - VIP 12)
* Meticulously matching the official collection artwork:
* VIP 1: Silver Guardian
* VIP 2: Bronze Elite
* VIP 3: Golden Member
* VIP 4: Platinum Star
* VIP 5: Sapphire Lord
* VIP 6: Emerald Knight
* VIP 7: Ruby Master
* VIP 8: Amethyst Royal
* VIP 9: Diamond Emperor
* VIP 10: Sovereign King
* VIP 11: Celestial Overlord
* VIP 12: Alpha Emperor (featuring sculpted roaring Lion heads & grand wings)
*/
var VipFrameSvg = ({ vipTier, className = "", idPrefix = "vip" }) => {
	const uid = `${idPrefix}-${vipTier}`;
	const renderPlaque = (label, fillGradId, strokeGradId, textColor, borderStroke = "1.5") => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
		filter: `url(#${uid}-plaque-shadow)`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
				points: "70,154 130,154 138,164 130,174 70,174 62,164",
				fill: `url(#${fillGradId})`,
				stroke: `url(#${strokeGradId})`,
				strokeWidth: borderStroke,
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
				points: "72,156 128,156 134,164 128,172 72,172 66,164",
				fill: "none",
				stroke: textColor,
				strokeOpacity: "0.3",
				strokeWidth: "0.8"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "100",
				y: "167.5",
				textAnchor: "middle",
				fontSize: "9.5",
				fontWeight: "900",
				fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
				letterSpacing: "0.6px",
				fill: textColor,
				style: { filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.8))" },
				children: label
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 200 200",
		className: `w-full h-full pointer-events-none overflow-visible select-none ${className}`,
		fill: "none",
		xmlns: "http://www.w3.org/2000/svg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("filter", {
					id: `${uid}-plaque-shadow`,
					x: "-20%",
					y: "-20%",
					width: "140%",
					height: "140%",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("feDropShadow", {
						dx: "0",
						dy: "2",
						stdDeviation: "2.5",
						floodColor: "#000000",
						floodOpacity: "0.75"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("filter", {
					id: `${uid}-glow`,
					x: "-30%",
					y: "-30%",
					width: "160%",
					height: "160%",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("feGaussianBlur", {
						stdDeviation: "3",
						result: "blur"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("feMerge", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("feMergeNode", { in: "blur" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("feMergeNode", { in: "SourceGraphic" })] })]
				}),
				vipTier === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-silver-ring`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#CBD5E1"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "25%",
								stopColor: "#F8FAFC"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#94A3B8"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "75%",
								stopColor: "#FFFFFF"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#64748B"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-amethyst`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#E9D5FF"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#A855F7"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#6B21A8"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-plaque-bg`,
						x1: "0%",
						y1: "0%",
						x2: "0%",
						y2: "100%",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0%",
							stopColor: "#1E293B"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: "#090D16"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-silver-stroke`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "0%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#94A3B8"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#F8FAFC"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#94A3B8"
							})
						]
					})
				] }),
				vipTier === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-bronze-ring`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#E2A76F"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "30%",
								stopColor: "#FDE68A"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "55%",
								stopColor: "#CD7F32"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "85%",
								stopColor: "#8C5523"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#E2A76F"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-gold-star`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#FEF08A"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#F59E0B"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#B45309"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-plaque-bg`,
						x1: "0%",
						y1: "0%",
						x2: "0%",
						y2: "100%",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0%",
							stopColor: "#2E1609"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: "#140803"
						})]
					})
				] }),
				vipTier === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-gold-ring`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#FDE047"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "25%",
								stopColor: "#FFFFFF"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#EAB308"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "75%",
								stopColor: "#CA8A04"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#FEF08A"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-gold-leaves`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#FEF08A"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "45%",
								stopColor: "#F59E0B"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#B45309"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-plaque-bg`,
						x1: "0%",
						y1: "0%",
						x2: "0%",
						y2: "100%",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0%",
							stopColor: "#3A2003"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: "#180C01"
						})]
					})
				] }),
				vipTier === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-ice-ring`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#38BDF8"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "30%",
								stopColor: "#E0F2FE"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "55%",
								stopColor: "#0284C7"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "80%",
								stopColor: "#BAE6FD"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#0369A1"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-crystal-grad`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#FFFFFF"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "40%",
								stopColor: "#38BDF8"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#0284C7"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-plaque-bg`,
						x1: "0%",
						y1: "0%",
						x2: "0%",
						y2: "100%",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0%",
							stopColor: "#082F49"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: "#031522"
						})]
					})
				] }),
				vipTier === 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-sapphire-ring`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#60A5FA"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "30%",
								stopColor: "#93C5FD"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "60%",
								stopColor: "#1D4ED8"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "85%",
								stopColor: "#38BDF8"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#1E3A8A"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-sapphire-gem`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#E0F2FE"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#2563EB"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#1E3A8A"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-plaque-bg`,
						x1: "0%",
						y1: "0%",
						x2: "0%",
						y2: "100%",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0%",
							stopColor: "#172554"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: "#080E23"
						})]
					})
				] }),
				vipTier === 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-emerald-ring`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#34D399"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "25%",
								stopColor: "#A7F3D0"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#059669"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "75%",
								stopColor: "#6EE7B7"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#047857"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-emerald-gem`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#D1FAE5"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#10B981"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#064E3B"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-plaque-bg`,
						x1: "0%",
						y1: "0%",
						x2: "0%",
						y2: "100%",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0%",
							stopColor: "#064E3B"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: "#022118"
						})]
					})
				] }),
				vipTier === 7 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-ruby-ring`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#F87171"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "30%",
								stopColor: "#FECACA"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "55%",
								stopColor: "#DC2626"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "85%",
								stopColor: "#991B1B"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#EF4444"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-ruby-gem`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#FEE2E2"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#EF4444"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#7F1D1D"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-plaque-bg`,
						x1: "0%",
						y1: "0%",
						x2: "0%",
						y2: "100%",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0%",
							stopColor: "#450A0A"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: "#1B0404"
						})]
					})
				] }),
				vipTier === 8 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-amethyst-ring`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#C084FC"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "30%",
								stopColor: "#F3E8FF"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "55%",
								stopColor: "#9333EA"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "85%",
								stopColor: "#6B21A8"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#A855F7"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-royal-gold`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#FEF08A"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#F59E0B"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#B45309"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-plaque-bg`,
						x1: "0%",
						y1: "0%",
						x2: "0%",
						y2: "100%",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0%",
							stopColor: "#3B0764"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: "#150226"
						})]
					})
				] }),
				vipTier === 9 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-diamond-ring`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#BAE6FD"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "25%",
								stopColor: "#FFFFFF"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#38BDF8"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "75%",
								stopColor: "#0284C7"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#E0F2FE"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-tiara-grad`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#FFFFFF"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "45%",
								stopColor: "#7DD3FC"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#0284C7"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-plaque-bg`,
						x1: "0%",
						y1: "0%",
						x2: "0%",
						y2: "100%",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0%",
							stopColor: "#0C4A6E"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: "#031F30"
						})]
					})
				] }),
				vipTier === 10 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-king-gold`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#FDE047"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "25%",
								stopColor: "#FFFBEB"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#EAB308"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "75%",
								stopColor: "#CA8A04"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#F59E0B"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-king-wings`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#FFFBEB"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "35%",
								stopColor: "#FDE047"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "70%",
								stopColor: "#D97706"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#92400E"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-king-ruby`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#FECACA"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#EF4444"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#991B1B"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-plaque-bg`,
						x1: "0%",
						y1: "0%",
						x2: "0%",
						y2: "100%",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0%",
							stopColor: "#451A03"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: "#1B0901"
						})]
					})
				] }),
				vipTier === 11 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-celestial-purple`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#E879F9"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "40%",
								stopColor: "#A855F7"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#581C87"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-celestial-gold`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#FEF08A"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#F59E0B"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#B45309"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-plaque-bg`,
						x1: "0%",
						y1: "0%",
						x2: "0%",
						y2: "100%",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0%",
							stopColor: "#3B0764"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: "#170326"
						})]
					})
				] }),
				vipTier === 12 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-emperor-gold`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#FFFBEB"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "25%",
								stopColor: "#FDE047"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#EAB308"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "75%",
								stopColor: "#CA8A04"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#B45309"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-emperor-purple`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#F0ABFC"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "40%",
								stopColor: "#C084FC"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "75%",
								stopColor: "#7E22CE"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#3B0764"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-lion-shading`,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#FEF08A"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "40%",
								stopColor: "#F59E0B"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "75%",
								stopColor: "#B45309"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#78350F"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: `${uid}-plaque-bg`,
						x1: "0%",
						y1: "0%",
						x2: "0%",
						y2: "100%",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#451A03"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#3B0764"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#150226"
							})
						]
					})
				] })
			] }),
			vipTier === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "58",
					stroke: "#A855F7",
					strokeWidth: "1.5",
					strokeOpacity: "0.4"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "54",
					stroke: `url(#${uid}-silver-ring)`,
					strokeWidth: "4"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "48",
					stroke: "#E2E8F0",
					strokeWidth: "1.2",
					strokeOpacity: "0.7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "46",
					cy: "100",
					r: "3",
					fill: "#A855F7",
					style: { filter: "drop-shadow(0 0 4px #C084FC)" }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M46 94 L46 106 M40 100 L52 100",
					stroke: "#E9D5FF",
					strokeWidth: "1",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "154",
					cy: "100",
					r: "3",
					fill: "#A855F7",
					style: { filter: "drop-shadow(0 0 4px #C084FC)" }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M154 94 L154 106 M148 100 L160 100",
					stroke: "#E9D5FF",
					strokeWidth: "1",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					transform: "translate(100, 44)",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
						points: "0,-8 7,0 0,8 -7,0",
						fill: `url(#${uid}-amethyst)`,
						stroke: "#F8FAFC",
						strokeWidth: "1.2",
						style: { filter: "drop-shadow(0 0 6px #A855F7)" }
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
						points: "0,-4 3,0 0,4 -3,0",
						fill: "#FFFFFF",
						fillOpacity: "0.75"
					})]
				}),
				renderPlaque("VIP 1", `${uid}-plaque-bg`, `${uid}-silver-stroke`, "#F8FAFC", "1.8")
			] }),
			vipTier === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "57",
					stroke: "#CD7F32",
					strokeWidth: "1",
					strokeOpacity: "0.35"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "53",
					stroke: `url(#${uid}-bronze-ring)`,
					strokeWidth: "4.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "47.5",
					stroke: "#FDE68A",
					strokeWidth: "1",
					strokeOpacity: "0.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-bronze-ring)`,
					stroke: "#8C5523",
					strokeWidth: "0.8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 68 155 Q 54 148 50 136 Q 58 139 65 147 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 58 144 Q 48 136 46 124 Q 54 128 60 137 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 52 130 Q 44 120 44 108 Q 50 114 54 124 Z" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-bronze-ring)`,
					stroke: "#8C5523",
					strokeWidth: "0.8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 132 155 Q 146 148 150 136 Q 142 139 135 147 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 142 144 Q 152 136 154 124 Q 146 128 140 137 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 148 130 Q 156 120 156 108 Q 150 114 146 124 Z" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					transform: "translate(100, 43)",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
						points: "0,-10 3,-3 10,-3 4,2 6,9 0,5 -6,9 -4,2 -10,-3 -3,-3",
						fill: `url(#${uid}-gold-star)`,
						stroke: "#FFFBEB",
						strokeWidth: "0.8",
						style: { filter: "drop-shadow(0 0 5px #F59E0B)" }
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "0",
						cy: "1",
						r: "1.5",
						fill: "#FFFFFF"
					})]
				}),
				renderPlaque("VIP 2", `${uid}-plaque-bg`, `${uid}-bronze-ring`, "#FDE68A", "1.8")
			] }),
			vipTier === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "58",
					stroke: "#FDE047",
					strokeWidth: "1.2",
					strokeOpacity: "0.45"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "53",
					stroke: `url(#${uid}-gold-ring)`,
					strokeWidth: "5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "47",
					stroke: "#FFFBEB",
					strokeWidth: "1.2",
					strokeOpacity: "0.75"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-gold-leaves)`,
					stroke: "#B45309",
					strokeWidth: "0.9",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 70 158 Q 50 152 46 138 Q 56 141 66 150 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 58 146 Q 42 138 38 122 Q 48 126 56 138 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 48 132 Q 36 120 34 104 Q 44 109 48 122 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 42 116 Q 34 102 36 88 Q 42 96 44 108 Z" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-gold-leaves)`,
					stroke: "#B45309",
					strokeWidth: "0.9",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 130 158 Q 150 152 154 138 Q 144 141 134 150 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 142 146 Q 158 138 162 122 Q 152 126 144 138 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 152 132 Q 164 120 166 104 Q 156 109 152 122 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 158 116 Q 166 102 164 88 Q 158 96 156 108 Z" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					transform: "translate(100, 42)",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M0 -14 L2 0 L0 14 L-2 0 Z M-14 0 L0 2 L14 0 L0 -2 Z",
							fill: "#FFFBEB",
							fillOpacity: "0.6"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "0,-11 3.5,-3 11,-3 5,2 7,10 0,6 -7,10 -5,2 -11,-3 -3.5,-3",
							fill: `url(#${uid}-gold-ring)`,
							stroke: "#FFFFFF",
							strokeWidth: "1",
							style: { filter: "drop-shadow(0 0 7px #FACC15)" }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "0",
							cy: "1",
							r: "2",
							fill: "#FFFFFF"
						})
					]
				}),
				renderPlaque("VIP 3", `${uid}-plaque-bg`, `${uid}-gold-ring`, "#FEF08A", "2")
			] }),
			vipTier === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "58",
					stroke: "#38BDF8",
					strokeWidth: "1.2",
					strokeOpacity: "0.4"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "53",
					stroke: `url(#${uid}-ice-ring)`,
					strokeWidth: "4.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "47.5",
					stroke: "#BAE6FD",
					strokeWidth: "1.2",
					strokeOpacity: "0.7"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-crystal-grad)`,
					stroke: "#0284C7",
					strokeWidth: "0.8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "68,154 48,152 42,142 58,146" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "56,144 32,136 26,124 46,134" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "48,130 24,118 20,104 38,118" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-crystal-grad)`,
					stroke: "#0284C7",
					strokeWidth: "0.8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "132,154 152,152 158,142 142,146" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "144,144 168,136 174,124 154,134" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "152,130 176,118 180,104 162,118" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					transform: "translate(100, 42)",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "0,-10 9,0 0,10 -9,0",
							fill: `url(#${uid}-crystal-grad)`,
							stroke: "#FFFFFF",
							strokeWidth: "1.2",
							style: { filter: "drop-shadow(0 0 7px #00F5FF)" }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "0,-6 5,0 0,6 -5,0",
							fill: "#E0F2FE",
							fillOpacity: "0.8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "0",
							cy: "0",
							r: "1.5",
							fill: "#FFFFFF"
						})
					]
				}),
				renderPlaque("VIP 4", `${uid}-plaque-bg`, `${uid}-ice-ring`, "#E0F2FE", "2")
			] }),
			vipTier === 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "59",
					stroke: "#60A5FA",
					strokeWidth: "1.5",
					strokeOpacity: "0.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "53",
					stroke: `url(#${uid}-sapphire-ring)`,
					strokeWidth: "5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "47",
					stroke: "#93C5FD",
					strokeWidth: "1.2",
					strokeOpacity: "0.8"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-sapphire-ring)`,
					stroke: "#1E3A8A",
					strokeWidth: "0.9",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "66,155 42,156 34,144 54,146" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "54,144 26,140 18,126 42,132" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "46,130 16,120 10,104 34,116" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "42,114 14,98 12,82 34,98" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-sapphire-ring)`,
					stroke: "#1E3A8A",
					strokeWidth: "0.9",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "134,155 158,156 166,144 146,146" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "146,144 174,140 182,126 158,132" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "154,130 184,120 190,104 166,116" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "158,114 186,98 188,82 166,98" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					transform: "translate(100, 41)",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "0,-11 10,0 0,11 -10,0",
							fill: `url(#${uid}-sapphire-gem)`,
							stroke: "#BAE6FD",
							strokeWidth: "1.4",
							style: { filter: "drop-shadow(0 0 8px #2563EB)" }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: "0",
							y1: "-11",
							x2: "0",
							y2: "11",
							stroke: "#FFFFFF",
							strokeWidth: "0.8",
							strokeOpacity: "0.8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: "-10",
							y1: "0",
							x2: "10",
							y2: "0",
							stroke: "#FFFFFF",
							strokeWidth: "0.8",
							strokeOpacity: "0.8"
						})
					]
				}),
				renderPlaque("VIP 5", `${uid}-plaque-bg`, `${uid}-sapphire-ring`, "#BAE6FD", "2")
			] }),
			vipTier === 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "59",
					stroke: "#34D399",
					strokeWidth: "1.5",
					strokeOpacity: "0.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "53",
					stroke: `url(#${uid}-emerald-ring)`,
					strokeWidth: "5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "47",
					stroke: "#A7F3D0",
					strokeWidth: "1.2",
					strokeOpacity: "0.8"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-emerald-ring)`,
					stroke: "#064E3B",
					strokeWidth: "0.9",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 68 156 Q 46 150 40 136 Q 52 139 64 148 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 56 144 Q 34 134 28 118 Q 42 122 52 136 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 46 130 Q 24 116 20 98 Q 34 104 42 120 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 40 114 Q 22 96 22 78 Q 32 86 38 102 Z" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-emerald-ring)`,
					stroke: "#064E3B",
					strokeWidth: "0.9",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 132 156 Q 154 150 160 136 Q 148 139 136 148 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 144 144 Q 166 134 172 118 Q 158 122 148 136 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 154 130 Q 176 116 180 98 Q 166 104 158 120 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 160 114 Q 178 96 178 78 Q 168 86 162 102 Z" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					transform: "translate(100, 41)",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
						points: "0,-11 10,0 0,11 -10,0",
						fill: `url(#${uid}-emerald-gem)`,
						stroke: "#D1FAE5",
						strokeWidth: "1.4",
						style: { filter: "drop-shadow(0 0 8px #10B981)" }
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
						points: "0,-6 6,0 0,6 -6,0",
						fill: "#FFFFFF",
						fillOpacity: "0.6"
					})]
				}),
				renderPlaque("VIP 6", `${uid}-plaque-bg`, `${uid}-emerald-ring`, "#A7F3D0", "2")
			] }),
			vipTier === 7 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "59",
					stroke: "#EF4444",
					strokeWidth: "1.5",
					strokeOpacity: "0.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "53",
					stroke: `url(#${uid}-ruby-ring)`,
					strokeWidth: "5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "47",
					stroke: "#FECACA",
					strokeWidth: "1.2",
					strokeOpacity: "0.8"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-ruby-ring)`,
					stroke: "#7F1D1D",
					strokeWidth: "0.9",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "66,155 38,154 28,140 52,144" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "52,142 22,136 12,120 40,128" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "44,126 12,114 4,96 32,112" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "40,110 10,92 6,74 32,94" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-ruby-ring)`,
					stroke: "#7F1D1D",
					strokeWidth: "0.9",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "134,155 162,154 172,140 148,144" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "148,142 178,136 188,120 160,128" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "156,126 188,114 196,96 168,112" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "160,110 190,92 194,74 168,94" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					transform: "translate(100, 40)",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "0,-12 11,0 0,12 -11,0",
							fill: `url(#${uid}-ruby-gem)`,
							stroke: "#FEE2E2",
							strokeWidth: "1.5",
							style: { filter: "drop-shadow(0 0 9px #EF4444)" }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "0,-7 6,0 0,7 -6,0",
							fill: "#FFFFFF",
							fillOpacity: "0.65"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: "0",
							y1: "-12",
							x2: "0",
							y2: "12",
							stroke: "#FFFFFF",
							strokeWidth: "0.8",
							strokeOpacity: "0.9"
						})
					]
				}),
				renderPlaque("VIP 7", `${uid}-plaque-bg`, `${uid}-ruby-ring`, "#FECACA", "2")
			] }),
			vipTier === 8 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "59",
					stroke: "#C084FC",
					strokeWidth: "1.5",
					strokeOpacity: "0.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "53",
					stroke: `url(#${uid}-amethyst-ring)`,
					strokeWidth: "5.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "46.5",
					stroke: "#FDE047",
					strokeWidth: "1.3",
					strokeOpacity: "0.85"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-royal-gold)`,
					stroke: "#B45309",
					strokeWidth: "0.8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 70 158 Q 50 154 44 142 Q 56 144 66 152 Z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 130 158 Q 150 154 156 142 Q 144 144 134 152 Z" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-amethyst-ring)`,
					stroke: "#4C1D95",
					strokeWidth: "0.9",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "56,144 26,138 16,122 42,130" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "46,128 14,116 6,98 34,114" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "40,112 10,94 6,76 32,96" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-amethyst-ring)`,
					stroke: "#4C1D95",
					strokeWidth: "0.9",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "144,144 174,138 184,122 158,130" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "154,128 186,116 194,98 166,114" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "160,112 190,94 194,76 168,96" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					transform: "translate(100, 39)",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "0",
							cy: "0",
							r: "13",
							fill: `url(#${uid}-royal-gold)`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "0,-11 10,0 0,11 -10,0",
							fill: `url(#${uid}-amethyst-ring)`,
							stroke: "#FFFFFF",
							strokeWidth: "1.2",
							style: { filter: "drop-shadow(0 0 9px #C084FC)" }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "0,-6 6,0 0,6 -6,0",
							fill: "#F3E8FF",
							fillOpacity: "0.75"
						})
					]
				}),
				renderPlaque("VIP 8", `${uid}-plaque-bg`, `${uid}-royal-gold`, "#FEF08A", "2")
			] }),
			vipTier === 9 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "60",
					stroke: "#7DD3FC",
					strokeWidth: "1.8",
					strokeOpacity: "0.55"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "53",
					stroke: `url(#${uid}-diamond-ring)`,
					strokeWidth: "5.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "46.5",
					stroke: "#FFFFFF",
					strokeWidth: "1.4",
					strokeOpacity: "0.9"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-tiara-grad)`,
					stroke: "#0284C7",
					strokeWidth: "0.9",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "66,155 34,152 24,138 52,144" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "50,142 16,134 6,116 38,126" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "42,124 8,110 0,90 32,108" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "38,106 6,86 4,66 32,88" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-tiara-grad)`,
					stroke: "#0284C7",
					strokeWidth: "0.9",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "134,155 166,152 176,138 148,144" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "150,142 184,134 194,116 162,126" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "158,124 192,110 200,90 168,108" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "162,106 194,86 196,66 168,88" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					transform: "translate(100, 38)",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M -30 8 Q 0 4 30 8 L 26 13 Q 0 9 -26 13 Z",
							fill: `url(#${uid}-tiara-grad)`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "0,-18 5,-2 0,0 -5,-2",
							fill: "#FFFFFF",
							stroke: "#0284C7",
							strokeWidth: "0.8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "-14,-13 -9,-1 -14,2 -19,-1",
							fill: `url(#${uid}-tiara-grad)`,
							stroke: "#0284C7",
							strokeWidth: "0.8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "14,-13 19,-1 14,2 9,-1",
							fill: `url(#${uid}-tiara-grad)`,
							stroke: "#0284C7",
							strokeWidth: "0.8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "-26,-7 -22,1 -26,3 -30,1",
							fill: `url(#${uid}-tiara-grad)`,
							stroke: "#0284C7",
							strokeWidth: "0.8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "26,-7 30,1 26,3 22,1",
							fill: `url(#${uid}-tiara-grad)`,
							stroke: "#0284C7",
							strokeWidth: "0.8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "0,-18 4,-12 0,-6 -4,-12",
							fill: "#38BDF8",
							stroke: "#FFFFFF",
							strokeWidth: "0.8",
							style: { filter: "drop-shadow(0 0 6px #00F5FF)" }
						})
					]
				}),
				renderPlaque("VIP 9", `${uid}-plaque-bg`, `${uid}-diamond-ring`, "#E0F2FE", "2.2")
			] }),
			vipTier === 10 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "60",
					stroke: "#FDE047",
					strokeWidth: "1.8",
					strokeOpacity: "0.6"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "53",
					stroke: `url(#${uid}-king-gold)`,
					strokeWidth: "6"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "46.5",
					stroke: "#FFFBEB",
					strokeWidth: "1.5",
					strokeOpacity: "0.9"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-king-wings)`,
					stroke: "#78350F",
					strokeWidth: "0.9",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 66 156 Q 30 156 18 138 Q 38 140 54 146 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 50 144 Q 14 138 2 116 Q 24 122 42 130 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 42 128 Q 6 114 -4 88 Q 18 98 34 112 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 38 110 Q 4 90 2 64 Q 18 78 32 94 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 36 92 Q 10 70 14 46 Q 24 62 34 78 Z" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-king-wings)`,
					stroke: "#78350F",
					strokeWidth: "0.9",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 134 156 Q 170 156 182 138 Q 162 140 146 146 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 150 144 Q 186 138 198 116 Q 176 122 158 130 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 158 128 Q 194 114 204 88 Q 182 98 166 112 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 162 110 Q 196 90 198 64 Q 182 78 168 94 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 164 92 Q 190 70 186 46 Q 176 62 166 78 Z" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					transform: "translate(100, 36)",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M -32 10 Q 0 5 32 10 L 28 15 Q 0 10 -28 15 Z",
							fill: `url(#${uid}-king-gold)`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "0,-18 7,-2 0,2 -7,-2",
							fill: `url(#${uid}-king-gold)`,
							stroke: "#FFFBEB",
							strokeWidth: "0.8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "0",
							cy: "-14",
							r: "2.5",
							fill: `url(#${uid}-king-ruby)`,
							stroke: "#FFF",
							strokeWidth: "0.6",
							style: { filter: "drop-shadow(0 0 5px #EF4444)" }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "-16,-12 -9,0 -15,3 -22,0",
							fill: `url(#${uid}-king-gold)`,
							stroke: "#FFFBEB",
							strokeWidth: "0.8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "-16",
							cy: "-9",
							r: "2",
							fill: `url(#${uid}-king-ruby)`,
							stroke: "#FFF",
							strokeWidth: "0.5"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "-30,-6 -24,3 -28,5 -34,3",
							fill: `url(#${uid}-king-gold)`,
							stroke: "#FFFBEB",
							strokeWidth: "0.8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "16,-12 22,0 15,3 9,0",
							fill: `url(#${uid}-king-gold)`,
							stroke: "#FFFBEB",
							strokeWidth: "0.8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "16",
							cy: "-9",
							r: "2",
							fill: `url(#${uid}-king-ruby)`,
							stroke: "#FFF",
							strokeWidth: "0.5"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "30,-6 34,3 28,5 24,3",
							fill: `url(#${uid}-king-gold)`,
							stroke: "#FFFBEB",
							strokeWidth: "0.8"
						})
					]
				}),
				renderPlaque("VIP 10", `${uid}-plaque-bg`, `${uid}-king-gold`, "#FEF08A", "2.2")
			] }),
			vipTier === 11 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "61",
					stroke: "#E879F9",
					strokeWidth: "1.5",
					strokeOpacity: "0.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "59",
					stroke: "#FDE047",
					strokeWidth: "1",
					strokeOpacity: "0.6"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "53",
					stroke: `url(#${uid}-celestial-purple)`,
					strokeWidth: "6"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "46.5",
					stroke: `url(#${uid}-celestial-gold)`,
					strokeWidth: "1.8"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-celestial-purple)`,
					stroke: "#3B0764",
					strokeWidth: "0.9",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 64 156 Q 26 156 12 136 Q 32 140 50 146 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 46 142 Q 8 136 -4 114 Q 18 120 38 128 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 38 126 Q -2 110 -10 84 Q 12 96 30 110 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 34 108 Q -4 86 -6 60 Q 12 74 28 92 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 32 88 Q 4 64 6 40 Q 18 56 28 74 Z" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-celestial-gold)`,
					stroke: "#78350F",
					strokeWidth: "0.8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 60 150 Q 36 146 28 130 Q 42 134 52 142 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 48 134 Q 24 126 16 108 Q 30 114 42 124 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 40 118 Q 18 102 14 84 Q 26 92 36 106 Z" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-celestial-purple)`,
					stroke: "#3B0764",
					strokeWidth: "0.9",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 136 156 Q 174 156 188 136 Q 168 140 150 146 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 154 142 Q 192 136 204 114 Q 182 120 162 128 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 162 126 Q 202 110 210 84 Q 188 96 170 110 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 166 108 Q 204 86 206 60 Q 188 74 172 92 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 168 88 Q 196 64 194 40 Q 182 56 172 74 Z" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-celestial-gold)`,
					stroke: "#78350F",
					strokeWidth: "0.8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 140 150 Q 164 146 172 130 Q 158 134 148 142 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 152 134 Q 176 126 184 108 Q 170 114 158 124 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 160 118 Q 182 102 186 84 Q 174 92 164 106 Z" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					transform: "translate(100, 35)",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M -34 10 Q 0 4 34 10 L 30 15 Q 0 9 -30 15 Z",
							fill: `url(#${uid}-celestial-gold)`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "0,-19 7,-2 0,2 -7,-2",
							fill: `url(#${uid}-celestial-gold)`,
							stroke: "#FFFFFF",
							strokeWidth: "0.8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "0,-18 4,-12 0,-6 -4,-12",
							fill: `url(#${uid}-celestial-purple)`,
							stroke: "#FFF",
							strokeWidth: "0.6",
							style: { filter: "drop-shadow(0 0 6px #C084FC)" }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "-18,-13 -11,0 -17,3 -24,0",
							fill: `url(#${uid}-celestial-gold)`,
							stroke: "#FFF",
							strokeWidth: "0.8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "-18",
							cy: "-10",
							r: "2.2",
							fill: "#C084FC",
							stroke: "#FFF",
							strokeWidth: "0.5"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "-32,-7 -26,2 -30,5 -36,2",
							fill: `url(#${uid}-celestial-gold)`,
							stroke: "#FFF",
							strokeWidth: "0.8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "18,-13 24,0 17,3 11,0",
							fill: `url(#${uid}-celestial-gold)`,
							stroke: "#FFF",
							strokeWidth: "0.8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "18",
							cy: "-10",
							r: "2.2",
							fill: "#C084FC",
							stroke: "#FFF",
							strokeWidth: "0.5"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "32,-7 36,2 30,5 26,2",
							fill: `url(#${uid}-celestial-gold)`,
							stroke: "#FFF",
							strokeWidth: "0.8"
						})
					]
				}),
				renderPlaque("VIP 11", `${uid}-plaque-bg`, `${uid}-celestial-gold`, "#FEF08A", "2.4")
			] }),
			vipTier === 12 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "62",
					stroke: "#FDE047",
					strokeWidth: "2",
					strokeOpacity: "0.75"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "59",
					stroke: "#C084FC",
					strokeWidth: "1.2",
					strokeOpacity: "0.65"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "53",
					stroke: `url(#${uid}-emperor-gold)`,
					strokeWidth: "6.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "46",
					stroke: `url(#${uid}-emperor-purple)`,
					strokeWidth: "2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-emperor-gold)`,
					stroke: "#78350F",
					strokeWidth: "0.9",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 64 150 Q 20 148 4 126 Q 26 132 46 140 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 44 136 Q 0 126 -12 100 Q 14 108 34 120 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 34 118 Q -10 98 -16 68 Q 10 82 28 100 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 28 98 Q -12 74 -12 44 Q 8 60 24 80 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 26 76 Q -4 52 4 24 Q 16 42 24 60 Z" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					fill: `url(#${uid}-emperor-gold)`,
					stroke: "#78350F",
					strokeWidth: "0.9",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 136 150 Q 180 148 196 126 Q 174 132 154 140 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 156 136 Q 200 126 212 100 Q 186 108 166 120 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 166 118 Q 210 98 216 68 Q 190 82 172 100 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 172 98 Q 212 74 212 44 Q 192 60 176 80 Z" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M 174 76 Q 204 52 196 24 Q 184 42 176 60 Z" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					transform: "translate(100, 33)",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M -36 11 Q 0 5 36 11 L 32 16 Q 0 10 -32 16 Z",
							fill: `url(#${uid}-emperor-gold)`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "0,-20 8,-2 0,2 -8,-2",
							fill: `url(#${uid}-emperor-gold)`,
							stroke: "#FFF",
							strokeWidth: "0.9"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "0,-19 4.5,-13 0,-7 -4.5,-13",
							fill: `url(#${uid}-emperor-purple)`,
							stroke: "#FFF",
							strokeWidth: "0.7",
							style: { filter: "drop-shadow(0 0 7px #D946EF)" }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "0",
							cy: "-21",
							r: "2.2",
							fill: "#FDE047",
							stroke: "#FFF",
							strokeWidth: "0.6"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "-18,-14 -11,0 -18,4 -25,0",
							fill: `url(#${uid}-emperor-gold)`,
							stroke: "#FFF",
							strokeWidth: "0.8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "-18",
							cy: "-11",
							r: "2.5",
							fill: "#EF4444",
							stroke: "#FFF",
							strokeWidth: "0.6",
							style: { filter: "drop-shadow(0 0 4px #EF4444)" }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "-33,-8 -27,2 -31,5 -37,2",
							fill: `url(#${uid}-emperor-gold)`,
							stroke: "#FFF",
							strokeWidth: "0.8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "-33",
							cy: "-6",
							r: "1.8",
							fill: "#A855F7",
							stroke: "#FFF",
							strokeWidth: "0.5"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "18,-14 25,0 18,4 11,0",
							fill: `url(#${uid}-emperor-gold)`,
							stroke: "#FFF",
							strokeWidth: "0.8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "18",
							cy: "-11",
							r: "2.5",
							fill: "#EF4444",
							stroke: "#FFF",
							strokeWidth: "0.6",
							style: { filter: "drop-shadow(0 0 4px #EF4444)" }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "33,-8 37,2 31,5 27,2",
							fill: `url(#${uid}-emperor-gold)`,
							stroke: "#FFF",
							strokeWidth: "0.8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "33",
							cy: "-6",
							r: "1.8",
							fill: "#A855F7",
							stroke: "#FFF",
							strokeWidth: "0.5"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					transform: "translate(44, 154)",
					style: { filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.85))" },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M -16,-12 Q -22,-6 -20,6 Q -18,16 -8,22 Q 4,24 14,18 Q 18,12 16,0 Q 14,-10 6,-16 Q -6,-18 -16,-12 Z",
							fill: `url(#${uid}-lion-shading)`,
							stroke: "#78350F",
							strokeWidth: "0.9"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M -14,-6 Q -18,4 -10,12",
							stroke: "#FEF08A",
							strokeWidth: "0.9",
							fill: "none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M -18,2 Q -16,14 -4,18",
							stroke: "#FEF08A",
							strokeWidth: "0.9",
							fill: "none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M -10,-12 Q -4,-18 4,-12",
							stroke: "#FEF08A",
							strokeWidth: "0.9",
							fill: "none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "0",
							cy: "0",
							r: "11",
							fill: `url(#${uid}-emperor-gold)`,
							stroke: "#78350F",
							strokeWidth: "0.8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
							cx: "2",
							cy: "4",
							rx: "6.5",
							ry: "5",
							fill: "#FEF08A",
							stroke: "#78350F",
							strokeWidth: "0.6"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "1,2 4,2 2.5,4.5",
							fill: "#451A03"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M -1 6 Q 2 9 6 6 Z",
							fill: "#2E1003"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "0,6 1,8 2,6",
							fill: "#FFFFFF"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "4,6 5,8 6,6",
							fill: "#FFFFFF"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
							cx: "-2",
							cy: "-2",
							rx: "2",
							ry: "1.2",
							fill: "#451A03",
							transform: "rotate(-15 -2 -2)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "-1.8",
							cy: "-2.2",
							r: "0.6",
							fill: "#FEF08A"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
							cx: "4",
							cy: "-2",
							rx: "2",
							ry: "1.2",
							fill: "#451A03",
							transform: "rotate(10 4 -2)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "4.2",
							cy: "-2.2",
							r: "0.6",
							fill: "#FEF08A"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M -8,-8 Q -10,-14 -5,-11 Z",
							fill: `url(#${uid}-emperor-gold)`,
							stroke: "#78350F",
							strokeWidth: "0.7"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M 6,-10 Q 10,-15 11,-8 Z",
							fill: `url(#${uid}-emperor-gold)`,
							stroke: "#78350F",
							strokeWidth: "0.7"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					transform: "translate(156, 154) scale(-1, 1)",
					style: { filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.85))" },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M -16,-12 Q -22,-6 -20,6 Q -18,16 -8,22 Q 4,24 14,18 Q 18,12 16,0 Q 14,-10 6,-16 Q -6,-18 -16,-12 Z",
							fill: `url(#${uid}-lion-shading)`,
							stroke: "#78350F",
							strokeWidth: "0.9"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M -14,-6 Q -18,4 -10,12",
							stroke: "#FEF08A",
							strokeWidth: "0.9",
							fill: "none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M -18,2 Q -16,14 -4,18",
							stroke: "#FEF08A",
							strokeWidth: "0.9",
							fill: "none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M -10,-12 Q -4,-18 4,-12",
							stroke: "#FEF08A",
							strokeWidth: "0.9",
							fill: "none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "0",
							cy: "0",
							r: "11",
							fill: `url(#${uid}-emperor-gold)`,
							stroke: "#78350F",
							strokeWidth: "0.8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
							cx: "2",
							cy: "4",
							rx: "6.5",
							ry: "5",
							fill: "#FEF08A",
							stroke: "#78350F",
							strokeWidth: "0.6"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "1,2 4,2 2.5,4.5",
							fill: "#451A03"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M -1 6 Q 2 9 6 6 Z",
							fill: "#2E1003"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "0,6 1,8 2,6",
							fill: "#FFFFFF"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "4,6 5,8 6,6",
							fill: "#FFFFFF"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
							cx: "-2",
							cy: "-2",
							rx: "2",
							ry: "1.2",
							fill: "#451A03",
							transform: "rotate(-15 -2 -2)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "-1.8",
							cy: "-2.2",
							r: "0.6",
							fill: "#FEF08A"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
							cx: "4",
							cy: "-2",
							rx: "2",
							ry: "1.2",
							fill: "#451A03",
							transform: "rotate(10 4 -2)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "4.2",
							cy: "-2.2",
							r: "0.6",
							fill: "#FEF08A"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M -8,-8 Q -10,-14 -5,-11 Z",
							fill: `url(#${uid}-emperor-gold)`,
							stroke: "#78350F",
							strokeWidth: "0.7"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M 6,-10 Q 10,-15 11,-8 Z",
							fill: `url(#${uid}-emperor-gold)`,
							stroke: "#78350F",
							strokeWidth: "0.7"
						})
					]
				}),
				renderPlaque("VIP 12", `${uid}-plaque-bg`, `${uid}-emperor-gold`, "#FFFBEB", "2.6")
			] })
		]
	});
};
// src/components/brand/VipAvatarFrame.tsx
/**
* Resolves the active VIP frame tier (0-12) from a user's vipTier and/or equipped vipFrame id
* (e.g. "vip_frame_7" -> 7) so Profile DP and Party Room seats always match.
*/
function resolveVipFrameTier(vipTier, vipFrame) {
	if (typeof vipFrame === "string") {
		const match = /^vip_frame_(\d+)$/i.exec(vipFrame.trim());
		if (match) {
			const parsed = Number(match[1]);
			if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 12) return parsed;
		}
	}
	const numericTier = Math.floor(Number(vipTier) || 0);
	if (!Number.isFinite(numericTier) || numericTier <= 0) return 0;
	return Math.min(12, numericTier);
}
/**
* Official VIP Tier Configurations (VIP 1 - VIP 12 Complete Series)
* Matching the Alpha Mate VIP Frames Collection chart
*/
var VIP_TIER_CONFIGS = [
	{
		tier: 1,
		name: "Silver Guardian",
		badgeTitle: "VIP 1 Silver",
		colorName: "Silver & Amethyst",
		borderGradient: "from-[#CBD5E1] via-[#F8FAFC] to-[#94A3B8]",
		glowShadow: "shadow-[0_0_15px_rgba(203,213,225,0.7)]",
		primaryGlow: "rgba(203, 213, 225, 0.75)",
		secondaryGlow: "rgba(168, 85, 247, 0.5)",
		crownColor: "#CBD5E1",
		iconBg: "bg-slate-400/25",
		description: "Sterling silver double ring with amethyst diamond star & violet energy flare accents.",
		requiredLevel: 4,
		requiredCoins: 80,
		priceCoins: 5e3
	},
	{
		tier: 2,
		name: "Bronze Elite",
		badgeTitle: "VIP 2 Bronze",
		colorName: "Rose Bronze",
		borderGradient: "from-[#CD7F32] via-[#E2A76F] to-[#8C5523]",
		glowShadow: "shadow-[0_0_16px_rgba(205,127,50,0.75)]",
		primaryGlow: "rgba(205, 127, 50, 0.8)",
		secondaryGlow: "rgba(245, 158, 11, 0.55)",
		crownColor: "#CD7F32",
		iconBg: "bg-amber-700/25",
		description: "Warm rose-bronze ring crowned with a 5-point apex star and symmetrical bronze laurel wreath.",
		requiredLevel: 8,
		requiredCoins: 350,
		priceCoins: 12e3
	},
	{
		tier: 3,
		name: "Golden Member",
		badgeTitle: "VIP 3 Gold",
		colorName: "24K Radiant Gold",
		borderGradient: "from-[#FACC15] via-[#FFFBEB] to-[#D97706]",
		glowShadow: "shadow-[0_0_18px_rgba(250,204,21,0.85)]",
		primaryGlow: "rgba(255, 215, 0, 0.85)",
		secondaryGlow: "rgba(245, 158, 11, 0.65)",
		crownColor: "#FACC15",
		iconBg: "bg-amber-400/25",
		description: "Radiant 24K gold ring with shining golden star and rich golden laurel wreath hugging the bottom arc.",
		requiredLevel: 12,
		requiredCoins: 1150,
		priceCoins: 25e3
	},
	{
		tier: 4,
		name: "Platinum Star",
		badgeTitle: "VIP 4 Platinum",
		colorName: "Ice Platinum Cyan",
		borderGradient: "from-[#38BDF8] via-[#E0F2FE] to-[#0284C7]",
		glowShadow: "shadow-[0_0_20px_rgba(56,189,248,0.85)]",
		primaryGlow: "rgba(56, 189, 248, 0.85)",
		secondaryGlow: "rgba(0, 245, 255, 0.65)",
		crownColor: "#38BDF8",
		iconBg: "bg-sky-400/25",
		description: "Electric ice-blue platinum ring with sparkling cyan rhombus diamond and crystalline ice wing shards.",
		requiredLevel: 16,
		requiredCoins: 4e3,
		priceCoins: 45e3
	},
	{
		tier: 5,
		name: "Sapphire Lord",
		badgeTitle: "VIP 5 Sapphire",
		colorName: "Royal Sapphire",
		borderGradient: "from-[#2563EB] via-[#93C5FD] to-[#1E3A8A]",
		glowShadow: "shadow-[0_0_22px_rgba(37,99,235,0.85)]",
		primaryGlow: "rgba(37, 99, 235, 0.9)",
		secondaryGlow: "rgba(56, 189, 248, 0.7)",
		crownColor: "#60A5FA",
		iconBg: "bg-blue-600/30",
		description: "Deep royal sapphire crystal ring with neon electric blue border, apex sapphire jewel & layered crystal wings.",
		requiredLevel: 20,
		requiredCoins: 26e3,
		priceCoins: 75e3
	},
	{
		tier: 6,
		name: "Emerald Knight",
		badgeTitle: "VIP 6 Emerald",
		colorName: "Luminous Emerald",
		borderGradient: "from-[#059669] via-[#6EE7B7] to-[#047857]",
		glowShadow: "shadow-[0_0_24px_rgba(16,185,129,0.9)]",
		primaryGlow: "rgba(16, 185, 129, 0.9)",
		secondaryGlow: "rgba(52, 211, 153, 0.7)",
		crownColor: "#34D399",
		iconBg: "bg-emerald-500/30",
		description: "Vibrant emerald green crystal ring crowned with faceted emerald diamond & lush green crystal leaves.",
		requiredLevel: 24,
		requiredCoins: 1e5,
		priceCoins: 12e4
	},
	{
		tier: 7,
		name: "Ruby Master",
		badgeTitle: "VIP 7 Ruby",
		colorName: "Fiery Crimson Ruby",
		borderGradient: "from-[#DC2626] via-[#FECACA] to-[#991B1B]",
		glowShadow: "shadow-[0_0_26px_rgba(239,68,68,0.9)]",
		primaryGlow: "rgba(239, 68, 68, 0.9)",
		secondaryGlow: "rgba(249, 115, 22, 0.7)",
		crownColor: "#F87171",
		iconBg: "bg-red-500/30",
		description: "Fiery crimson ruby faceted ring, radiant apex ruby rhombus & crimson flame crystal wings.",
		requiredLevel: 28,
		requiredCoins: 356e3,
		priceCoins: 18e4
	},
	{
		tier: 8,
		name: "Amethyst Royal",
		badgeTitle: "VIP 8 Amethyst",
		colorName: "Royal Amethyst & Gold",
		borderGradient: "from-[#7E22CE] via-[#F3E8FF] to-[#581C87]",
		glowShadow: "shadow-[0_0_28px_rgba(168,85,247,0.9)]",
		primaryGlow: "rgba(168, 85, 247, 0.9)",
		secondaryGlow: "rgba(250, 204, 21, 0.65)",
		crownColor: "#C084FC",
		iconBg: "bg-purple-600/30",
		description: "Mystical violet amethyst ring with gold trim, apex jewel & purple crystal wings paired with golden laurels.",
		requiredLevel: 32,
		requiredCoins: 1118e3,
		priceCoins: 25e4
	},
	{
		tier: 9,
		name: "Diamond Emperor",
		badgeTitle: "VIP 9 Diamond",
		colorName: "Diamond Frost",
		borderGradient: "from-[#38BDF8] via-[#FFFFFF] to-[#0284C7]",
		glowShadow: "shadow-[0_0_32px_rgba(186,230,253,0.95)]",
		primaryGlow: "rgba(186, 230, 253, 0.95)",
		secondaryGlow: "rgba(56, 189, 248, 0.75)",
		crownColor: "#BAE6FD",
		iconBg: "bg-sky-400/30",
		description: "Brilliant ice diamond crystal ring crowned with Imperial Diamond Crown/Tiara & projecting crystal shards.",
		requiredLevel: 36,
		requiredCoins: 3229e3,
		priceCoins: 35e4
	},
	{
		tier: 10,
		name: "Sovereign King",
		badgeTitle: "VIP 10 King",
		colorName: "Royal Gold & Ruby",
		borderGradient: "from-[#FDE047] via-[#FFFBEB] to-[#D97706]",
		glowShadow: "shadow-[0_0_35px_rgba(255,215,0,0.95)]",
		primaryGlow: "rgba(255, 215, 0, 0.95)",
		secondaryGlow: "rgba(239, 68, 68, 0.75)",
		crownColor: "#FDE047",
		iconBg: "bg-amber-500/35",
		description: "Radiant 24K gold ring with inner ruby aura, Imperial Golden King Crown with ruby gems & layered angel wings.",
		requiredLevel: 40,
		requiredCoins: 875e4,
		priceCoins: 5e5
	},
	{
		tier: 11,
		name: "Celestial Overlord",
		badgeTitle: "VIP 11 Overlord",
		colorName: "Celestial Violet & Solar Gold",
		borderGradient: "from-[#A855F7] via-[#FEF08A] to-[#581C87]",
		glowShadow: "shadow-[0_0_38px_rgba(192,132,252,1)]",
		primaryGlow: "rgba(192, 132, 252, 1)",
		secondaryGlow: "rgba(250, 204, 21, 0.8)",
		crownColor: "#E879F9",
		iconBg: "bg-purple-600/35",
		description: "Cosmic purple and celestial gold halo with Regal Celestial Crown & dual-tone purple/gold wings.",
		requiredLevel: 44,
		requiredCoins: 222e5,
		priceCoins: 75e4
	},
	{
		tier: 12,
		name: "Alpha Emperor",
		badgeTitle: "VIP 12 Emperor",
		colorName: "Supreme Gold, Purple & Lion Heads",
		borderGradient: "from-[#FDE047] via-[#D946EF] to-[#78350F]",
		glowShadow: "shadow-[0_0_45px_rgba(255,215,0,1)]",
		primaryGlow: "rgba(255, 215, 0, 1)",
		secondaryGlow: "rgba(217, 70, 239, 0.85)",
		crownColor: "#FDE047",
		iconBg: "bg-gradient-to-tr from-amber-400 via-purple-600 to-amber-200",
		description: "Supreme imperial gold & purple halo, Supreme Crown, golden roaring Lion heads flanking sides & grand wings!",
		requiredLevel: 48,
		requiredCoins: 67e6,
		priceCoins: 1e6
	}
];
var VipAvatarFrame = ({ avatarUrl, vipTier, size = "md", showCrownBadge = true, className = "", animated = true }) => {
	const safeUid = (0, import_react.useId)().replace(/[^a-zA-Z0-9_-]/g, "");
	const tierConfig = VIP_TIER_CONFIGS.find((c) => c.tier === vipTier) || null;
	const sizeStyles = {
		xs: {
			container: "w-8 h-8",
			avatarSize: "w-[52%] h-[52%]",
			crownBox: "w-3 h-3 -bottom-0.5 -right-0.5",
			crownIcon: "w-1.5 h-1.5"
		},
		sm: {
			container: "w-11 h-11",
			avatarSize: "w-[52%] h-[52%]",
			crownBox: "w-3.5 h-3.5 -bottom-0.5 -right-0.5",
			crownIcon: "w-2 h-2"
		},
		md: {
			container: "w-14 h-14",
			avatarSize: "w-[52%] h-[52%]",
			crownBox: "w-4 h-4 -bottom-0.5 -right-0.5",
			crownIcon: "w-2.5 h-2.5"
		},
		lg: {
			container: "w-20 h-20",
			avatarSize: "w-[52%] h-[52%]",
			crownBox: "w-5 h-5 -bottom-1 -right-1",
			crownIcon: "w-3 h-3"
		},
		xl: {
			container: "w-28 h-28 sm:w-32 sm:h-32",
			avatarSize: "w-[52%] h-[52%]",
			crownBox: "w-6 h-6 -bottom-1.5 -right-1.5",
			crownIcon: "w-3.5 h-3.5"
		}
	}[size];
	const safeAvatarSrc = safeImageSrc(avatarUrl, DEFAULT_AVATAR_URL);
	if (!tierConfig || vipTier === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `relative ${sizeStyles.container} shrink-0 flex items-center justify-center ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "w-[82%] h-[82%] rounded-full overflow-hidden bg-zinc-900 border border-white/10 shadow-sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: safeAvatarSrc,
				alt: "Avatar",
				className: "w-full h-full object-cover",
				onError: (e) => {
					const target = e.currentTarget;
					if (target.dataset.fallbackApplied) {
						target.style.display = "none";
						return;
					}
					target.dataset.fallbackApplied = "1";
					target.src = DEFAULT_AVATAR_URL;
				}
			})
		})
	});
	const breathingStyle = {
		"--vip-glow-1": tierConfig.primaryGlow,
		"--vip-glow-2": tierConfig.secondaryGlow
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `relative ${sizeStyles.container} shrink-0 flex items-center justify-center ${className} ${animated ? "animate-vip-breathe" : ""}`,
		style: breathingStyle,
		title: `VIP ${vipTier} – ${tierConfig.name}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-[15%] rounded-full opacity-60 blur-[6px] pointer-events-none transition-all",
				style: { background: `radial-gradient(circle, ${tierConfig.primaryGlow} 0%, transparent 70%)` }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `absolute ${sizeStyles.avatarSize} rounded-full overflow-hidden bg-zinc-950 z-0 flex items-center justify-center shadow-inner`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: safeAvatarSrc,
					alt: "Avatar",
					className: "w-full h-full object-cover",
					onError: (e) => {
						const target = e.currentTarget;
						if (target.dataset.fallbackApplied) return;
						target.dataset.fallbackApplied = "1";
						target.src = DEFAULT_AVATAR_URL;
					}
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 w-full h-full z-10 pointer-events-none flex items-center justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipFrameSvg, {
					vipTier,
					idPrefix: `avatar-${size}-${safeUid}`
				})
			}),
			showCrownBadge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `absolute ${sizeStyles.crownBox} rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 border border-black flex items-center justify-center text-black shadow-md z-20`,
				title: `VIP ${vipTier} - ${tierConfig.name}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: `${sizeStyles.crownIcon} fill-black stroke-black` })
			})
		]
	});
};
export { VipFrameSvg as i, VipAvatarFrame as n, resolveVipFrameTier as r, VIP_TIER_CONFIGS as t };

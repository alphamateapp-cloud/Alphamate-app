import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { Fn as Copy, Qn as Check, Rt as LogOut, ct as RefreshCw, p as Users, q as ShieldBan, zn as Clock } from "./vendor-icons-m0EgaBgz.js";
import { _ as useApp, c as copyToClipboard } from "./index-h1BkqMdb.js";
import { an as formatAdminDateTime, on as formatRemainingTime } from "./firebase-DU0SVvGa.js";
// src/components/moderation/AccountRestrictionScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var AccountRestrictionScreen = ({ mode, detail }) => {
	const { currentUser, logout, refreshScope, savedAccounts, setShowAccountSwitcherModal } = useApp();
	const [nowMs, setNowMs] = (0, import_react.useState)(() => Date.now());
	const [refreshing, setRefreshing] = (0, import_react.useState)(false);
	const [statusFeedback, setStatusFeedback] = (0, import_react.useState)(null);
	const [avatarBroken, setAvatarBroken] = (0, import_react.useState)(false);
	const [copiedField, setCopiedField] = (0, import_react.useState)(null);
	const expiryRefreshTriggeredRef = (0, import_react.useRef)(false);
	const isSuspended = mode === "suspended";
	const isPermanent = Boolean(!isSuspended || detail.isPermanent || !detail.expiresAtMs);
	const hasTemporaryExpiry = Boolean(isSuspended && !detail.isPermanent && detail.expiresAtMs && detail.expiresAtMs > 0);
	(0, import_react.useEffect)(() => {
		setAvatarBroken(false);
	}, [currentUser.avatar]);
	(0, import_react.useEffect)(() => {
		expiryRefreshTriggeredRef.current = false;
	}, [
		detail.expiresAtMs,
		detail.actionId,
		mode
	]);
	(0, import_react.useEffect)(() => {
		if (!hasTemporaryExpiry) return;
		const timer = window.setInterval(() => {
			const current = Date.now();
			setNowMs(current);
			if (detail.expiresAtMs && current >= detail.expiresAtMs && !expiryRefreshTriggeredRef.current) {
				expiryRefreshTriggeredRef.current = true;
				refreshScope("profile").catch(() => {});
			}
		}, 1e3);
		return () => window.clearInterval(timer);
	}, [
		hasTemporaryExpiry,
		detail.expiresAtMs,
		refreshScope
	]);
	const remainingLabel = hasTemporaryExpiry ? formatRemainingTime(detail.expiresAtMs, nowMs) : null;
	const progressPercent = (() => {
		if (!hasTemporaryExpiry || !detail.startedAtMs || !detail.expiresAtMs) return null;
		const total = detail.expiresAtMs - detail.startedAtMs;
		if (total <= 0) return 100;
		const elapsed = Math.max(0, Math.min(total, nowMs - detail.startedAtMs));
		return Math.round(elapsed / total * 100);
	})();
	const handleRefreshStatus = async () => {
		if (refreshing) return;
		setRefreshing(true);
		setStatusFeedback(null);
		try {
			await refreshScope("profile");
			const checkedAt = (/* @__PURE__ */ new Date()).toLocaleTimeString(void 0, {
				hour: "2-digit",
				minute: "2-digit"
			});
			setStatusFeedback(`Status checked at ${checkedAt} — restriction is still active.`);
		} catch {
			setStatusFeedback("Unable to reach server right now. Please try again in a moment.");
		} finally {
			window.setTimeout(() => setRefreshing(false), 350);
		}
	};
	const handleCopyValue = async (value, field) => {
		await copyToClipboard(value);
		setCopiedField(field);
		window.setTimeout(() => {
			setCopiedField((prev) => prev === field ? null : prev);
		}, 1800);
	};
	const statusText = detail.currentStatus || (isSuspended ? isPermanent ? "Account Suspended (Permanent)" : "Account Suspended (Temporary)" : "Account Blocked");
	const durationText = isSuspended ? detail.isPermanent ? "Permanent" : detail.duration || "Temporary" : detail.duration || "Permanent until Admin unblock";
	const expiryText = hasTemporaryExpiry ? formatAdminDateTime(detail.expiresAtMs) : isSuspended ? "Permanent — Until Admin Restores" : "Until Admin Unblocks Account";
	const adminDisplayName = detail.adminLabel || detail.adminName || "Alpha Mate Admin";
	const showAdminEmail = Boolean(detail.adminEmail) && detail.adminEmail?.toLowerCase() !== adminDisplayName.toLowerCase();
	const initials = (currentUser.displayName || "AM").split(/\s+/).slice(0, 2).map((part) => part.charAt(0).toUpperCase()).join("");
	const accentIconColor = isSuspended ? "text-amber-300" : "text-rose-300";
	const accentSurface = isSuspended ? "bg-amber-500/12 border-amber-400/30" : "bg-rose-500/12 border-rose-400/30";
	const accentText = isSuspended ? "text-amber-300" : "text-rose-300";
	const accentBar = isSuspended ? "text-amber-400" : "text-rose-400";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "alertdialog",
		"aria-modal": "true",
		"aria-labelledby": "account-restriction-title",
		"aria-describedby": "account-restriction-summary",
		className: "relative w-full h-full min-h-[100dvh] bg-[#09070F] text-white overflow-y-auto overscroll-contain flex flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-hidden": "true",
			className: `pointer-events-none fixed inset-x-0 top-0 h-44 opacity-25 blur-3xl ${isSuspended ? "bg-gradient-to-b from-amber-600/50 to-transparent" : "bg-gradient-to-b from-rose-600/55 to-transparent"}`
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative z-10 flex-1 w-full max-w-md mx-auto px-5 pt-7 pb-6 flex flex-col justify-between gap-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "space-y-3.5 text-center pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `w-14 h-14 mx-auto rounded-2xl border flex items-center justify-center ${accentSurface} ${accentIconColor}`,
							children: isSuspended ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
								className: "w-7 h-7",
								"aria-hidden": "true"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldBan, {
								className: "w-7 h-7",
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: `text-xs font-semibold tracking-wide ${accentText}`,
									children: [
										statusText,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mx-1.5 text-zinc-500",
											"aria-hidden": "true",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-300",
											children: detail.actionTaken
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									id: "account-restriction-title",
									className: "text-[21px] font-bold tracking-tight text-white leading-snug text-balance",
									children: isSuspended ? "YOUR ACCOUNT HAS BEEN SUSPENDED" : "YOUR ACCOUNT HAS BEEN BLOCKED"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									id: "account-restriction-summary",
									className: "text-[13px] text-zinc-300 leading-relaxed max-w-sm mx-auto",
									children: isSuspended ? isPermanent ? "This suspension is permanent and remains active until restored by an Alpha Mate Administrator." : "Your account access is temporarily suspended and will restore automatically once the timer expires." : "Your Alpha Mate account has been blocked by moderation. App features remain locked while this block is active."
								})
							]
						})]
					}),
					hasTemporaryExpiry && remainingLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						"aria-label": "Remaining suspension countdown",
						"aria-live": "polite",
						className: "rounded-2xl bg-[#151024] border border-amber-400/25 px-4 py-4 space-y-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-amber-200/90",
									children: "Remaining suspension time"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-zinc-400 tabular-nums",
									children: durationText
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-2xl font-bold font-mono tabular-nums text-white tracking-tight",
								children: remainingLabel
							}),
							progressPercent !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								role: "progressbar",
								"aria-label": "Suspension elapsed progress",
								"aria-valuenow": progressPercent,
								"aria-valuemin": 0,
								"aria-valuemax": 100,
								className: "w-full h-1.5 rounded-full bg-white/10 overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
									viewBox: "0 0 100 6",
									preserveAspectRatio: "none",
									className: `w-full h-full block ${accentBar}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
										x: "0",
										y: "0",
										width: Math.max(4, Math.min(100, progressPercent)),
										height: "6",
										rx: "3",
										fill: "currentColor"
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-zinc-300 tabular-nums",
								children: ["Restores automatically on ", formatAdminDateTime(detail.expiresAtMs)]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						"aria-label": "Admin action details",
						className: "rounded-2xl bg-[#120D1F] border border-white/10 overflow-hidden divide-y divide-white/[0.07]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-4 py-3.5 flex items-center gap-3",
								children: [
									currentUser.avatar && !avatarBroken ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: currentUser.avatar,
										alt: currentUser.displayName,
										referrerPolicy: "no-referrer",
										onError: () => setAvatarBroken(true),
										className: "w-10 h-10 rounded-full object-cover border border-white/15 shrink-0 bg-[#1B1330]"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										"aria-hidden": "true",
										className: "w-10 h-10 rounded-full bg-[#1E1535] border border-white/15 flex items-center justify-center text-xs font-bold text-zinc-200 shrink-0",
										children: initials || "AM"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-semibold text-white truncate",
											children: currentUser.displayName
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-zinc-400 truncate tabular-nums",
											children: [
												"@",
												currentUser.username,
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "mx-1.5",
													"aria-hidden": "true",
													children: "·"
												}),
												"ID ",
												currentUser.uniqueId
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleCopyValue(currentUser.uniqueId, "uid"),
										"aria-label": "Copy account ID",
										className: "min-h-[44px] min-w-[44px] -mr-1.5 rounded-xl flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 transition-colors cursor-pointer shrink-0",
										children: copiedField === "uid" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-4 h-4" })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-4 py-3.5 space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-xs font-semibold text-zinc-400",
									children: isSuspended ? "Suspension Reason" : "Reason for Blocking"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-white leading-relaxed",
									children: detail.reason
								})]
							}),
							detail.adminMessage && detail.adminMessage !== detail.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-4 py-3.5 space-y-1.5 bg-white/[0.02]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-xs font-semibold text-zinc-400",
									children: "Additional Admin Message"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[13px] text-zinc-200 leading-relaxed whitespace-pre-line",
									children: detail.adminMessage
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
								className: "px-4 py-1 divide-y divide-white/[0.06] text-[13px]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-3 flex items-start justify-between gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-zinc-400 shrink-0",
											children: "Action Taken"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: "font-medium text-white text-right",
											children: detail.actionTaken
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-3 flex items-start justify-between gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-zinc-400 shrink-0",
											children: "Action By"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
											className: "text-right min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-semibold text-white truncate",
												children: adminDisplayName
											}), showAdminEmail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-zinc-400 truncate mt-0.5",
												children: detail.adminEmail
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-3 flex items-start justify-between gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-zinc-400 shrink-0",
											children: isSuspended ? "Start Date & Time" : "Action Date & Time"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: "font-medium text-zinc-100 text-right tabular-nums",
											children: formatAdminDateTime(detail.startedAtMs)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-3 flex items-start justify-between gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-zinc-400 shrink-0",
											children: isSuspended ? "Suspension Duration" : "Duration"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: `font-semibold text-right tabular-nums ${accentText}`,
											children: durationText
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-3 flex items-start justify-between gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-zinc-400 shrink-0",
											children: "Expiry Date & Time"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: "font-medium text-zinc-100 text-right tabular-nums",
											children: expiryText
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-3 flex items-start justify-between gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-zinc-400 shrink-0",
											children: "Current Status"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: `font-semibold text-right ${accentText}`,
											children: statusText
										})]
									}),
									detail.actionId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-2.5 flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-zinc-400 shrink-0",
											children: "Reference ID"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
											className: "flex items-center gap-1.5 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono text-xs text-zinc-300 truncate max-w-[160px] tabular-nums",
												children: detail.actionId
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => handleCopyValue(detail.actionId, "ref"),
												"aria-label": "Copy reference ID",
												className: "min-h-[36px] min-w-[36px] rounded-lg flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 transition-colors cursor-pointer shrink-0",
												children: copiedField === "ref" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" })
											})]
										})]
									})
								]
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "space-y-3 pt-1 pb-2",
				children: [
					statusFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "status",
						"aria-live": "polite",
						className: "text-xs text-center text-zinc-300 px-2",
						children: statusFeedback
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleRefreshStatus,
						disabled: refreshing,
						className: "w-full min-h-[48px] px-4 py-3 rounded-xl bg-white text-[#09070F] hover:bg-zinc-100 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-60 whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-4 h-4 shrink-0 ${refreshing ? "animate-spin" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: refreshing ? "Checking Status..." : "Check Updated Status" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [savedAccounts.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowAccountSwitcherModal(true),
							className: "flex-1 min-h-[48px] px-4 py-3 rounded-xl bg-[#181229] hover:bg-[#211938] border border-white/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 text-zinc-100 text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-4 h-4 text-zinc-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Switch Account" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: logout,
							className: "flex-1 min-h-[48px] px-4 py-3 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/30 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 text-rose-100 text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sign Out" })]
						})]
					})
				]
			})]
		})]
	});
};
export { AccountRestrictionScreen };

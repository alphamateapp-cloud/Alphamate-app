import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { $ as Send, $t as History, An as CreditCard, D as Target, Hn as CircleCheck, In as Clock, Jt as KeyRound, K as ShieldCheck, L as SlidersHorizontal, Nn as Coins, Nt as Maximize2, S as TriangleAlert, Wn as CircleAlert, Yn as Check, Z as Settings, bn as EyeOff, ct as Radio, et as Search, g as UserMinus, hn as FileText, ht as Percent, jt as MessageCircle, lr as Award, p as Users, qn as ChevronLeft, r as X, tr as Building2, v as UserCheck, vn as FileCheck, xn as ExternalLink, xr as require_react, yn as Eye, zt as Lock } from "./vendor-icons-BTdpsz-M.js";
import { Kt as DEFAULT_AVATAR_URL, Xt as safeImageSrc, _t as openExternalWhatsApp, gt as buildWhatsAppUrl, n as useApp } from "./AppContext-DWmTd0g8.js";
import { W as PullToRefresh } from "./index-SyHxs2Pc.js";
import { r as require_jsx_runtime } from "./vendor-motion-7MnpM6yq.js";
// src/components/agency/SendCoinsModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var SendCoinsModal = ({ isOpen, onClose, initialQuery = "" }) => {
	const { agencyProfile, sendAgencyCoins, findUserByIdOrUsername, findUserByIdOrUsernameAsync } = useApp();
	const [query, setQuery] = (0, import_react.useState)(initialQuery);
	const [recipient, setRecipient] = (0, import_react.useState)(() => {
		return initialQuery ? findUserByIdOrUsername(initialQuery) : null;
	});
	const [isSearching, setIsSearching] = (0, import_react.useState)(false);
	const [searchError, setSearchError] = (0, import_react.useState)(null);
	const [amount, setAmount] = (0, import_react.useState)("50000");
	const [pin, setPin] = (0, import_react.useState)("");
	const [showPin, setShowPin] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [successMsg, setSuccessMsg] = (0, import_react.useState)(null);
	const [isSubmitting, setIsSubmitting] = (0, import_react.useState)(false);
	const transferKeyRef = import_react.useRef("");
	if (!isOpen || !agencyProfile) return null;
	const handleSearchUser = async (e) => {
		if (e) e.preventDefault();
		setSearchError(null);
		setErrorMsg(null);
		if (!query.trim()) {
			setSearchError("Please enter a User ID, Username, or Email");
			setRecipient(null);
			return;
		}
		setIsSearching(true);
		try {
			const found = await findUserByIdOrUsernameAsync(query);
			if (found) {
				setRecipient(found);
				transferKeyRef.current = "";
			} else {
				setRecipient(null);
				setSearchError("No verified Alpha Mate user found matching this ID, Username, or Email");
			}
		} catch {
			setRecipient(null);
			setSearchError("Could not search user right now. Please try again.");
		} finally {
			setIsSearching(false);
		}
	};
	const handleQuickAmount = (val) => {
		setAmount(val.toString());
		transferKeyRef.current = "";
	};
	const handleTransfer = async () => {
		if (isSubmitting) return;
		setErrorMsg(null);
		setSuccessMsg(null);
		if (!recipient) {
			setErrorMsg("Please search and verify the recipient user first");
			return;
		}
		const numAmount = parseInt(amount.replace(/[^0-9]/g, ""), 10);
		if (!numAmount || numAmount <= 0) {
			setErrorMsg("Please enter a valid coin transfer amount");
			return;
		}
		if (numAmount > agencyProfile.agencyBalance) {
			setErrorMsg(`Insufficient agency balance. You have ${agencyProfile.agencyBalance.toLocaleString()} Coins.`);
			return;
		}
		if (!pin || pin.length !== 4) {
			setErrorMsg("Please enter your 4-digit security PIN");
			return;
		}
		if (!transferKeyRef.current) transferKeyRef.current = `modal_${agencyProfile.agencyId}_${recipient.id}_${numAmount}_${Date.now()}`;
		setIsSubmitting(true);
		try {
			const res = await sendAgencyCoins(recipient.id || recipient.uniqueId || recipient.username, numAmount, pin, transferKeyRef.current);
			if (res.success) {
				transferKeyRef.current = "";
				setSuccessMsg(res.message);
				setPin("");
				setTimeout(() => {
					onClose();
				}, 1800);
			} else {
				transferKeyRef.current = "";
				setErrorMsg(res.message);
			}
		} catch (err) {
			transferKeyRef.current = "";
			setErrorMsg(err?.message || "Transfer failed. Please check balances and try again.");
		} finally {
			setIsSubmitting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in select-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-md rounded-3xl bg-gradient-to-b from-[#1C0D34] via-[#120822] to-[#0A0414] border border-amber-400/50 shadow-2xl overflow-hidden text-white flex flex-col max-h-[92vh]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 w-full bg-gradient-to-r from-amber-400 via-[#EC4899] to-amber-400" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 pt-4 pb-3 flex items-center justify-between border-b border-white/10 bg-[#160A2C]/90",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-black shadow-md",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-5 h-5 text-black fill-current" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm sm:text-base font-black text-white",
								children: "Send Coins (Official Agency)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-1.5 py-0.2 rounded bg-amber-400/20 text-amber-300 text-[8.5px] font-black border border-amber-400/40",
								children: "INSTANT"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[10px] text-zinc-400",
							children: ["Stock Balance: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-amber-300 font-mono font-bold",
								children: [agencyProfile.agencyBalance.toLocaleString(), " Coins"]
							})]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center cursor-pointer transition-colors",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-4 overflow-y-auto space-y-4 scrollbar-none flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 block mb-1.5",
								children: "1. Recipient User ID or Username"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: query,
										onChange: (e) => {
											setQuery(e.target.value);
											setSearchError(null);
										},
										onKeyDown: (e) => e.key === "Enter" && handleSearchUser(),
										placeholder: "e.g. AM_664129 or sophia",
										className: "w-full h-11 pl-3.5 pr-10 rounded-2xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-xs text-white placeholder-zinc-500 font-medium"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: isSearching,
										onClick: () => void handleSearchUser(),
										className: "absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-xl bg-amber-400 hover:bg-amber-300 text-black flex items-center justify-center transition-colors cursor-pointer shadow disabled:opacity-60",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: `w-3.5 h-3.5 ${isSearching ? "animate-spin" : ""}` })
									})]
								})
							}),
							searchError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-rose-400 flex items-center gap-1 mt-1 font-medium",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: searchError })]
							})
						] }),
						recipient && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-transparent border border-emerald-500/40 animate-fade-in flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: safeImageSrc(recipient.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
										alt: recipient.displayName,
										className: "w-11 h-11 rounded-2xl object-cover border border-emerald-400/80 shadow"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border border-black flex items-center justify-center text-[8px] text-white font-bold",
										children: "✓"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs sm:text-sm font-black text-white",
										children: recipient.displayName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-1.5 py-0.2 rounded bg-purple-500/30 text-purple-200 text-[8.5px] font-bold border border-purple-400/30",
										children: ["Lv.", recipient.level]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-[10px] text-zinc-300 mt-0.5 font-mono",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-emerald-400 font-bold",
											children: ["ID: ", recipient.uniqueId]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-zinc-400",
											children: ["@", recipient.username]
										})
									]
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1 text-emerald-400 text-[10px] font-bold px-2 py-1 rounded-lg bg-emerald-500/20",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Verified" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mb-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-black uppercase tracking-wider text-zinc-300",
									children: "2. Coin Amount"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] text-zinc-400",
									children: ["Available: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-amber-300 font-mono font-bold",
										children: agencyProfile.agencyBalance.toLocaleString()
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-400 flex items-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-4 h-4 fill-amber-400" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									value: amount,
									onChange: (e) => setAmount(e.target.value),
									placeholder: "0",
									className: "w-full h-12 pl-10 pr-4 rounded-2xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-base font-mono font-black text-white placeholder-zinc-500"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-4 gap-1.5 mt-2",
								children: [
									1e4,
									5e4,
									1e5,
									5e5
								].map((val) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleQuickAmount(val),
									className: "py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[10px] font-mono font-bold text-zinc-300 hover:text-white transition-colors cursor-pointer",
									children: [
										"+",
										val / 1e3,
										"k"
									]
								}, val))
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mb-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "3. Enter 4-Digit Security PIN" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[9.5px] text-amber-300",
									children: agencyProfile.isPinSet ? "Private Security PIN" : "Set PIN first"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: showPin ? "text" : "password",
									maxLength: 4,
									value: pin,
									onChange: (e) => setPin(e.target.value.replace(/[^0-9]/g, "")),
									placeholder: "••••",
									className: "w-full h-12 px-4 rounded-2xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-center text-xl font-mono tracking-[0.5em] font-black text-amber-300 placeholder-zinc-600"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowPin(!showPin),
									className: "absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white p-1",
									children: showPin ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[9.5px] text-zinc-400 mt-1",
								children: "Required for all agency coin transfers to protect your stock balance."
							})
						] }),
						errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-rose-500/20 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2 animate-fade-in",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMsg })]
						}),
						successMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2 animate-fade-in",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: successMsg })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 border-t border-white/10 bg-[#0F071B]/95 flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "flex-1 h-12 rounded-2xl bg-white/5 hover:bg-white/10 text-zinc-300 font-bold text-xs uppercase transition-colors cursor-pointer",
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: isSubmitting || !recipient || !amount || pin.length !== 4,
						onClick: handleTransfer,
						className: `flex-[2] h-12 rounded-2xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all ${isSubmitting || !recipient || !amount || pin.length !== 4 ? "bg-zinc-800 text-zinc-500 cursor-not-allowed opacity-60" : "bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-black shadow-amber-500/30 hover:brightness-110 active:scale-95 cursor-pointer"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-4 h-4 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isSubmitting ? "Verifying & Sending..." : "Authorize & Send Coins" })]
					})]
				})
			]
		})
	});
};
// src/components/agency/AgencyOrderDetailsModal.tsx
var AgencyOrderDetailsModal = ({ isOpen, onClose, order }) => {
	const { agencyProfile, deliverAgencyOrder, rejectAgencyOrder } = useApp();
	const [pin, setPin] = (0, import_react.useState)("");
	const [showPin, setShowPin] = (0, import_react.useState)(false);
	const [showSlipZoom, setShowSlipZoom] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [successMsg, setSuccessMsg] = (0, import_react.useState)(null);
	const [isDelivering, setIsDelivering] = (0, import_react.useState)(false);
	if (!isOpen || !order) return null;
	const totalCoins = order.coins + (order.bonusCoins || 0);
	const handleDeliver = async () => {
		if (isDelivering) return;
		setErrorMsg(null);
		setSuccessMsg(null);
		if (pin.length !== 4) {
			setErrorMsg("Please enter your 4-digit security PIN to authorize coin delivery.");
			return;
		}
		if (!agencyProfile) {
			setErrorMsg("No active Admin-approved Coin Seller Agency found.");
			return;
		}
		if (totalCoins > agencyProfile.agencyBalance) {
			setErrorMsg(`Insufficient agency stock. Required: ${totalCoins.toLocaleString()} Coins. Available: ${agencyProfile.agencyBalance.toLocaleString()} Coins.`);
			return;
		}
		setIsDelivering(true);
		try {
			const res = await deliverAgencyOrder(order.id, pin);
			if (res.success) {
				setSuccessMsg(res.message);
				setPin("");
				setTimeout(() => {
					onClose();
				}, 1800);
			} else setErrorMsg(res.message);
		} catch (err) {
			setErrorMsg(err?.message || "Order delivery failed. Please verify balances and try again.");
		} finally {
			setIsDelivering(false);
		}
	};
	const handleReject = () => {
		if (window.confirm(`Reject order #${order.orderNo}? The payment receipt will be marked as invalid.`)) {
			rejectAgencyOrder(order.id, "Payment receipt verification rejected by merchant");
			onClose();
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in select-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-md rounded-3xl bg-gradient-to-b from-[#1C0D34] via-[#120822] to-[#0A0414] border border-amber-400/50 shadow-2xl overflow-hidden text-white flex flex-col max-h-[92vh]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 w-full bg-gradient-to-r from-amber-400 via-[#EC4899] to-amber-400" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 pt-4 pb-3 flex items-center justify-between border-b border-white/10 bg-[#160A2C]/90",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-2xl bg-gradient-to-br from-[#7928CA] to-[#EC4899] flex items-center justify-center text-white shadow-md",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-sm sm:text-base font-black text-white",
								children: ["Order #", order.orderNo]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `px-1.5 py-0.2 rounded text-[8.5px] font-black uppercase ${order.status === "delivered" ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" : order.status === "rejected" ? "bg-rose-500/20 text-rose-300 border border-rose-500/40" : "bg-amber-400/20 text-amber-300 border border-amber-400/40"}`,
								children: order.status
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[10.5px] text-zinc-400",
							children: [
								"Placed ",
								order.createdAt,
								" • Via ",
								order.paymentMethod
							]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center cursor-pointer transition-colors",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-4 overflow-y-auto space-y-4 scrollbar-none flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: safeImageSrc(order.buyerAvatar, DEFAULT_AVATAR_URL),
									alt: order.buyerName,
									className: "w-11 h-11 rounded-2xl object-cover border border-amber-400/60 shadow"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-zinc-400 uppercase font-bold tracking-wider block",
										children: "Buyer Details"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center gap-1.5",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-black text-white",
											children: order.buyerName
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[10.5px] text-amber-300 font-mono font-bold",
										children: ["User ID: ", order.buyerUniqueId]
									})
								] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-zinc-400 uppercase font-bold block",
									children: "Paid Amount"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-black text-emerald-400",
									children: order.price
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl bg-gradient-to-r from-amber-500/15 via-purple-500/10 to-transparent border border-amber-400/30 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-zinc-400 uppercase font-bold block",
								children: "Requested Coins"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 text-amber-300 font-mono font-black text-base mt-0.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-4 h-4 fill-amber-400" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: order.coins.toLocaleString() }),
									order.bonusCoins > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-bold",
										children: [
											"+",
											order.bonusCoins.toLocaleString(),
											" Bonus"
										]
									})
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-zinc-400 uppercase font-bold block",
									children: "Total to Deliver"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm font-mono font-black text-white",
									children: [totalCoins.toLocaleString(), " Coins"]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mb-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Payment Receipt / Slip" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setShowSlipZoom(true),
									className: "text-[10.5px] text-amber-300 hover:text-amber-200 font-bold flex items-center gap-1 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Enlarge Slip" })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: () => setShowSlipZoom(true),
								className: "relative rounded-2xl overflow-hidden border border-white/20 bg-black/40 group cursor-pointer aspect-[16/9] flex items-center justify-center shadow-inner",
								children: [
									safeImageSrc(order.receiptUrl) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: safeImageSrc(order.receiptUrl),
										alt: `Receipt for ${order.orderNo}`,
										className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 group-hover:opacity-90 transition-opacity flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/20 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Click to Inspect Full Slip" })]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute bottom-2 left-2 px-2 py-0.5 rounded-lg bg-black/70 backdrop-blur-md text-[9.5px] font-mono text-zinc-200 border border-white/10",
										children: ["Gateway: ", order.paymentMethod]
									})
								]
							}),
							order.note && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 p-2.5 rounded-xl bg-white/5 border border-white/10 text-[11px] text-zinc-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-zinc-400 font-bold",
									children: "Buyer Note: "
								}), order.note]
							})
						] }),
						order.status === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-2 border-t border-white/10",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between mb-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Enter 4-Digit Security PIN" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9.5px] text-amber-300",
										children: agencyProfile?.isPinSet ? "Private Security PIN" : "Set PIN in Security Settings"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: showPin ? "text" : "password",
										maxLength: 4,
										value: pin,
										onChange: (e) => setPin(e.target.value.replace(/[^0-9]/g, "")),
										placeholder: "••••",
										className: "w-full h-11 px-4 rounded-2xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-center text-lg font-mono tracking-[0.5em] font-black text-amber-300 placeholder-zinc-600"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowPin(!showPin),
										className: "absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white p-1",
										children: showPin ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[9.5px] text-zinc-400 mt-1",
									children: [
										"Once confirmed, ",
										totalCoins.toLocaleString(),
										" Coins will be deducted from your agency balance and delivered to ",
										order.buyerName,
										" with a receipt notification."
									]
								})
							]
						}),
						order.status === "delivered" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5 text-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold block",
								children: "Coins Delivered Successfully"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[10px] text-zinc-300",
								children: [
									"Delivered ",
									order.deliveredAt || "Earlier",
									". Notification sent to buyer's inbox."
								]
							})] })]
						}),
						errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-rose-500/20 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMsg })]
						}),
						successMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: successMsg })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-4 border-t border-white/10 bg-[#0F071B]/95 flex items-center gap-2",
					children: order.status === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleReject,
						className: "px-3.5 h-12 rounded-2xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/30 text-rose-300 font-bold text-xs uppercase transition-colors cursor-pointer",
						children: "Reject"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: isDelivering || pin.length !== 4,
						onClick: handleDeliver,
						className: `flex-1 h-12 rounded-2xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all ${isDelivering || pin.length !== 4 ? "bg-zinc-800 text-zinc-500 cursor-not-allowed opacity-60" : "bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-white shadow-emerald-500/30 hover:brightness-110 active:scale-95 cursor-pointer"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-4 h-4 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isDelivering ? "Delivering..." : `Confirm & Deliver ${totalCoins.toLocaleString()} Coins` })]
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "w-full h-12 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs uppercase transition-colors cursor-pointer",
						children: "Close Order"
					})
				})
			]
		})
	}), showSlipZoom && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		onClick: () => setShowSlipZoom(false),
		className: "fixed inset-0 z-[60] bg-black/90 backdrop-blur-lg flex items-center justify-center p-4 animate-fade-in cursor-zoom-out",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: (e) => e.stopPropagation(),
			className: "relative max-w-lg w-full rounded-3xl overflow-hidden bg-[#160A2C] border border-amber-400/40 shadow-2xl p-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between pb-3 px-2 border-b border-white/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-black text-amber-300",
						children: ["Payment Slip Verification • ", order.orderNo]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setShowSlipZoom(false),
						className: "w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 rounded-2xl overflow-hidden border border-white/10 max-h-[70vh] flex items-center justify-center bg-black",
					children: safeImageSrc(order.receiptUrl) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: safeImageSrc(order.receiptUrl),
						alt: "Payment Slip Zoom",
						className: "max-h-[70vh] w-auto object-contain"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 px-2 flex items-center justify-between text-[11px] text-zinc-300",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Paid via ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
						className: "text-white",
						children: order.paymentMethod
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-emerald-400 font-bold",
						children: order.price
					})]
				})
			]
		})
	})] });
};
// src/components/agency/AgencyPinSetupModal.tsx
var AgencyPinSetupModal = ({ isOpen, onClose }) => {
	const { agencyProfile, setAgencySecurityPin } = useApp();
	const [currentPin, setCurrentPin] = (0, import_react.useState)("");
	const [newPin, setNewPin] = (0, import_react.useState)("");
	const [confirmPin, setConfirmPin] = (0, import_react.useState)("");
	const [showPin, setShowPin] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [successMsg, setSuccessMsg] = (0, import_react.useState)(null);
	if (!isOpen || !agencyProfile) return null;
	const hasExistingPin = Boolean(agencyProfile.isPinSet && agencyProfile.pin);
	const handleSubmit = (e) => {
		e.preventDefault();
		setErrorMsg(null);
		setSuccessMsg(null);
		if (hasExistingPin && currentPin.length !== 4) {
			setErrorMsg("Please enter your current 4-digit PIN");
			return;
		}
		if (newPin.length !== 4 || !/^\d{4}$/.test(newPin)) {
			setErrorMsg("New PIN must be exactly 4 numeric digits (0-9)");
			return;
		}
		if (newPin !== confirmPin) {
			setErrorMsg("New PIN and Confirm PIN do not match");
			return;
		}
		const res = setAgencySecurityPin(currentPin, newPin);
		if (res.success) {
			setSuccessMsg(res.message);
			setTimeout(() => {
				onClose();
			}, 1500);
		} else setErrorMsg(res.message);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in select-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-sm rounded-3xl bg-gradient-to-b from-[#1C0D34] via-[#120822] to-[#0A0414] border border-amber-400/50 shadow-2xl overflow-hidden text-white flex flex-col",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 w-full bg-gradient-to-r from-amber-400 via-[#EC4899] to-amber-400" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 pt-4 pb-3 flex items-center justify-between border-b border-white/10 bg-[#160A2C]/90",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-black shadow",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-5 h-5 text-black" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm sm:text-base font-black text-white",
							children: "Security PIN Settings"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] text-zinc-400",
							children: "4-Digit Transfer Authorization PIN"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center cursor-pointer transition-colors",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmit,
					className: "px-5 py-4 space-y-3.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-3 rounded-2xl bg-amber-400/10 border border-amber-400/30 text-[11px] text-amber-200 leading-snug",
							children: "Your 4-digit security PIN is required whenever transferring coins or fulfilling orders to keep your stock safe."
						}),
						hasExistingPin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-black uppercase tracking-wider text-zinc-300",
								children: "Current PIN"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[9.5px] text-zinc-400",
								children: "Required to change PIN"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: showPin ? "text" : "password",
							maxLength: 4,
							value: currentPin,
							onChange: (e) => setCurrentPin(e.target.value.replace(/[^0-9]/g, "")),
							placeholder: "••••",
							className: "w-full h-11 px-4 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-center text-base font-mono tracking-[0.5em] font-black text-white"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 block mb-1",
							children: "New 4-Digit PIN"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: showPin ? "text" : "password",
							maxLength: 4,
							value: newPin,
							onChange: (e) => setNewPin(e.target.value.replace(/[^0-9]/g, "")),
							placeholder: "••••",
							className: "w-full h-11 px-4 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-center text-base font-mono tracking-[0.5em] font-black text-amber-300"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 block mb-1",
							children: "Confirm New PIN"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: showPin ? "text" : "password",
							maxLength: 4,
							value: confirmPin,
							onChange: (e) => setConfirmPin(e.target.value.replace(/[^0-9]/g, "")),
							placeholder: "••••",
							className: "w-full h-11 px-4 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-center text-base font-mono tracking-[0.5em] font-black text-amber-300"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center justify-between pt-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowPin(!showPin),
								className: "text-[10.5px] text-zinc-400 hover:text-white flex items-center gap-1 cursor-pointer",
								children: [showPin ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: showPin ? "Hide Digits" : "Show Digits" })]
							})
						}),
						errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-2.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMsg })]
						}),
						successMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: successMsg })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-2 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onClose,
								className: "flex-1 h-11 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 font-bold text-xs uppercase cursor-pointer",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "flex-1 h-11 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 text-black font-black text-xs uppercase tracking-wider hover:brightness-110 active:scale-95 cursor-pointer shadow-lg shadow-amber-500/25",
								children: "Save PIN"
							})]
						})
					]
				})
			]
		})
	});
};
// src/components/modals/ApplyAgencyModal.tsx
var ApplyAgencyModal = ({ isOpen, onClose, defaultType = "host_agency" }) => {
	const { currentUser, submitAgencyApplication } = useApp();
	const [agencyType, setAgencyType] = (0, import_react.useState)(defaultType);
	(0, import_react.useEffect)(() => {
		if (isOpen) {
			setAgencyType(defaultType);
			setErrorMsg(null);
		}
	}, [isOpen, defaultType]);
	const [agencyName, setAgencyName] = (0, import_react.useState)("");
	const [agencyTag, setAgencyTag] = (0, import_react.useState)("");
	const [whatsapp, setWhatsapp] = (0, import_react.useState)("");
	const [phoneNumber, setPhoneNumber] = (0, import_react.useState)("");
	const [idCardNumber, setIdCardNumber] = (0, import_react.useState)("");
	const [experience, setExperience] = (0, import_react.useState)("");
	const [agreedTerms, setAgreedTerms] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [isSuccess, setIsSuccess] = (0, import_react.useState)(false);
	if (!isOpen) return null;
	const handleSubmit = (e) => {
		e.preventDefault();
		setErrorMsg(null);
		if (!agencyName.trim()) {
			setErrorMsg("Please enter your proposed Agency Name");
			return;
		}
		if (agencyType === "host_agency" && !agencyTag.trim()) {
			setErrorMsg("Please choose a 2-6 character Agency Tag");
			return;
		}
		if (!whatsapp.trim() || !phoneNumber.trim()) {
			setErrorMsg("Please enter both your WhatsApp and Phone Number");
			return;
		}
		if (!agreedTerms) {
			setErrorMsg("Please agree to the Official Agency Terms & Regulations");
			return;
		}
		const cleanTag = agencyTag.trim().toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
		const res = submitAgencyApplication({
			type: agencyType,
			applicantUserId: currentUser.id,
			applicantName: currentUser.displayName,
			applicantUniqueId: currentUser.uniqueId,
			agencyName: agencyName.trim(),
			agencyTag: cleanTag || void 0,
			whatsapp: whatsapp.trim(),
			phoneNumber: phoneNumber.trim(),
			idCardNumber: idCardNumber.trim() || void 0,
			experience: experience.trim() || "Experienced live entertainment operator"
		});
		if (res.success) {
			setIsSuccess(true);
			setTimeout(() => {
				setIsSuccess(false);
				onClose();
			}, 2500);
		} else setErrorMsg(res.message);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in select-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-md rounded-3xl bg-gradient-to-b from-[#1C0D34] via-[#120822] to-[#0A0414] border border-amber-400/50 shadow-2xl overflow-hidden text-white flex flex-col max-h-[92vh]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 w-full bg-gradient-to-r from-amber-400 via-[#EC4899] to-amber-400" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 pt-4 pb-3 flex items-center justify-between border-b border-white/10 bg-[#160A2C]/90",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-[#EC4899] flex items-center justify-center text-black shadow-md",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm sm:text-base font-black text-white",
								children: "Apply for Official Agency"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-1.5 py-0.2 rounded bg-amber-400/20 text-amber-300 text-[8.5px] font-black border border-amber-400/40",
								children: "LICENSE"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] text-zinc-400",
							children: "Merchant and Talent Agency Program"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center cursor-pointer transition-colors",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				isSuccess ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-8 text-center space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-16 h-16 rounded-3xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-10 h-10" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-lg font-black text-white",
							children: "Agency Application Submitted!"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-300 max-w-xs mx-auto",
							children: "Your application has been received by Alpha Mate Official Admin. Our team will verify your credentials and activate your agency panel."
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmit,
					className: "px-5 py-4 overflow-y-auto space-y-3.5 scrollbar-none flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 block mb-1.5",
							children: "1. Select Agency License Type"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setAgencyType("coin_seller"),
								className: `p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${agencyType === "coin_seller" ? "bg-amber-400/20 border-amber-400 shadow-md" : "bg-white/5 border-white/10 hover:bg-white/10"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 text-amber-300 font-bold text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-4 h-4 fill-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Coin Seller Agency" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-zinc-400 mt-1",
									children: "Direct coin stock & user order sales"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setAgencyType("host_agency"),
								className: `p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${agencyType === "host_agency" ? "bg-[#7928CA]/30 border-purple-400 shadow-md" : "bg-white/5 border-white/10 hover:bg-white/10"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 text-purple-300 font-bold text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Host Agency" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-zinc-400 mt-1",
									children: "Recruit hosts, set targets & commissions"
								})]
							})]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 block mb-1",
								children: "Proposed Agency Name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: agencyName,
								onChange: (e) => setAgencyName(e.target.value),
								placeholder: "e.g. Sultan Royal Exchange / Nova Talent",
								className: "w-full h-10 px-3 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-xs text-white"
							})] }), agencyType === "host_agency" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-black uppercase tracking-wider text-zinc-300",
									children: "Host Agency Tag (2-6 Letters)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[9.5px] text-amber-400",
									children: "Shown next to host names"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								maxLength: 6,
								value: agencyTag,
								onChange: (e) => setAgencyTag(e.target.value.toUpperCase()),
								placeholder: "e.g. ROYAL, NOVA, STAR",
								className: "w-full h-10 px-3 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-xs font-mono font-black text-amber-300 uppercase tracking-widest"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 block",
									children: "Contact & KYC Details"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-[10px] text-zinc-400 block mb-1",
										children: "WhatsApp Number"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: whatsapp,
										onChange: (e) => setWhatsapp(e.target.value),
										placeholder: "+92 300 1234567",
										className: "w-full h-10 px-3 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-xs text-white"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-[10px] text-zinc-400 block mb-1",
										children: "Contact Phone"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: phoneNumber,
										onChange: (e) => setPhoneNumber(e.target.value),
										placeholder: "+92 300 7654321",
										className: "w-full h-10 px-3 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-xs text-white"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between mb-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-[10px] text-zinc-400",
										children: "National ID Card / CNIC Number"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9px] text-zinc-500 font-bold",
										children: "Optional"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: idCardNumber,
									onChange: (e) => setIdCardNumber(e.target.value),
									placeholder: "35201-XXXXXXX-X (Optional for faster verification)",
									className: "w-full h-10 px-3 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-xs text-white"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[10px] text-zinc-400 block mb-1",
									children: "Agency Plan / Management Experience"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									value: experience,
									onChange: (e) => setExperience(e.target.value),
									placeholder: "Describe your talent network, expected monthly volume, or streaming background...",
									className: "w-full h-14 p-2 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-xs text-white resize-none"
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								id: "termsCheck",
								checked: agreedTerms,
								onChange: (e) => setAgreedTerms(e.target.checked),
								className: "mt-0.5 accent-amber-400"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "termsCheck",
								className: "text-[10.5px] text-zinc-300 leading-tight cursor-pointer",
								children: "I agree to the Alpha Mate Agency Code of Conduct, fair target distribution, and official anti-fraud merchant policies."
							})]
						}),
						errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-2.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMsg })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							className: "w-full h-12 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-black font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 hover:brightness-110 active:scale-95 cursor-pointer mt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Submit Official Agency Application" })]
						})
					]
				})
			]
		})
	});
};
// src/screens/AgencyManagementScreen.tsx
var AgencyManagementScreen = () => {
	const { navigateBack, currentUser, agencyProfile, agencyOrders, agencyTransactions, updateAgencyProfile, findUserByIdOrUsernameAsync, sendAgencyCoins, hostAgencyProfile, hostAgencyMembership, allHostAgencies, agencyHosts, hostJoinRequests, agencyApplications, firebaseUser, setHostWeeklyTarget, updateHostCommission, updateHostContract, toggleHostLiveStatus, approveHostJoinRequest, rejectHostJoinRequest, removeHostFromAgency, updateHostAgencyProfile, contactAgencyInApp, refreshScope } = useApp();
	const scrollContainerRef = (0, import_react.useRef)(null);
	const [activeBranch, setActiveBranch] = (0, import_react.useState)(() => !agencyProfile && (hostAgencyProfile || hostAgencyMembership.isActiveMember) ? "host_agency" : "coin_seller");
	const [activeCoinSubTab, setActiveCoinSubTab] = (0, import_react.useState)("orders");
	const [activeHostSubTab, setActiveHostSubTab] = (0, import_react.useState)("roster");
	const [orderFilter, setOrderFilter] = (0, import_react.useState)("pending");
	const [hostFilter, setHostFilter] = (0, import_react.useState)("all");
	const [hostSearchQuery, setHostSearchQuery] = (0, import_react.useState)("");
	const [isSendCoinsModalOpen, setIsSendCoinsModalOpen] = (0, import_react.useState)(false);
	const [isPinModalOpen, setIsPinModalOpen] = (0, import_react.useState)(false);
	const [isApplyAgencyModalOpen, setIsApplyAgencyModalOpen] = (0, import_react.useState)(false);
	const [selectedOrder, setSelectedOrder] = (0, import_react.useState)(null);
	const [approvingCandidate, setApprovingCandidate] = (0, import_react.useState)(null);
	const [candidateDiamonds, setCandidateDiamonds] = (0, import_react.useState)(5e5);
	const [candidateCommission, setCandidateCommission] = (0, import_react.useState)(15);
	const [candidateHours, setCandidateHours] = (0, import_react.useState)(20);
	const [editingContractHost, setEditingContractHost] = (0, import_react.useState)(null);
	const [editContractDiamonds, setEditContractDiamonds] = (0, import_react.useState)(5e5);
	const [editContractCommission, setEditContractCommission] = (0, import_react.useState)(15);
	const [editContractHours, setEditContractHours] = (0, import_react.useState)(20);
	const [releasingHost, setReleasingHost] = (0, import_react.useState)(null);
	const [releaseReason, setReleaseReason] = (0, import_react.useState)("");
	const [actionFeedbackToast, setActionFeedbackToast] = (0, import_react.useState)(null);
	const [directQuery, setDirectQuery] = (0, import_react.useState)("");
	const [directUser, setDirectUser] = (0, import_react.useState)(null);
	const [directAmount, setDirectAmount] = (0, import_react.useState)("50000");
	const [directPin, setDirectPin] = (0, import_react.useState)("");
	const [directError, setDirectError] = (0, import_react.useState)(null);
	const [directSuccess, setDirectSuccess] = (0, import_react.useState)(null);
	const [editWhatsApp, setEditWhatsApp] = (0, import_react.useState)(agencyProfile?.whatsappDisplay || agencyProfile?.whatsappNumber || "");
	const [editSlogan, setEditSlogan] = (0, import_react.useState)(agencyProfile?.slogan || "");
	const [settingsSavedToast, setSettingsSavedToast] = (0, import_react.useState)(false);
	const [editHostWhatsApp, setEditHostWhatsApp] = (0, import_react.useState)(hostAgencyProfile?.whatsappDisplay || hostAgencyProfile?.whatsappNumber || "");
	const [editHostSlogan, setEditHostSlogan] = (0, import_react.useState)(hostAgencyProfile?.slogan || "");
	const [editDefaultCommission, setEditDefaultCommission] = (0, import_react.useState)(hostAgencyProfile?.defaultCommissionRate || 15);
	const [editMinHours, setEditMinHours] = (0, import_react.useState)(hostAgencyProfile?.minWeeklyHours || 15);
	const [hostSettingsSavedToast, setHostSettingsSavedToast] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (agencyProfile) {
			setEditWhatsApp(agencyProfile.whatsappDisplay || agencyProfile.whatsappNumber || "");
			setEditSlogan(agencyProfile.slogan || "");
		}
	}, [
		agencyProfile?.agencyId,
		agencyProfile?.whatsappDisplay,
		agencyProfile?.whatsappNumber,
		agencyProfile?.slogan
	]);
	(0, import_react.useEffect)(() => {
		if (hostAgencyProfile) {
			setEditHostWhatsApp(hostAgencyProfile.whatsappDisplay || hostAgencyProfile.whatsappNumber || "");
			setEditHostSlogan(hostAgencyProfile.slogan || "");
			setEditDefaultCommission(hostAgencyProfile.defaultCommissionRate || 15);
			setEditMinHours(hostAgencyProfile.minWeeklyHours || 15);
		}
	}, [
		hostAgencyProfile?.agencyId,
		hostAgencyProfile?.whatsappDisplay,
		hostAgencyProfile?.whatsappNumber,
		hostAgencyProfile?.slogan,
		hostAgencyProfile?.defaultCommissionRate,
		hostAgencyProfile?.minWeeklyHours
	]);
	const myCoinSellerApps = agencyApplications.filter((app) => app.type === "coin_seller" && (!firebaseUser?.uid || app.applicantUserId === firebaseUser.uid || !app.applicantUserId));
	const myHostAgencyApps = agencyApplications.filter((app) => app.type === "host_agency" && (!firebaseUser?.uid || app.applicantUserId === firebaseUser.uid || !app.applicantUserId));
	const filteredOrders = agencyOrders.filter((o) => {
		if (orderFilter === "pending") return o.status === "pending";
		if (orderFilter === "delivered") return o.status === "delivered";
		return true;
	});
	const pendingOrdersCount = agencyOrders.filter((o) => o.status === "pending").length;
	const deliveredOrdersCount = agencyOrders.filter((o) => o.status === "delivered").length;
	const pendingHostRequestsCount = hostJoinRequests.filter((r) => r.status === "pending").length;
	const activeLiveHostsCount = agencyHosts.filter((h) => h.isLive).length;
	const targetsMetCount = agencyHosts.filter((h) => h.targetStatus === "achieved").length;
	const pendingTargetCount = agencyHosts.filter((h) => h.targetStatus !== "achieved").length;
	const resignationCount = agencyHosts.filter((h) => h.resignationRequested).length;
	const displayedHosts = agencyHosts.filter((host) => {
		if (hostSearchQuery.trim()) {
			const q = hostSearchQuery.toLowerCase();
			if (!(host.displayName.toLowerCase().includes(q) || host.uniqueId.toLowerCase().includes(q) || host.username.toLowerCase().includes(q))) return false;
		}
		if (hostFilter === "live") return host.isLive;
		if (hostFilter === "achieved") return host.targetStatus === "achieved";
		if (hostFilter === "pending") return host.targetStatus !== "achieved";
		if (hostFilter === "resigned") return !!host.resignationRequested;
		return true;
	});
	const triggerToast = (msg) => {
		setActionFeedbackToast(msg);
		setTimeout(() => setActionFeedbackToast(null), 3500);
	};
	const handleOpenApprovalModal = (req) => {
		setApprovingCandidate(req);
		setCandidateDiamonds(5e5);
		setCandidateCommission(hostAgencyProfile?.defaultCommissionRate || 15);
		setCandidateHours(req.expectedHours || hostAgencyProfile?.minWeeklyHours || 20);
	};
	const handleConfirmApproval = () => {
		if (!approvingCandidate || !hostAgencyProfile) return;
		const res = approveHostJoinRequest(approvingCandidate.id, candidateDiamonds, candidateCommission, candidateHours);
		if (res.success) {
			triggerToast(`Bound official tag [${hostAgencyProfile.agencyTag}] to ${approvingCandidate.displayName}!`);
			setApprovingCandidate(null);
		} else triggerToast(res.message);
	};
	const handleOpenEditContract = (host) => {
		setEditingContractHost(host);
		setEditContractDiamonds(host.weeklyTargetDiamonds);
		setEditContractCommission(host.commissionRate);
		setEditContractHours(host.weeklyTargetHours);
	};
	const handleSaveContract = () => {
		if (!editingContractHost) return;
		updateHostContract(editingContractHost.id, editContractDiamonds, editContractHours, editContractCommission);
		triggerToast(`Contract updated for ${editingContractHost.displayName}!`);
		setEditingContractHost(null);
	};
	const handleOpenReleaseModal = (host, defaultReason) => {
		setReleasingHost(host);
		setReleaseReason(defaultReason || (host.resignationRequested ? host.resignationReason || "Resignation requested by host" : "Contract completed / Host released"));
	};
	const handleConfirmRelease = () => {
		if (!releasingHost) return;
		const hostName = releasingHost.displayName;
		const res = removeHostFromAgency(releasingHost.id, releaseReason);
		if (res.success) {
			triggerToast(`${hostName} has been freed. Agency tag removed!`);
			setReleasingHost(null);
			setReleaseReason("");
		} else triggerToast(res.message);
	};
	const [isSearchingDirectUser, setIsSearchingDirectUser] = (0, import_react.useState)(false);
	const [isSendingDirectCoins, setIsSendingDirectCoins] = (0, import_react.useState)(false);
	const handleSearchDirectUser = async () => {
		setDirectError(null);
		setDirectSuccess(null);
		if (!directQuery.trim()) {
			setDirectError("Please enter a User ID, Username, or Email");
			setDirectUser(null);
			return;
		}
		setIsSearchingDirectUser(true);
		try {
			const found = await findUserByIdOrUsernameAsync(directQuery);
			if (found) setDirectUser(found);
			else {
				setDirectUser(null);
				setDirectError("No verified Alpha Mate user found with this User ID, Username, or Email");
			}
		} catch {
			setDirectUser(null);
			setDirectError("Unable to search user right now. Please try again.");
		} finally {
			setIsSearchingDirectUser(false);
		}
	};
	const handleExecuteDirectSend = async () => {
		if (isSendingDirectCoins) return;
		setDirectError(null);
		setDirectSuccess(null);
		if (!directUser) {
			setDirectError("Please search and verify the recipient first");
			return;
		}
		const amt = parseInt(directAmount.replace(/[^0-9]/g, ""), 10);
		if (!amt || amt <= 0) {
			setDirectError("Please enter a valid coin transfer amount");
			return;
		}
		if (directPin.length !== 4) {
			setDirectError("Please enter your 4-digit security PIN");
			return;
		}
		setIsSendingDirectCoins(true);
		try {
			const idempotencyKey = `direct_${agencyProfile?.agencyId || "ag"}_${directUser.id}_${amt}_${Date.now()}`;
			const res = await sendAgencyCoins(directUser.id || directUser.uniqueId || directUser.username, amt, directPin, idempotencyKey);
			if (res.success) {
				setDirectSuccess(res.message);
				setDirectPin("");
				setTimeout(() => setDirectSuccess(null), 4e3);
			} else setDirectError(res.message);
		} catch (err) {
			setDirectError(err?.message || "Transfer failed. Please verify balances and try again.");
		} finally {
			setIsSendingDirectCoins(false);
		}
	};
	const handleSaveCoinSettings = (e) => {
		e.preventDefault();
		updateAgencyProfile({
			whatsappNumber: editWhatsApp.replace(/[^0-9+]/g, ""),
			whatsappDisplay: editWhatsApp,
			slogan: editSlogan
		});
		setSettingsSavedToast(true);
		setTimeout(() => setSettingsSavedToast(false), 2500);
	};
	const handleSaveHostSettings = (e) => {
		e.preventDefault();
		updateHostAgencyProfile({
			whatsappNumber: editHostWhatsApp.replace(/[^0-9+]/g, ""),
			whatsappDisplay: editHostWhatsApp,
			slogan: editHostSlogan,
			defaultCommissionRate: Number(editDefaultCommission),
			minWeeklyHours: Number(editMinHours)
		});
		setHostSettingsSavedToast(true);
		setTimeout(() => setHostSettingsSavedToast(false), 2500);
	};
	const handleContactHostWhatsApp = (whatsappNumber, hostName) => {
		const clean = whatsappNumber.replace(/[^0-9]/g, "");
		const msg = encodeURIComponent(`Hello ${hostName}! I am contacting you from ${hostAgencyProfile?.agencyName || "Official Host Agency"} regarding your host agreement and weekly target on Alpha Mate.`);
		window.open(`https://wa.me/${clean}?text=${msg}`, "_blank", "noopener,noreferrer");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative w-full h-full max-h-[100dvh] bg-[#09070F] text-white flex flex-col overflow-hidden select-none",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shrink-0 h-14 px-4 bg-[#120B22]/90 backdrop-blur-xl border-b border-[#A855F7]/30 flex items-center justify-between z-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: navigateBack,
						className: "w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-5 h-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 flex-wrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-sm sm:text-base font-black text-white truncate",
								children: "Agency Center"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-1.5 py-0.2 rounded bg-amber-400/20 text-amber-300 text-[8.5px] font-black border border-amber-400/40 uppercase",
								children: activeBranch === "coin_seller" ? "Coin Merchant" : "Host Agency"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] text-zinc-400 truncate max-w-[200px] sm:max-w-[280px]",
							children: activeBranch === "coin_seller" ? agencyProfile?.agencyName || "Apply for Coin Seller Agency" : hostAgencyProfile?.agencyName || "Apply for Host Agency"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setIsApplyAgencyModalOpen(true),
						className: "px-2.5 py-1 rounded-xl bg-gradient-to-r from-purple-500/30 to-pink-500/30 hover:brightness-125 border border-purple-400/30 text-[10px] font-bold text-purple-200 flex items-center gap-1 transition-all cursor-pointer",
						title: "Apply for an Official Agency License",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "w-3.5 h-3.5 text-pink-400" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: "Apply for Agency"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sm:hidden",
								children: "Apply"
							})
						]
					}), activeBranch === "coin_seller" && agencyProfile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setIsPinModalOpen(true),
						className: "px-2.5 py-1 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[10px] font-bold text-amber-300 flex items-center gap-1 transition-colors cursor-pointer",
						title: "4-Digit Security PIN Settings",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden sm:inline",
							children: "PIN"
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "shrink-0 px-4 pt-3 pb-2 bg-[#0C0618] border-b border-white/5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#160A2C] border border-[#A855F7]/25",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveBranch("coin_seller"),
						className: `py-2 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 cursor-pointer ${activeBranch === "coin_seller" ? "bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-black shadow-md shadow-amber-500/25" : "text-zinc-400 hover:text-white"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-4 h-4 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Coin Seller Agency" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveBranch("host_agency"),
						className: `py-2 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 cursor-pointer ${activeBranch === "host_agency" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md shadow-[#7928CA]/30" : "text-zinc-400 hover:text-white"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-4 h-4" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Host Agency" }),
							pendingHostRequestsCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[9px] px-1.5 py-0.2 rounded-full bg-rose-500 text-white font-black animate-pulse",
								children: pendingHostRequestsCount
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: scrollContainerRef,
				className: "flex-1 overflow-y-auto overflow-x-hidden min-h-0 px-4 py-4 space-y-4 scrollbar-none",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PullToRefresh, {
					scrollContainerRef,
					label: "Refreshing agency data...",
					onRefresh: () => refreshScope("agency_management")
				}), activeBranch === "host_agency" ? !hostAgencyProfile ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 animate-fade-in",
					children: [
						hostAgencyMembership.isActiveMember && (() => {
							const assignedDoc = hostAgencyMembership.agencyId ? allHostAgencies.find((a) => a.agencyId === hostAgencyMembership.agencyId) || null : null;
							const myHostStats = agencyHosts.find((h) => h.userId === currentUser.id || h.uniqueId === currentUser.uniqueId);
							const ownerWaUrl = assignedDoc?.hasValidWhatsApp && assignedDoc.whatsappNumber ? buildWhatsAppUrl(assignedDoc.whatsappNumber, `Hello ${assignedDoc.ownerName || assignedDoc.agencyName}! I am ${currentUser.displayName} (ID: ${currentUser.uniqueId}), an active host in ${assignedDoc.agencyName}.`) : null;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3xl p-5 bg-gradient-to-b from-[#2A0E4E] via-[#1B0A33] to-[#100520] border border-amber-400/50 shadow-[0_0_25px_rgba(245,158,11,0.15)] space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 flex-wrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[9px] font-black uppercase tracking-wider",
														children: "Active Host Member"
													}), hostAgencyMembership.agencyTag && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "px-2 py-0.5 rounded-lg bg-amber-400 text-black text-[9.5px] font-black uppercase tracking-wider shadow",
														children: [
															"[",
															hostAgencyMembership.agencyTag,
															"]"
														]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
													className: "text-xl font-black text-white mt-1.5 truncate",
													children: hostAgencyMembership.agencyName || "Official Host Agency"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] text-zinc-300 font-mono mt-0.5",
													children: ["Agency Code / ID: ", hostAgencyMembership.agencyCode || hostAgencyMembership.agencyId]
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-11 h-11 rounded-2xl bg-amber-400/20 border border-amber-400/40 text-amber-300 flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-5 h-5" })
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2.5 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-3 rounded-2xl bg-black/35 border border-white/10",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[9.5px] uppercase font-bold text-zinc-400 block",
													children: "Membership Status"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-emerald-400 font-black mt-0.5 flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Active Approved" })]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-3 rounded-2xl bg-black/35 border border-white/10",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[9.5px] uppercase font-bold text-zinc-400 block",
													children: "Agency Owner"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-white font-bold mt-0.5 block truncate",
													children: hostAgencyMembership.ownerName || assignedDoc?.ownerName || "Official Owner"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-3 rounded-2xl bg-black/35 border border-white/10",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[9.5px] uppercase font-bold text-zinc-400 block",
													children: "Weekly Target"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-amber-300 font-mono font-bold mt-0.5 block",
													children: myHostStats ? `${myHostStats.weeklyTargetDiamonds.toLocaleString()} 💎` : `${assignedDoc?.minWeeklyHours ?? 15} hrs/wk`
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-3 rounded-2xl bg-black/35 border border-white/10",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[9.5px] uppercase font-bold text-zinc-400 block",
													children: "Host Share"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-purple-200 font-mono font-bold mt-0.5 block",
													children: [100 - (myHostStats?.commissionRate ?? assignedDoc?.defaultCommissionRate ?? 15), "% Host"]
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 pt-1",
										children: [hostAgencyMembership.ownerUserId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												contactAgencyInApp({
													agencyId: hostAgencyMembership.agencyId || "",
													agencyName: hostAgencyMembership.agencyName || "Host Agency",
													agencyCode: hostAgencyMembership.agencyCode,
													ownerUserId: hostAgencyMembership.ownerUserId || "",
													ownerName: hostAgencyMembership.ownerName || assignedDoc?.ownerName,
													ownerAvatar: assignedDoc?.ownerAvatar
												});
											},
											className: "flex-1 h-10 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 text-black font-black text-xs uppercase tracking-wide flex items-center justify-center gap-1.5 shadow cursor-pointer hover:brightness-110 transition-all",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Contact Owner In-App" })]
										}), ownerWaUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => openExternalWhatsApp(ownerWaUrl),
											className: "px-3.5 h-10 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WhatsApp" })]
										})]
									})
								]
							});
						})(),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl p-5 bg-gradient-to-b from-[#2A0E4E] via-[#1B0A33] to-[#100520] border border-[#A855F7]/45 shadow-xl space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-start justify-between gap-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7928CA] to-[#EC4899] flex items-center justify-center text-white shadow-lg shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-6 h-6" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-2 py-0.5 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-200 text-[9px] font-black uppercase tracking-wider",
												children: "Official Approval Required"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "text-lg font-black text-white mt-1",
												children: "Host Agency Portal"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-zinc-300",
												children: "Host Agencies are never pre-opened. Submit an application for Official Admin approval."
											})
										] })]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-2xl bg-black/35 border border-white/10 text-[11px] text-zinc-300 space-y-1.5 leading-relaxed",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										"• Your application stays ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-amber-300",
											children: "Pending (Requested)"
										}),
										" until reviewed by Alpha Mate Official Admin."
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "• Once approved, you can manage your talent roster, set weekly targets, and bind your official agency tag." })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setIsApplyAgencyModalOpen(true),
									className: "w-full h-12 rounded-2xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg hover:brightness-110 active:scale-95 transition-all cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Apply for Agency" })]
								})
							]
						}),
						myHostAgencyApps.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-xs font-black uppercase tracking-wider text-zinc-300 px-1",
								children: [
									"My Host Agency Requests (",
									myHostAgencyApps.length,
									")"
								]
							}), myHostAgencyApps.map((app) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 rounded-2xl bg-[#150A2B] border border-white/10 flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 flex-wrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-black text-white truncate",
											children: app.agencyName
										}), app.agencyTag && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 text-[9px] font-mono font-bold",
											children: [
												"[",
												app.agencyTag,
												"]"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10.5px] text-zinc-400 font-mono mt-1",
										children: [
											"WhatsApp: ",
											app.whatsapp,
											" • Submitted ",
											new Date(app.submittedAt).toLocaleDateString()
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `px-2.5 py-1 rounded-full text-[9.5px] font-black uppercase shrink-0 border ${app.status === "approved" ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" : app.status === "rejected" ? "bg-rose-500/20 text-rose-300 border-rose-500/40" : "bg-amber-400/20 text-amber-300 border-amber-400/40"}`,
									children: app.status === "pending" ? "Pending (Requested)" : app.status
								})]
							}, app.id))]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 animate-fade-in",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative rounded-3xl p-5 bg-gradient-to-b from-[#2A0E4E] via-[#1B0A33] to-[#100520] border border-[#A855F7]/50 shadow-[0_0_30px_rgba(168,85,247,0.2)] overflow-hidden",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#EC4899]/20 blur-3xl pointer-events-none" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-12 -left-12 w-36 h-36 rounded-full bg-[#7928CA]/25 blur-3xl pointer-events-none" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative z-10 flex items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 flex-wrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] font-black uppercase tracking-wider text-purple-300",
													children: "Official Host Agency"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "px-2 py-0.5 rounded-lg bg-amber-400 text-black text-[9.5px] font-black uppercase tracking-wider shadow",
													children: [
														"Tag: [",
														hostAgencyProfile.agencyTag,
														"]"
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "text-xl sm:text-2xl font-black text-white tracking-tight mt-1 truncate",
												children: hostAgencyProfile.agencyName
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-zinc-300 mt-0.5",
												children: hostAgencyProfile.slogan
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "shrink-0 text-right",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[9px] font-black border border-emerald-500/30 uppercase",
											children: "ACTIVE"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[9.5px] font-mono text-zinc-400 block mt-1",
											children: hostAgencyProfile.agencyCode
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative z-10 grid grid-cols-4 gap-1.5 mt-4 pt-3.5 border-t border-white/10 text-center",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setActiveHostSubTab("roster");
												setHostFilter("all");
											},
											className: `p-2 rounded-2xl transition-all cursor-pointer text-center ${activeHostSubTab === "roster" && hostFilter === "all" ? "bg-purple-600/40 border border-purple-400/80 shadow-md scale-[1.02]" : "bg-white/5 hover:bg-white/10 border border-white/5"}`,
											title: "Filter all hosts in roster",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-base font-black font-mono text-white",
												children: agencyHosts.length
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[9px] font-bold text-zinc-300 uppercase mt-0.5",
												children: "Total Hosts"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setActiveHostSubTab("roster");
												setHostFilter("live");
											},
											className: `p-2 rounded-2xl transition-all cursor-pointer text-center ${activeHostSubTab === "roster" && hostFilter === "live" ? "bg-emerald-500/30 border border-emerald-400/80 shadow-md scale-[1.02]" : "bg-white/5 hover:bg-white/10 border border-white/5"}`,
											title: "Filter hosts currently live streaming",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-base font-black font-mono text-emerald-400 flex items-center justify-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: activeLiveHostsCount })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[9px] font-bold text-zinc-300 uppercase mt-0.5",
												children: "Live Now"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setActiveHostSubTab("roster");
												setHostFilter("achieved");
											},
											className: `p-2 rounded-2xl transition-all cursor-pointer text-center ${activeHostSubTab === "roster" && hostFilter === "achieved" ? "bg-amber-400/30 border border-amber-400/80 shadow-md scale-[1.02]" : "bg-white/5 hover:bg-white/10 border border-white/5"}`,
											title: "Filter hosts who achieved their weekly target",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-base font-black font-mono text-amber-300",
												children: [
													targetsMetCount,
													"/",
													agencyHosts.length
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[9px] font-bold text-zinc-300 uppercase mt-0.5",
												children: "Targets Met"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setActiveHostSubTab("requests");
											},
											className: `p-2 rounded-2xl transition-all cursor-pointer text-center ${activeHostSubTab === "requests" ? "bg-pink-500/30 border border-pink-400/80 shadow-md scale-[1.02]" : "bg-white/5 hover:bg-white/10 border border-white/5"}`,
											title: "View pending host join requests",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-base font-black font-mono text-pink-300",
												children: pendingHostRequestsCount
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[9px] font-bold text-zinc-300 uppercase mt-0.5",
												children: "New Requests"
											})]
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1.5 p-1 rounded-2xl bg-[#140929] border border-white/10",
							children: [
								{
									id: "roster",
									label: `Hosts & Targets (${agencyHosts.length})`,
									icon: Users
								},
								{
									id: "requests",
									label: `Join Requests (${pendingHostRequestsCount})`,
									icon: FileText
								},
								{
									id: "settings",
									label: "Agency Settings",
									icon: Settings
								}
							].map((tab) => {
								const isActive = activeHostSubTab === tab.id;
								const TabIcon = tab.icon;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setActiveHostSubTab(tab.id),
									className: `flex-1 py-2 rounded-xl text-[11px] font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${isActive ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow font-black" : "text-zinc-400 hover:text-white"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabIcon, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: tab.label
									})]
								}, tab.id);
							})
						}),
						activeHostSubTab === "roster" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative flex-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: hostSearchQuery,
												onChange: (e) => setHostSearchQuery(e.target.value),
												placeholder: "Search talent by name or ID...",
												className: "w-full h-9 pl-8 pr-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-400 focus:outline-none text-xs text-white placeholder-zinc-500"
											}),
											hostSearchQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => setHostSearchQuery(""),
												className: "absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "shrink-0 px-2.5 py-1.5 rounded-xl bg-amber-400/10 border border-amber-400/30 text-[10px] font-mono text-amber-300 font-bold",
										children: [
											"Tag: [",
											hostAgencyProfile.agencyTag,
											"]"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-[10.5px]",
									children: [
										{
											id: "all",
											label: `All (${agencyHosts.length})`
										},
										{
											id: "live",
											label: `Live Now (${activeLiveHostsCount})`
										},
										{
											id: "achieved",
											label: `Targets Met (${targetsMetCount})`
										},
										{
											id: "pending",
											label: `In Progress (${pendingTargetCount})`
										},
										{
											id: "resigned",
											label: `Resignations (${resignationCount})`
										}
									].map((chip) => {
										const isSelected = hostFilter === chip.id;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setHostFilter(chip.id),
											className: `px-2.5 py-1 rounded-xl whitespace-nowrap font-bold transition-all cursor-pointer ${isSelected ? "bg-purple-600 text-white shadow-sm shadow-purple-500/30 border border-purple-400" : "bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-zinc-200 border border-white/5"}`,
											children: chip.label
										}, chip.id);
									})
								}),
								displayedHosts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-8 rounded-3xl bg-[#140929] border border-white/5 text-center space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-8 h-8 text-zinc-500 mx-auto" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-zinc-300",
											children: hostSearchQuery || hostFilter !== "all" ? "No hosts match current filter criteria" : "No hosts registered in your agency yet"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] text-zinc-500",
											children: hostSearchQuery || hostFilter !== "all" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setHostFilter("all");
													setHostSearchQuery("");
												},
												className: "mt-1 text-purple-400 hover:underline font-bold",
												children: "Reset Filters"
											}) : "Approve pending join requests or recruit creators to build your roster."
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-3",
									children: displayedHosts.map((host) => {
										const progressPct = Math.min(100, Math.round(host.currentProgressDiamonds / host.weeklyTargetDiamonds * 100));
										const agencyCut = Math.round(host.weeklyEarnings * host.commissionRate / 100);
										const hostNetPayout = host.weeklyEarnings - agencyCut;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-4 rounded-3xl bg-[#150A2B] border border-white/10 hover:border-purple-400/40 transition-all space-y-3 shadow-md",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-start justify-between gap-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-3 min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "relative shrink-0",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																src: safeImageSrc(host.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
																alt: host.displayName,
																className: "w-12 h-12 rounded-2xl object-cover border border-purple-400/60 shadow"
															}), host.isLive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "absolute -top-1 -right-1 flex h-3 w-3",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex rounded-full h-3 w-3 bg-emerald-500" })]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "min-w-0",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center gap-1.5 flex-wrap",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "text-sm font-black text-white truncate",
																		children: host.displayName
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "px-1.5 py-0.2 rounded bg-amber-400 text-black text-[9px] font-black uppercase tracking-wider",
																		children: [
																			"[",
																			host.agencyTag,
																			"]"
																		]
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "px-1.5 py-0.2 rounded bg-purple-500/25 text-purple-200 text-[8.5px] font-bold",
																		children: ["Lv.", host.level]
																	})
																]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center gap-2 mt-0.5 text-[10px] text-zinc-400 font-mono",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["ID: ", host.uniqueId] }),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: host.isLive ? "text-emerald-400 font-bold" : "text-zinc-500",
																		children: host.isLive ? "🔴 LIVE STREAMING" : "⚪ Offline"
																	})
																]
															})]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "shrink-0 flex flex-col items-end gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => toggleHostLiveStatus(host.id),
															className: `px-2.5 py-1 rounded-xl text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer shadow-sm active:scale-95 ${host.isLive ? "bg-rose-500/20 text-rose-300 border border-rose-500/40 hover:bg-rose-500/30" : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30"}`,
															title: "Agency Owner Remote Live Access",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: host.isLive ? "End Host Live" : "Turn Live On ⚡" })]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => handleContactHostWhatsApp("+923001234567", host.displayName),
															className: "text-[10px] text-zinc-400 hover:text-emerald-400 flex items-center gap-1 cursor-pointer",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WhatsApp" })]
														})]
													})]
												}),
												host.resignationRequested && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "p-3 rounded-2xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-[10.5px] text-rose-200 leading-tight",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
															className: "text-white block flex items-center gap-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-3.5 h-3.5 text-rose-400 shrink-0" }), "Resignation Requested"]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: host.resignationReason || "Host wishes to leave agency." })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => handleOpenReleaseModal(host, host.resignationReason || "Resignation accepted"),
														className: "px-2.5 py-1 rounded-xl bg-rose-500 text-white font-black text-[10px] uppercase tracking-wider shrink-0 cursor-pointer shadow hover:brightness-110 active:scale-95",
														children: "Release Tag"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "p-3 rounded-2xl bg-black/40 border border-white/5 space-y-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center justify-between",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center gap-1.5",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "text-[11px] font-black text-zinc-200",
																	children: [
																		"Weekly Target: ",
																		host.weeklyTargetDiamonds.toLocaleString(),
																		" 💎"
																	]
																})]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: `text-[9px] px-2 py-0.5 rounded font-black uppercase ${host.targetStatus === "achieved" ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" : host.targetStatus === "expired" ? "bg-rose-500/20 text-rose-300 border border-rose-500/40" : "bg-amber-400/20 text-amber-300 border border-amber-400/40"}`,
																children: [
																	host.targetStatus,
																	" (",
																	progressPct,
																	"%)"
																]
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "w-full h-2 rounded-full bg-white/10 overflow-hidden",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "h-full bg-gradient-to-r from-amber-400 via-pink-500 to-[#7928CA] rounded-full transition-all",
																style: { width: `${progressPct}%` }
															})
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center justify-between text-[10.5px] font-mono text-zinc-400",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
																"Achieved: ",
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																	className: "text-white",
																	children: host.currentProgressDiamonds.toLocaleString()
																}),
																" 💎"
															] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
																"Hours: ",
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																	className: "text-white",
																	children: host.weeklyHoursStreamed
																}),
																"/",
																host.weeklyTargetHours,
																" hrs"
															] })]
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid grid-cols-3 gap-2 text-center text-xs pt-1",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "p-2 rounded-xl bg-white/5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-[9.5px] text-zinc-400 uppercase block",
																children: "Host Earnings"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "font-mono font-bold text-white text-[11px]",
																children: [host.weeklyEarnings.toLocaleString(), " 💎"]
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "p-2 rounded-xl bg-white/5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "text-[9.5px] text-zinc-400 uppercase block",
																children: [
																	"Agency Cut (",
																	host.commissionRate,
																	"%)"
																]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "font-mono font-bold text-amber-300 text-[11px]",
																children: [
																	"+",
																	agencyCut.toLocaleString(),
																	" 💎"
																]
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "p-2 rounded-xl bg-white/5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-[9.5px] text-zinc-400 uppercase block",
																children: "Net Payout"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "font-mono font-bold text-emerald-400 text-[11px]",
																children: [hostNetPayout.toLocaleString(), " 💎"]
															})]
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 pt-2 border-t border-white/5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => handleOpenEditContract(host),
														className: "flex-1 py-1.5 rounded-xl bg-gradient-to-r from-amber-400/20 to-purple-500/20 hover:from-amber-400/30 hover:to-purple-500/30 border border-purple-400/40 text-purple-200 font-bold text-[10.5px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer",
														title: "Edit target diamonds, weekly hours and commission rate",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Edit Contract 📝" })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => handleOpenReleaseModal(host),
														className: "px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 text-[10.5px] font-bold flex items-center gap-1 cursor-pointer transition-colors",
														title: "Release Host from Agency & Remove Tag",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserMinus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Release Host" })]
													})]
												})
											]
										}, host.id);
									})
								})
							]
						}),
						activeHostSubTab === "requests" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] font-black uppercase tracking-wider text-zinc-300",
									children: [
										"Host Applications (",
										pendingHostRequestsCount,
										" Pending)"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] text-zinc-400",
									children: [
										"Review & bind official tag [",
										hostAgencyProfile.agencyTag,
										"]"
									]
								})]
							}), hostJoinRequests.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-8 rounded-3xl bg-[#140929] border border-white/5 text-center space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-8 h-8 text-zinc-500 mx-auto" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-zinc-300",
										children: "No pending host requests"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-zinc-500",
										children: "When creators tap \"Join Agency\" in their profile, their requests will appear here."
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: hostJoinRequests.map((req) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 rounded-3xl bg-[#150A2B] border border-white/10 space-y-3 shadow-md",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-3 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: safeImageSrc(req.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
													alt: req.displayName,
													className: "w-11 h-11 rounded-2xl object-cover border border-purple-400/60 shadow"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs sm:text-sm font-black text-white truncate",
															children: req.displayName
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "px-1.5 py-0.2 rounded bg-purple-500/30 text-purple-200 text-[8.5px] font-bold",
															children: ["Lv.", req.level]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-[10px] text-zinc-400 font-mono mt-0.5",
														children: [
															"ID: ",
															req.uniqueId,
															" • Applied ",
															req.appliedDate
														]
													})]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-[8.5px] px-2 py-0.5 rounded font-black uppercase shrink-0 ${req.status === "approved" ? "bg-emerald-500/20 text-emerald-300" : req.status === "rejected" ? "bg-rose-500/20 text-rose-300" : "bg-amber-400/20 text-amber-300"}`,
												children: req.status
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-1 text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-zinc-300 text-[11px] leading-snug",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-white",
													children: "Experience: "
												}), req.experience]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between pt-1 border-t border-white/5 text-[10.5px] font-mono",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-zinc-400",
													children: ["WhatsApp: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-emerald-400",
														children: req.whatsapp
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-zinc-400",
													children: ["Expected: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
														className: "text-white",
														children: [req.expectedHours, " hrs/wk"]
													})]
												})]
											})]
										}),
										req.status === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 pt-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => handleContactHostWhatsApp(req.whatsapp, req.displayName),
													className: "flex-1 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-zinc-200 text-[10.5px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3.5 h-3.5 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WhatsApp 💬" })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => rejectHostJoinRequest(req.id),
													className: "px-3 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-[10.5px] font-bold cursor-pointer",
													children: "Reject"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => handleOpenApprovalModal(req),
													className: "flex-[1.5] py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black text-[10.5px] uppercase tracking-wider flex items-center justify-center gap-1 shadow cursor-pointer hover:brightness-110 active:scale-95 transition-all",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Approve & Set Contract" })]
												})
											]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[10px] text-zinc-500 text-center font-mono",
											children: ["Application ", req.status]
										})
									]
								}, req.id))
							})]
						}),
						activeHostSubTab === "settings" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSaveHostSettings,
							className: "rounded-3xl p-4 bg-[#150A2B] border border-white/10 space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between border-b border-white/10 pb-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-black text-white",
										children: "Host Agency Settings & Terms"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[9px] px-2 py-0.5 rounded bg-amber-400 text-black font-black uppercase",
										children: [
											"[",
											hostAgencyProfile.agencyTag,
											"]"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 block mb-1",
									children: "Official WhatsApp Contact for New Hosts"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: editHostWhatsApp,
									onChange: (e) => setEditHostWhatsApp(e.target.value),
									placeholder: "+92 300 1234567",
									className: "w-full h-11 px-3.5 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-xs text-white font-mono"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 block mb-1",
									children: "Agency Slogan / Announcement"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: editHostSlogan,
									onChange: (e) => setEditHostSlogan(e.target.value),
									placeholder: "Elite livestreaming talent...",
									className: "w-full h-11 px-3.5 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-xs text-white"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-[10.5px] font-bold text-zinc-300 block mb-1",
										children: "Default Commission Rate (%)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 5,
										max: 40,
										value: editDefaultCommission,
										onChange: (e) => setEditDefaultCommission(parseInt(e.target.value, 10)),
										className: "w-full h-10 px-3 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-xs text-white font-mono"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-[10.5px] font-bold text-zinc-300 block mb-1",
										children: "Min Weekly Streaming Hours"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 5,
										max: 50,
										value: editMinHours,
										onChange: (e) => setEditMinHours(parseInt(e.target.value, 10)),
										className: "w-full h-10 px-3 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-xs text-white font-mono"
									})] })]
								}),
								hostSettingsSavedToast && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2 animate-fade-in",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Host agency settings updated successfully!" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									className: "w-full h-11 rounded-2xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white font-black text-xs uppercase tracking-wider shadow-lg hover:brightness-110 active:scale-95 cursor-pointer",
									children: "Save Host Agency Settings"
								})
							]
						})
					]
				}) : !agencyProfile ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 animate-fade-in",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl p-5 bg-gradient-to-b from-[#2B1705] via-[#1C0D30] to-[#0D0518] border border-amber-400/45 shadow-xl space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-black shadow-lg shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-6 h-6 fill-current" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/30 text-amber-300 text-[9px] font-black uppercase tracking-wider",
										children: "Official Admin Approval Required"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-lg font-black text-white mt-1",
										children: "Coin Seller Agency"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-300",
										children: "No pre-opened Coin Seller Agencies or free stock exist. Apply below to request an official license."
									})
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 rounded-2xl bg-black/35 border border-white/10 text-[11px] text-zinc-300 space-y-1.5 leading-relaxed",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"• All applications enter ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-amber-300",
										children: "Pending (Requested)"
									}),
									" status for Official Admin verification."
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"• Approved Coin Seller Agencies start with ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-white",
										children: "0 Coins"
									}),
									". Only Official Admin allocates verified stock."
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setIsApplyAgencyModalOpen(true),
								className: "w-full h-12 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-black font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 hover:brightness-110 active:scale-95 transition-all cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Apply for Agency" })]
							})
						]
					}), myCoinSellerApps.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-xs font-black uppercase tracking-wider text-zinc-300 px-1",
							children: [
								"My Coin Seller Requests (",
								myCoinSellerApps.length,
								")"
							]
						}), myCoinSellerApps.map((app) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-2xl bg-[#150A2B] border border-white/10 flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-black text-white block truncate",
									children: app.agencyName
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[10.5px] text-zinc-400 font-mono mt-1",
									children: [
										"WhatsApp: ",
										app.whatsapp,
										" • Submitted ",
										new Date(app.submittedAt).toLocaleDateString()
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `px-2.5 py-1 rounded-full text-[9.5px] font-black uppercase shrink-0 border ${app.status === "approved" ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" : app.status === "rejected" ? "bg-rose-500/20 text-rose-300 border-rose-500/40" : "bg-amber-400/20 text-amber-300 border-amber-400/40"}`,
								children: app.status === "pending" ? "Pending (Requested)" : app.status
							})]
						}, app.id))]
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 animate-fade-in",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative rounded-3xl p-5 bg-gradient-to-b from-[#2B1705] via-[#1C0D30] to-[#0D0518] border border-amber-400/60 shadow-[0_0_30px_rgba(245,158,11,0.2)] overflow-hidden",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-12 -right-12 w-36 h-36 rounded-full bg-amber-500/20 blur-3xl pointer-events-none" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-12 -left-12 w-36 h-36 rounded-full bg-[#EC4899]/15 blur-3xl pointer-events-none" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative z-10 flex items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-black uppercase tracking-wider text-amber-300",
												children: "Agency Current Balance"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 text-[8.5px] font-extrabold border border-emerald-500/30",
												children: "LIVE STOCK"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 mt-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center text-black shadow-md shrink-0",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-4 h-4 fill-current text-black" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-2xl sm:text-3xl font-black font-mono tracking-tight text-white",
													children: agencyProfile.agencyBalance.toLocaleString()
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-bold text-amber-300 self-end mb-1",
													children: "Coins"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-zinc-300 mt-1",
											children: "Official stock ready for direct transfers and instant order delivery."
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "shrink-0 flex flex-col items-end",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-[9.5px] font-black flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3 h-3 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Official Merchant" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[9.5px] text-zinc-400 font-mono mt-1",
											children: ["Code: ", agencyProfile.agencyCode]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative z-10 grid grid-cols-2 gap-2 mt-4 pt-3.5 border-t border-white/10",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setIsSendCoinsModalOpen(true),
										className: "h-11 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-black font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 hover:brightness-110 active:scale-95 transition-all cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Send Coins ⚡" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setIsPinModalOpen(true),
										className: "h-11 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-4 h-4 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Security PIN" })]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => {
										setActiveCoinSubTab("orders");
										setOrderFilter("pending");
									},
									className: `p-3 rounded-2xl border text-center transition-all cursor-pointer ${activeCoinSubTab === "orders" && orderFilter === "pending" ? "bg-amber-400/20 border-amber-400" : "bg-[#150A28] border-white/5 hover:border-white/10"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-lg font-black text-amber-300 font-mono",
										children: pendingOrdersCount
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[9.5px] font-bold text-zinc-300 uppercase mt-0.5",
										children: "Pending Orders"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => {
										setActiveCoinSubTab("orders");
										setOrderFilter("delivered");
									},
									className: `p-3 rounded-2xl border text-center transition-all cursor-pointer ${activeCoinSubTab === "orders" && orderFilter === "delivered" ? "bg-emerald-500/20 border-emerald-500" : "bg-[#150A28] border-white/5 hover:border-white/10"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-lg font-black text-emerald-400 font-mono",
										children: deliveredOrdersCount
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[9.5px] font-bold text-zinc-300 uppercase mt-0.5",
										children: "Delivered"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setActiveCoinSubTab("history"),
									className: `p-3 rounded-2xl border text-center transition-all cursor-pointer ${activeCoinSubTab === "history" ? "bg-purple-500/20 border-purple-400" : "bg-[#150A28] border-white/5 hover:border-white/10"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-lg font-black text-purple-300 font-mono",
										children: agencyTransactions.length
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[9.5px] font-bold text-zinc-300 uppercase mt-0.5",
										children: "Transfers Log"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1.5 p-1 rounded-2xl bg-[#140929] border border-white/10",
							children: [
								{
									id: "orders",
									label: `Orders (${agencyOrders.length})`,
									icon: FileText
								},
								{
									id: "send",
									label: "Send Coins",
									icon: Send
								},
								{
									id: "history",
									label: "History",
									icon: History
								},
								{
									id: "settings",
									label: "WhatsApp & Info",
									icon: Settings
								}
							].map((tab) => {
								const isActive = activeCoinSubTab === tab.id;
								const TabIcon = tab.icon;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setActiveCoinSubTab(tab.id),
									className: `flex-1 py-2 rounded-xl text-[11px] font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${isActive ? "bg-gradient-to-r from-amber-400 to-amber-600 text-black shadow font-black" : "text-zinc-400 hover:text-white"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabIcon, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: tab.label
									})]
								}, tab.id);
							})
						}),
						activeCoinSubTab === "orders" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-1.5",
									children: [
										{
											id: "pending",
											label: `Pending (${pendingOrdersCount})`
										},
										{
											id: "delivered",
											label: `Delivered (${deliveredOrdersCount})`
										},
										{
											id: "all",
											label: `All (${agencyOrders.length})`
										}
									].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => setOrderFilter(f.id),
										className: `px-3 py-1 rounded-xl text-[10.5px] font-bold transition-all cursor-pointer ${orderFilter === f.id ? "bg-white/20 text-white border border-white/30" : "bg-white/5 text-zinc-400 hover:text-white border border-transparent"}`,
										children: f.label
									}, f.id))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-zinc-400",
									children: "Tap order to inspect receipt"
								})]
							}), filteredOrders.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-8 rounded-3xl bg-[#140929] border border-white/5 text-center space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-8 h-8 text-zinc-500 mx-auto" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-zinc-300",
										children: "No orders in this category"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-zinc-500",
										children: "Incoming user purchase requests with payment slips will appear here."
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2.5",
								children: filteredOrders.map((ord) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => setSelectedOrder(ord),
									className: "p-3.5 rounded-2xl bg-[#150A2B] hover:bg-[#1C0E38] border border-white/10 hover:border-amber-400/40 transition-all cursor-pointer group shadow-sm flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: safeImageSrc(ord.buyerAvatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
												alt: ord.buyerName,
												className: "w-11 h-11 rounded-2xl object-cover border border-amber-400/60 shadow"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border border-black flex items-center justify-center text-[7px] text-white font-bold",
												children: "✓"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 flex-wrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs sm:text-sm font-black text-white group-hover:text-amber-300 transition-colors truncate",
													children: ord.buyerName
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[9px] font-mono text-zinc-400",
													children: [
														"(",
														ord.buyerUniqueId,
														")"
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 mt-0.5 text-[10.5px]",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex items-center gap-1 font-mono font-bold text-amber-300",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-3 h-3 fill-amber-400" }),
															ord.coins.toLocaleString(),
															" Coins"
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-zinc-400",
														children: ord.paymentMethod
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-zinc-500 text-[10px]",
														children: ord.createdAt
													})
												]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-right",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-black text-emerald-400 block font-mono",
												children: ord.price
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-[8.5px] px-1.5 py-0.2 rounded font-bold uppercase ${ord.status === "delivered" ? "bg-emerald-500/20 text-emerald-300" : ord.status === "rejected" ? "bg-rose-500/20 text-rose-300" : "bg-amber-400/20 text-amber-300"}`,
												children: ord.status
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-10 h-10 rounded-xl overflow-hidden border border-white/20 bg-black shrink-0 relative group-hover:border-amber-400",
											children: safeImageSrc(ord.receiptUrl) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: safeImageSrc(ord.receiptUrl),
												alt: "Receipt slip",
												className: "w-full h-full object-cover"
											})
										})]
									})]
								}, ord.id))
							})]
						}),
						activeCoinSubTab === "send" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl p-4 bg-[#150A2B] border border-white/10 space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between border-b border-white/10 pb-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-black text-white",
										children: "Direct Coin Transfer"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] text-zinc-400",
										children: ["Stock: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-amber-300 font-mono font-bold",
											children: [agencyProfile.agencyBalance.toLocaleString(), " Coins"]
										})]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9px] px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 font-black border border-amber-400/40",
										children: "PIN PROTECTED"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 block mb-1",
									children: "Recipient User ID or Username"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: directQuery,
										onChange: (e) => {
											setDirectQuery(e.target.value);
											setDirectError(null);
										},
										onKeyDown: (e) => e.key === "Enter" && handleSearchDirectUser(),
										placeholder: "e.g. AM_664129 or sophia",
										className: "flex-1 h-11 px-3.5 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-xs text-white placeholder-zinc-500"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handleSearchDirectUser,
										className: "px-3.5 h-11 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs flex items-center gap-1 cursor-pointer shadow",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Verify" })]
									})]
								})] }),
								directUser && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-between animate-fade-in",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: safeImageSrc(directUser.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
											alt: directUser.displayName,
											className: "w-10 h-10 rounded-xl object-cover border border-emerald-400/70"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-black text-white",
												children: directUser.displayName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "px-1.5 py-0.2 rounded bg-purple-500/30 text-purple-200 text-[8.5px] font-bold",
												children: ["Lv.", directUser.level]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[10px] text-emerald-400 font-mono font-bold",
											children: [
												"ID: ",
												directUser.uniqueId,
												" • @",
												directUser.username
											]
										})] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9.5px] font-black text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/20",
										children: "Ready"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 block mb-1",
										children: "Coins to Send"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-4 h-4 text-amber-400 absolute left-3 top-1/2 -translate-y-1/2 fill-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											value: directAmount,
											onChange: (e) => setDirectAmount(e.target.value),
											placeholder: "0",
											className: "w-full h-11 pl-9 pr-3 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-sm font-mono font-bold text-white"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-4 gap-1.5 mt-2",
										children: [
											1e4,
											5e4,
											1e5,
											5e5
										].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setDirectAmount(v.toString()),
											className: "py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[9.5px] font-mono font-bold text-zinc-300 cursor-pointer",
											children: [
												"+",
												v / 1e3,
												"k"
											]
										}, v))
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between mb-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Security PIN (4 Digits)" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9.5px] text-amber-300",
										children: agencyProfile.isPinSet ? "Private 4-Digit PIN" : "Set PIN first"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "password",
									maxLength: 4,
									value: directPin,
									onChange: (e) => setDirectPin(e.target.value.replace(/[^0-9]/g, "")),
									placeholder: "••••",
									className: "w-full h-11 px-4 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-center text-lg font-mono tracking-[0.5em] font-black text-amber-300"
								})] }),
								directError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: directError })]
								}),
								directSuccess && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: directSuccess })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => void handleExecuteDirectSend(),
									disabled: isSendingDirectCoins || isSearchingDirectUser || !directUser || !directAmount || directPin.length !== 4,
									className: `w-full h-12 rounded-2xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all ${isSendingDirectCoins || isSearchingDirectUser || !directUser || !directAmount || directPin.length !== 4 ? "bg-zinc-800 text-zinc-500 cursor-not-allowed opacity-60" : "bg-gradient-to-r from-amber-400 to-amber-600 text-black shadow-amber-500/30 hover:brightness-110 active:scale-95 cursor-pointer"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-4 h-4 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isSendingDirectCoins ? "Verifying & Transferring..." : "Transfer Coins" })]
								})
							]
						}),
						activeCoinSubTab === "history" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-xs font-black uppercase tracking-wider text-zinc-300",
									children: "Coin Transfer Log"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] text-zinc-400 font-mono",
									children: [
										"Total ",
										agencyTransactions.length,
										" Records"
									]
								})]
							}), agencyTransactions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-8 rounded-3xl bg-[#140929] border border-white/5 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "w-8 h-8 text-zinc-500 mx-auto" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-zinc-300 mt-2",
									children: "No transactions recorded yet"
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2",
								children: agencyTransactions.map((tx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3.5 rounded-2xl bg-[#150A2B] border border-white/10 flex items-center justify-between gap-3 shadow-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: safeImageSrc(tx.recipientAvatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
											alt: tx.recipientName,
											className: "w-10 h-10 rounded-xl object-cover border border-amber-400/40 shrink-0"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-black text-white block truncate",
													children: tx.recipientName
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 text-[10px] text-zinc-400 mt-0.5 font-mono",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-amber-300 font-bold",
															children: ["ID: ", tx.recipientUniqueId]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tx.timestamp })
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[9px] text-zinc-500 font-mono",
													children: ["Ref: ", tx.referenceId || tx.id]
												})
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-right shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1 text-sm font-mono font-black text-amber-300 justify-end",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["-", tx.coins.toLocaleString()] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-3.5 h-3.5 fill-amber-400" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[9.5px] font-mono text-zinc-400 block mt-0.5",
											children: ["Bal: ", tx.remainingBalance.toLocaleString()]
										})]
									})]
								}, tx.id))
							})]
						}),
						activeCoinSubTab === "settings" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSaveCoinSettings,
							className: "rounded-3xl p-4 bg-[#150A2B] border border-white/10 space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between border-b border-white/10 pb-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-black text-white",
										children: "Agency Contact & Profile Setup"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9px] px-2 py-0.5 rounded bg-amber-400/20 text-amber-300 font-black",
										children: "PUBLIC"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 block mb-1",
									children: "Official WhatsApp Number (Shown to Buyers)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-4 h-4 text-emerald-400 absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: editWhatsApp,
										onChange: (e) => setEditWhatsApp(e.target.value),
										placeholder: "+92 300 1234567",
										className: "w-full h-11 pl-9 pr-3 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-xs font-mono font-bold text-white"
									})]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 block mb-1",
									children: "Agency Slogan / Tagline"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: editSlogan,
									onChange: (e) => setEditSlogan(e.target.value),
									placeholder: "Get coins from official agency direct...",
									className: "w-full h-11 px-3.5 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-xs text-white"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold text-white block",
										children: "Security PIN"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-zinc-400",
										children: "Currently active for all transfers"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setIsPinModalOpen(true),
										className: "px-3 py-1.5 rounded-xl bg-amber-400 text-black font-black text-[10.5px] uppercase cursor-pointer",
										children: "Change PIN"
									})]
								}),
								settingsSavedToast && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2 animate-fade-in",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Agency settings updated successfully!" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									className: "w-full h-11 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-600 text-black font-black text-xs uppercase tracking-wider shadow-lg shadow-amber-500/25 hover:brightness-110 active:scale-95 cursor-pointer",
									children: "Save Agency Details"
								})
							]
						})
					]
				})]
			}),
			approvingCandidate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onClick: () => setApprovingCandidate(null),
				className: "fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "w-full max-w-md rounded-3xl bg-[#160A2C] border border-purple-400/50 shadow-2xl p-5 space-y-4 max-h-[92dvh] overflow-y-auto scrollbar-none",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between pb-2 border-b border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-sm font-black text-white flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Approve Host & Set Contract" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] text-zinc-400",
								children: "Configure weekly targets and bind official agency tag"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setApprovingCandidate(null),
								className: "w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: safeImageSrc(approvingCandidate.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
									alt: approvingCandidate.displayName,
									className: "w-11 h-11 rounded-2xl object-cover border border-purple-400/60 shadow shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-black text-white truncate",
											children: approvingCandidate.displayName
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "px-1.5 py-0.2 rounded bg-purple-500/30 text-purple-200 text-[8.5px] font-bold",
											children: ["Lv.", approvingCandidate.level]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[10px] text-zinc-400 font-mono mt-0.5 truncate",
										children: [
											"ID: ",
											approvingCandidate.uniqueId,
											" • WhatsApp: ",
											approvingCandidate.whatsapp
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "shrink-0 text-right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "px-2 py-0.5 rounded-lg bg-amber-400 text-black text-[9px] font-black uppercase tracking-wider block",
									children: [
										"[",
										hostAgencyProfile?.agencyTag || "AGENCY",
										"]"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[8.5px] text-zinc-400 block mt-0.5",
									children: "Tag to Bind"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Weekly Diamond Target" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-mono font-black text-amber-300",
										children: [candidateDiamonds.toLocaleString(), " 💎"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									value: candidateDiamonds,
									onChange: (e) => setCandidateDiamonds(parseInt(e.target.value, 10) || 0),
									className: "w-full h-11 px-3.5 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-sm font-mono font-bold text-amber-300"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-6 gap-1 pt-1",
									children: [
										1e5,
										25e4,
										5e5,
										1e6,
										2e6,
										5e6
									].map((amt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setCandidateDiamonds(amt),
										className: `py-1.5 rounded-lg text-[9.5px] font-mono font-bold transition-all cursor-pointer ${candidateDiamonds === amt ? "bg-amber-400 text-black shadow" : "bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/5"}`,
										children: amt >= 1e6 ? `${amt / 1e6}M` : `${amt / 1e3}k`
									}, amt))
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5 p-3 rounded-2xl bg-black/40 border border-white/5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Percent, { className: "w-3.5 h-3.5 text-purple-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Agreed Commission Rate" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-mono font-black text-purple-300",
										children: [candidateCommission, "% Agency Cut"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "range",
									min: 5,
									max: 40,
									step: 1,
									value: candidateCommission,
									onChange: (e) => setCandidateCommission(parseInt(e.target.value, 10)),
									className: "w-full accent-purple-400 cursor-pointer"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-[10px] text-zinc-400 font-mono pt-1 border-t border-white/5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Host Payout: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: "text-emerald-400",
										children: [100 - candidateCommission, "%"]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Agency Cut: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: "text-amber-300",
										children: [candidateCommission, "%"]
									})] })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-pink-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Required Weekly Hours" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-mono font-black text-pink-300",
										children: [candidateHours, " hrs/week"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "range",
									min: 10,
									max: 50,
									step: 2,
									value: candidateHours,
									onChange: (e) => setCandidateHours(parseInt(e.target.value, 10)),
									className: "w-full accent-pink-500 cursor-pointer"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-5 gap-1 pt-1",
									children: [
										10,
										15,
										20,
										25,
										30
									].map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setCandidateHours(h),
										className: `py-1 rounded-lg text-[9.5px] font-mono font-bold transition-all cursor-pointer ${candidateHours === h ? "bg-pink-500 text-white shadow" : "bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/5"}`,
										children: [h, " hrs"]
									}, h))
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-2.5 rounded-xl bg-purple-500/10 border border-purple-400/20 text-[10.5px] text-purple-200",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Upon approval, official tag ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
									className: "text-amber-400 font-mono",
									children: [
										"[",
										hostAgencyProfile?.agencyTag || "AGENCY",
										"]"
									]
								}),
								" will be automatically attached to ",
								approvingCandidate.displayName,
								"'s profile and live streams."
							] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setApprovingCandidate(null),
								className: "flex-1 h-11 rounded-2xl bg-white/10 hover:bg-white/15 text-xs font-bold text-zinc-300 cursor-pointer transition-colors",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleConfirmApproval,
								className: "flex-[2] h-11 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-white font-black text-xs uppercase tracking-wider cursor-pointer shadow-lg hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Confirm & Bind [",
									hostAgencyProfile?.agencyTag || "AGENCY",
									"]"
								] })]
							})]
						})
					]
				})
			}),
			editingContractHost && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onClick: () => setEditingContractHost(null),
				className: "fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "w-full max-w-md rounded-3xl bg-[#160A2C] border border-amber-400/50 shadow-2xl p-5 space-y-4 max-h-[92dvh] overflow-y-auto scrollbar-none",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between pb-2 border-b border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-sm font-black text-white flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "w-4 h-4 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Edit Host Contract & Targets" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[10px] text-zinc-400",
								children: [
									"Update contract terms for ",
									editingContractHost.displayName,
									" anytime"
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditingContractHost(null),
								className: "w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: safeImageSrc(editingContractHost.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
									alt: editingContractHost.displayName,
									className: "w-10 h-10 rounded-2xl object-cover border border-purple-400/60 shadow shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-black text-white block truncate",
										children: editingContractHost.displayName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[10px] text-zinc-400 font-mono mt-0.5",
										children: [
											"ID: ",
											editingContractHost.uniqueId,
											" • Lv.",
											editingContractHost.level
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "px-2 py-0.5 rounded-lg bg-amber-400 text-black text-[9px] font-black uppercase tracking-wider shrink-0",
								children: [
									"[",
									editingContractHost.agencyTag,
									"]"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Weekly Diamond Target" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-mono font-black text-amber-300",
										children: [editContractDiamonds.toLocaleString(), " 💎"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									value: editContractDiamonds,
									onChange: (e) => setEditContractDiamonds(parseInt(e.target.value, 10) || 0),
									className: "w-full h-11 px-3.5 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-sm font-mono font-bold text-amber-300"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-6 gap-1 pt-1",
									children: [
										1e5,
										25e4,
										5e5,
										1e6,
										2e6,
										5e6
									].map((amt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setEditContractDiamonds(amt),
										className: `py-1.5 rounded-lg text-[9.5px] font-mono font-bold transition-all cursor-pointer ${editContractDiamonds === amt ? "bg-amber-400 text-black shadow" : "bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/5"}`,
										children: amt >= 1e6 ? `${amt / 1e6}M` : `${amt / 1e3}k`
									}, amt))
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5 p-3 rounded-2xl bg-black/40 border border-white/5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Percent, { className: "w-3.5 h-3.5 text-purple-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Agency Commission Cut" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-mono font-black text-purple-300",
										children: [editContractCommission, "% Cut"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "range",
									min: 5,
									max: 40,
									step: 1,
									value: editContractCommission,
									onChange: (e) => setEditContractCommission(parseInt(e.target.value, 10)),
									className: "w-full accent-purple-400 cursor-pointer"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-[10px] text-zinc-400 font-mono pt-1 border-t border-white/5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Host Payout: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: "text-emerald-400",
										children: [100 - editContractCommission, "%"]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Agency Cut: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: "text-amber-300",
										children: [editContractCommission, "%"]
									})] })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-pink-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Streaming Hours / Week" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-mono font-black text-pink-300",
									children: [editContractHours, " hrs"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 10,
								max: 50,
								step: 2,
								value: editContractHours,
								onChange: (e) => setEditContractHours(parseInt(e.target.value, 10)),
								className: "w-full accent-pink-500 cursor-pointer"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditingContractHost(null),
								className: "flex-1 h-11 rounded-2xl bg-white/10 hover:bg-white/15 text-xs font-bold text-zinc-300 cursor-pointer transition-colors",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleSaveContract,
								className: "flex-[2] h-11 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-600 text-black font-black text-xs uppercase tracking-wider cursor-pointer shadow-lg hover:brightness-110 active:scale-95 transition-all",
								children: "Save Updated Contract 📝"
							})]
						})
					]
				})
			}),
			releasingHost && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onClick: () => setReleasingHost(null),
				className: "fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "w-full max-w-sm rounded-3xl bg-[#1A0A1C] border border-rose-500/50 shadow-2xl p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between pb-2 border-b border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-8 h-8 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-black text-white",
									children: "Release Host & Remove Tag"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-zinc-400",
									children: "Permanently unbind from agency"
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setReleasingHost(null),
								className: "w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: safeImageSrc(releasingHost.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
								alt: releasingHost.displayName,
								className: "w-11 h-11 rounded-2xl object-cover border border-rose-400/50"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-black text-white truncate",
										children: releasingHost.displayName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-1.5 py-0.2 rounded bg-amber-400 text-black text-[8.5px] font-black line-through",
										children: [
											"[",
											releasingHost.agencyTag,
											"]"
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[10px] text-zinc-400 font-mono mt-0.5",
									children: ["ID: ", releasingHost.uniqueId]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-[11px] text-rose-200 space-y-1.5 leading-snug",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold text-white",
								children: "Notice of Agency Release:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "space-y-1 list-disc list-inside text-zinc-300 text-[10.5px]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										"Official tag ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
											className: "text-amber-300",
											children: [
												"[",
												releasingHost.agencyTag,
												"]"
											]
										}),
										" will be removed."
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Host will be released from all targets and commission." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Host will be completely free to stream independently or join another agency." })
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[10.5px] font-bold text-zinc-300 block mb-1",
							children: "Release Reason / Notice (Optional)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: releaseReason,
							onChange: (e) => setReleaseReason(e.target.value),
							placeholder: "e.g. Contract completed, Resignation accepted...",
							className: "w-full h-10 px-3 rounded-xl bg-white/5 border border-white/15 focus:border-rose-400 focus:outline-none text-xs text-white"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setReleasingHost(null),
								className: "flex-1 h-11 rounded-2xl bg-white/10 hover:bg-white/15 text-xs font-bold text-zinc-300 cursor-pointer transition-colors",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleConfirmRelease,
								className: "flex-[1.5] h-11 rounded-2xl bg-gradient-to-r from-rose-600 to-red-600 text-white font-black text-xs uppercase tracking-wider cursor-pointer shadow-lg hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserMinus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Release Host" })]
							})]
						})
					]
				})
			}),
			actionFeedbackToast && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-sm px-4 py-2.5 rounded-2xl bg-[#1A0E2E]/95 border border-purple-400/60 shadow-2xl flex items-center gap-2.5 text-xs font-bold text-white animate-fade-in backdrop-blur-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "truncate",
					children: actionFeedbackToast
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SendCoinsModal, {
				isOpen: isSendCoinsModalOpen,
				onClose: () => setIsSendCoinsModalOpen(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgencyOrderDetailsModal, {
				isOpen: !!selectedOrder,
				onClose: () => setSelectedOrder(null),
				order: selectedOrder
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgencyPinSetupModal, {
				isOpen: isPinModalOpen,
				onClose: () => setIsPinModalOpen(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplyAgencyModal, {
				isOpen: isApplyAgencyModalOpen,
				onClose: () => setIsApplyAgencyModalOpen(false),
				defaultType: activeBranch
			})
		]
	});
};
export { AgencyManagementScreen };

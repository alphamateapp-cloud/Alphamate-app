import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { At as MessageSquare, Fn as Copy, I as Smartphone, K as ShieldCheck, Kn as CircleCheckBig, Ln as Cloud, Mt as MessageCircle, Qn as Check, S as TriangleAlert, _ as UserPlus, an as Globe, et as Send, k as Swords, on as Gift, p as Users, r as X, sr as Bell, tn as Heart, ut as Radio } from "./vendor-icons-m0EgaBgz.js";
import { Q as NOTIFICATION_CATEGORY_META, _ as useApp, et as pushService } from "./index-h1BkqMdb.js";
// src/components/modals/PushNotificationSettingsModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PushNotificationSettingsModal = ({ isOpen, onClose }) => {
	const { currentUser, notificationPreferences, updateNotificationPreferences, toggleMasterNotifications, sendNotificationToUser } = useApp();
	const [status, setStatus] = (0, import_react.useState)({
		isSupported: true,
		isNative: false,
		permission: "prompt",
		token: null,
		error: null
	});
	const [isLoading, setIsLoading] = (0, import_react.useState)(false);
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [feedbackMsg, setFeedbackMsg] = (0, import_react.useState)(null);
	const checkStatus = async () => {
		const s = await pushService.checkPermissions();
		setStatus(s);
	};
	(0, import_react.useEffect)(() => {
		if (isOpen) checkStatus();
	}, [isOpen]);
	if (!isOpen) return null;
	const handleRequestPermissions = async () => {
		setIsLoading(true);
		setFeedbackMsg(null);
		try {
			const res = await pushService.requestPermissions();
			setStatus(res);
			if (res.permission === "granted") {
				await toggleMasterNotifications(true);
				setFeedbackMsg("Push notifications enabled and synced with Cloud Firestore!");
				if (currentUser?.id) await pushService.syncTokenToUserDoc(currentUser.id);
			} else setFeedbackMsg("Permission not granted. Please allow notifications in browser/Android settings.");
		} catch (err) {
			setFeedbackMsg(err?.message || "Error enabling notifications");
		} finally {
			setIsLoading(false);
		}
	};
	const handleMasterToggle = async () => {
		setIsLoading(true);
		setFeedbackMsg(null);
		try {
			const nextEnabled = !notificationPreferences.enabled;
			await toggleMasterNotifications(nextEnabled);
			await checkStatus();
			setFeedbackMsg(nextEnabled ? "All push notifications turned ON. Customize your alert categories below." : "All push notifications paused. Re-enable anytime.");
		} finally {
			setIsLoading(false);
		}
	};
	const handleToggleCategory = async (key) => {
		const nextPrefs = {
			...notificationPreferences,
			enabled: true,
			categories: {
				...notificationPreferences.categories,
				[key]: !notificationPreferences.categories[key]
			},
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		await updateNotificationPreferences(nextPrefs);
	};
	const handleToggleAllCategories = async (value) => {
		const updatedCategories = { ...notificationPreferences.categories };
		Object.keys(updatedCategories).forEach((k) => {
			updatedCategories[k] = value;
		});
		await updateNotificationPreferences({
			...notificationPreferences,
			enabled: value ? true : notificationPreferences.enabled,
			categories: updatedCategories,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		});
		setFeedbackMsg(value ? "All 9 notification categories enabled!" : "Optional categories muted.");
	};
	const handleCopyToken = () => {
		if (!status.token) return;
		navigator.clipboard.writeText(status.token);
		setCopied(true);
		setTimeout(() => setCopied(false), 2e3);
	};
	const triggerTestAlert = (type, title, body, screen, tab) => {
		setFeedbackMsg(null);
		if (!pushService.isCategoryAllowed(type)) {
			setFeedbackMsg("This category is currently turned OFF. Turn it ON above to receive this alert.");
			return;
		}
		if (currentUser?.id) sendNotificationToUser({
			recipientId: currentUser.id,
			type,
			title,
			message: body,
			screen,
			tab
		}).catch(() => {});
		pushService.triggerTestNotification({
			title,
			body,
			data: {
				type,
				screen,
				tab
			}
		});
		setFeedbackMsg(`Triggered "${title}" alert!`);
	};
	const getCategoryIcon = (key) => {
		switch (key) {
			case "liveOn": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-4 h-4" });
			case "partyInvites": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-4 h-4" });
			case "friendRequests": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-4 h-4" });
			case "gifts": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-4 h-4" });
			case "messages": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-4 h-4" });
			case "comments": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-4 h-4" });
			case "likes": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-4 h-4" });
			case "pkBattles": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-4 h-4" });
			default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4" });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-lg bg-[#0E091C] border border-[#A855F7]/30 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative px-5 py-4 bg-gradient-to-r from-[#1E103A] to-[#120A24] border-b border-white/5 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-2xl bg-gradient-to-br from-[#A855F7] to-[#EC4899] flex items-center justify-center text-white shadow-lg shadow-purple-950/40",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-bold text-white",
								children: "Notification Controls"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30 flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cloud, { className: "w-3 h-3" }), "FCM + Firestore"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-400",
							children: "Choose exactly which real-time alerts you want ON or OFF"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-5 overflow-y-auto space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-2xl bg-[#150F26] border border-white/10 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${notificationPreferences.enabled && status.permission === "granted" ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : notificationPreferences.enabled ? "bg-purple-500/20 text-[#C084FC] border border-purple-500/30" : "bg-zinc-800 text-zinc-400 border border-white/10"}`,
										children: notificationPreferences.enabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "w-5 h-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 flex-wrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-bold text-white",
												children: "Master Push Notifications"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${notificationPreferences.enabled ? "bg-emerald-500/20 text-emerald-300" : "bg-zinc-700 text-zinc-300"}`,
												children: notificationPreferences.enabled ? "Enabled" : "Paused"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center gap-2 mt-0.5 text-[11px] text-zinc-400",
											children: status.isNative ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1 text-[#C084FC]",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "w-3 h-3" }),
													"Android FCM (",
													status.permission,
													")"
												]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1 text-sky-400",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "w-3 h-3" }),
													"Web Push + In-App (",
													status.permission,
													")"
												]
											})
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleMasterToggle,
									disabled: isLoading,
									className: `w-12 h-6 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${notificationPreferences.enabled ? "bg-gradient-to-r from-[#A855F7] to-[#EC4899]" : "bg-zinc-700"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-5 h-5 rounded-full bg-white shadow transition-transform ${notificationPreferences.enabled ? "translate-x-6" : "translate-x-0"}` })
								})]
							}), status.permission !== "granted" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-2 border-t border-white/5 flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-amber-300",
									children: "Enable system permission for lock-screen & background delivery."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleRequestPermissions,
									disabled: isLoading,
									className: "px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#A855F7] to-[#EC4899] text-white text-[11px] font-bold hover:brightness-110 cursor-pointer disabled:opacity-50 shrink-0",
									children: isLoading ? "Enabling..." : "Grant Permission"
								})]
							})]
						}),
						feedbackMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-xl bg-purple-900/30 border border-purple-500/40 text-xs text-purple-200 flex items-center gap-2 animate-in fade-in",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: feedbackMsg })]
						}),
						notificationPreferences.enabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-2xl bg-[#140D26] border border-[#A855F7]/25 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-bold uppercase tracking-wider text-white block",
									children: "Choose Notification Categories (9)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-zinc-400",
									children: "Select which alerts stay active on your account"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleToggleAllCategories(true),
										className: "px-2 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 text-[10px] font-bold cursor-pointer",
										children: "All ON"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleToggleAllCategories(false),
										className: "px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 text-[10px] font-bold cursor-pointer",
										children: "Mute All"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "divide-y divide-white/5",
								children: NOTIFICATION_CATEGORY_META.map((cat) => {
									const isOn = notificationPreferences.categories[cat.key] !== false;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-2.5 flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${cat.accent}`,
												children: getCategoryIcon(cat.key)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
													className: "text-xs font-semibold text-white truncate",
													children: cat.label
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[10px] text-zinc-400 leading-snug",
													children: cat.description
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => handleToggleCategory(cat.key),
											"aria-label": `Toggle ${cat.label}`,
											className: `w-10 h-5 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${isOn ? "bg-gradient-to-r from-[#A855F7] to-[#EC4899]" : "bg-zinc-700"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-4 h-4 rounded-full bg-white transition-transform ${isOn ? "translate-x-5" : "translate-x-0"}` })
										})]
									}, cat.key);
								})
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-2xl bg-[#140D26]/60 border border-white/5 text-center space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-300 font-semibold",
								children: "Notifications are currently paused"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-400",
								children: "Turn ON Master Push Notifications above to select Live, Party, Friend Requests, Gifts, Messages, Comments & Likes alerts."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-2xl bg-[#140D26] border border-white/5 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-bold uppercase tracking-wider text-zinc-400",
									children: "Device FCM Push Registration Token"
								}), status.token && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleCopyToken,
									className: "flex items-center gap-1 text-[11px] text-[#C084FC] hover:text-white transition-colors cursor-pointer",
									children: copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-emerald-400",
										children: "Copied!"
									})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy Token" })] })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-2.5 rounded-xl bg-[#090614] border border-white/5 font-mono text-[10px] text-zinc-300 break-all select-all",
								children: status.token || /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-zinc-500 italic",
									children: "No token registered yet. Enable notifications above to register this device."
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-2xl bg-gradient-to-br from-[#1C1236] to-[#120A24] border border-[#A855F7]/30 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-4 h-4 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-white",
									children: "Test Live Alerts (Respects Your Toggles)"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 sm:grid-cols-3 gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => triggerTestAlert("live_on", "🔴 Host Went Live!", "Elena Rostova just started a Live Broadcast — tap to join!", "home"),
										className: "p-2 rounded-xl bg-[#251545] hover:bg-[#341C63] border border-[#EC4899]/30 text-left cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-bold text-[#EC4899] block",
											children: "Live On"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[9.5px] text-zinc-400",
											children: "Host broadcast"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => triggerTestAlert("party_invite", "🎙️ Party Room Open!", "Royal Lounge Voice Party has open mic seats waiting for you.", void 0, "party"),
										className: "p-2 rounded-xl bg-[#251545] hover:bg-[#341C63] border border-[#A855F7]/30 text-left cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-bold text-[#C084FC] block",
											children: "Party Room"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[9.5px] text-zinc-400",
											children: "Seat / room invite"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => triggerTestAlert("friend_request", "👋 New Friend Request", "Alex Rider sent you a friend/chat request!", "chat"),
										className: "p-2 rounded-xl bg-[#251545] hover:bg-[#341C63] border border-emerald-500/30 text-left cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-bold text-emerald-400 block",
											children: "Friend Req"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[9.5px] text-zinc-400",
											children: "Connect alert"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => triggerTestAlert("gift", "💎 Gift Received (+600 💎)", "Fan sent a 1,000 Coin Gift! Your 60% Host Share (+600 Diamonds) was added.", "wallet"),
										className: "p-2 rounded-xl bg-[#251545] hover:bg-[#341C63] border border-amber-500/30 text-left cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-bold text-amber-400 block",
											children: "60% Gift 💎"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[9.5px] text-zinc-400",
											children: "Diamond payout"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => triggerTestAlert("message", "💬 New Message", "Sophia: \"Join my party stage right now!\"", "chat"),
										className: "p-2 rounded-xl bg-[#251545] hover:bg-[#341C63] border border-cyan-500/30 text-left cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-bold text-cyan-400 block",
											children: "Message"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[9.5px] text-zinc-400",
											children: "DM / group chat"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => triggerTestAlert("comment", "💭 Video Comment & Like", "Zara commented \"Amazing video 🔥\" and liked your Moment!", "moments"),
										className: "p-2 rounded-xl bg-[#251545] hover:bg-[#341C63] border border-rose-500/30 text-left cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-bold text-rose-400 block",
											children: "Comment/Like"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[9.5px] text-zinc-400",
											children: "Moment activity"
										})]
									})
								]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-3.5 bg-[#0A0614] border-t border-white/5 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] text-zinc-400",
						children: "Preferences synced to Firestore & FCM Cloud Functions"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "px-4 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition-colors cursor-pointer",
						children: "Done"
					})]
				})
			]
		})
	});
};
export { PushNotificationSettingsModal };

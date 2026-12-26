import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { $ as NOTIFICATION_CATEGORY_META, _ as useApp, et as getCategoryForNotificationType, m as PullToRefresh } from "./index-CcWP2ids.js";
import { i as handleAvatarImgError, o as safeImageSrc, t as DEFAULT_AVATAR_URL } from "./imageHd-D9_FUHqa.js";
import { At as MessageSquare, En as DollarSign, Jn as ChevronRight, K as ShieldCheck, L as SlidersHorizontal, Mt as MessageCircle, Qn as CheckCheck, Rn as Clock, S as TriangleAlert, Wn as CircleCheck, Xn as ChevronDown, Xt as Info, _ as UserPlus, dr as BadgeCheck, k as Swords, on as Gift, or as Bell, p as Users, q as ShieldBan, qn as ChevronUp, tn as Heart, ut as Radio, yr as ArrowLeft } from "./vendor-icons-DBNWhXIh.js";
// src/screens/NotificationsScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var NotificationsScreen = () => {
	const { notifications, markNotificationRead, markAllNotificationsRead, unreadNotificationsCount, navigateBack, notificationPreferences, updateNotificationPreferences, toggleMasterNotifications, setShowPushSettingsModal, setCurrentScreen, setActiveTab, liveStreams, openLiveStream, partyRooms, openPartyRoom, refreshScope, openAdminNotificationDetails, followingUserIds, followerUserIds, realUsers, toggleFollowUser, openPublicUserProfile } = useApp();
	const scrollContainerRef = (0, import_react.useRef)(null);
	const [followActionBusyId, setFollowActionBusyId] = (0, import_react.useState)(null);
	const [activeFilter, setActiveFilter] = (0, import_react.useState)("all");
	const [showInlineCategories, setShowInlineCategories] = (0, import_react.useState)(notificationPreferences.enabled);
	const getIcon = (type, actionKind) => {
		if (actionKind === "account_blocked" || actionKind === "live_suspended" || actionKind === "party_restricted") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldBan, { className: "w-4 h-4 text-rose-400" });
		if (actionKind === "account_suspended" || actionKind === "admin_warning") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-amber-400" });
		if (actionKind === "account_unblocked" || actionKind === "account_restored" || actionKind === "live_restored" || actionKind === "party_restored") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-400" });
		if (actionKind === "verification_granted" || actionKind === "verification_removed" || actionKind === "verification_updated") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "w-4 h-4 text-sky-400" });
		switch (type) {
			case "account_blocked":
			case "live_restricted":
			case "party_restricted": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldBan, { className: "w-4 h-4 text-rose-400" });
			case "account_suspended":
			case "admin_warning": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-amber-400" });
			case "access_restored": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-400" });
			case "verification": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "w-4 h-4 text-sky-400" });
			case "admin_action":
			case "moderation": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-[#C084FC]" });
			case "live_on": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-4 h-4 text-[#EC4899]" });
			case "party_invite": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-4 h-4 text-[#A855F7]" });
			case "friend_request":
			case "follow": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-4 h-4 text-emerald-400" });
			case "gift": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-4 h-4 text-amber-400" });
			case "message": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-4 h-4 text-cyan-400" });
			case "comment": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-4 h-4 text-violet-300" });
			case "like": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-4 h-4 text-rose-400" });
			case "pk_invite": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-4 h-4 text-fuchsia-400" });
			case "agency": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-emerald-400" });
			case "wallet": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, { className: "w-4 h-4 text-green-400" });
			default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-4 h-4 text-sky-400" });
		}
	};
	const getCategoryIconSmall = (key) => {
		switch (key) {
			case "liveOn": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-3.5 h-3.5" });
			case "partyInvites": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5" });
			case "friendRequests": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3.5 h-3.5" });
			case "gifts": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-3.5 h-3.5" });
			case "messages": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3.5 h-3.5" });
			case "comments": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-3.5 h-3.5" });
			case "likes": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-3.5 h-3.5" });
			case "pkBattles": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-3.5 h-3.5" });
			default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5" });
		}
	};
	const handleToggleMaster = async () => {
		const next = !notificationPreferences.enabled;
		await toggleMasterNotifications(next);
		if (next) setShowInlineCategories(true);
	};
	const handleToggleCategory = async (key) => {
		await updateNotificationPreferences({
			...notificationPreferences,
			enabled: true,
			categories: {
				...notificationPreferences.categories,
				[key]: !notificationPreferences.categories[key]
			},
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		});
	};
	const handleNotificationTap = (n) => {
		if (n.isAdminAction) {
			openAdminNotificationDetails(n);
			return;
		}
		markNotificationRead(n.id);
		if (n.streamId) {
			const matched = liveStreams.find((s) => s.id === n.streamId);
			if (matched) {
				openLiveStream(matched);
				return;
			}
		}
		if (n.roomId) {
			const matchedRoom = partyRooms.find((r) => r.id === n.roomId);
			if (matchedRoom) {
				openPartyRoom(matchedRoom);
				return;
			}
		}
		if (n.screen && n.screen !== "live_stream" && n.screen !== "party_room") {
			setCurrentScreen(n.screen);
			return;
		}
		if (n.tab) {
			setActiveTab(n.tab);
			return;
		}
		switch (n.type) {
			case "live_on":
				setActiveTab("home");
				setCurrentScreen("home");
				break;
			case "party_invite":
			case "pk_invite":
				setActiveTab("party");
				setCurrentScreen("party");
				break;
			case "gift":
			case "wallet":
				setCurrentScreen("wallet");
				break;
			case "message":
			case "friend_request":
			case "follow":
				setActiveTab("chat");
				setCurrentScreen("chat");
				break;
			case "comment":
			case "like":
				setCurrentScreen("moments");
				break;
			case "agency": setCurrentScreen("agency_management");
		}
	};
	const filteredNotifications = notifications.filter((n) => {
		if (activeFilter === "all") return true;
		if (activeFilter === "admin") return Boolean(n.isAdminAction);
		const cat = getCategoryForNotificationType(n.type);
		if (activeFilter === "live_party") return cat === "liveOn" || cat === "partyInvites" || cat === "pkBattles";
		if (activeFilter === "gifts") return cat === "gifts";
		if (activeFilter === "social") return cat === "friendRequests" || cat === "comments" || cat === "likes";
		if (activeFilter === "messages") return cat === "messages";
		if (activeFilter === "system") return cat === "walletAndSystem";
		return true;
	});
	const activeCategoryCount = NOTIFICATION_CATEGORY_META.filter((c) => notificationPreferences.categories[c.key] !== false).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: scrollContainerRef,
		className: "relative w-full h-full min-h-screen pb-24 bg-[#09070F] text-white overflow-y-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PullToRefresh, {
				scrollContainerRef,
				label: "Refreshing notifications...",
				onRefresh: () => refreshScope("notifications")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sticky top-0 z-30 w-full bg-[#09070F]/90 backdrop-blur-md border-b border-[#A855F7]/15 px-4 py-3 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: navigateBack,
						className: "w-8 h-8 rounded-full bg-[#1A1133] flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-base font-bold text-white",
							children: "Notification Center"
						}), unreadNotificationsCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "px-2 py-0.5 rounded-full bg-[#EC4899]/20 text-[#EC4899] text-[10px] font-black border border-[#EC4899]/30",
							children: [unreadNotificationsCount, " new"]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setShowPushSettingsModal(true),
						className: "p-2 rounded-xl bg-[#1A1133] border border-[#A855F7]/30 text-[#C084FC] hover:text-white cursor-pointer",
						title: "Push Notification & FCM Settings",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "w-4 h-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: markAllNotificationsRead,
						className: "flex items-center gap-1 text-xs text-[#C084FC] hover:underline cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Read all" })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl bg-gradient-to-br from-[#190F31] to-[#110922] border border-[#A855F7]/30 overflow-hidden shadow-lg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-2xl bg-gradient-to-br from-[#A855F7] to-[#EC4899] flex items-center justify-center text-white shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-5 h-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-xs font-black text-white",
											children: "Push Notifications"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `text-[9.5px] font-bold px-2 py-0.5 rounded-full uppercase ${notificationPreferences.enabled ? "bg-emerald-500/20 text-emerald-300" : "bg-zinc-700 text-zinc-300"}`,
											children: notificationPreferences.enabled ? `${activeCategoryCount}/9 Active` : "Paused"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-400 truncate",
										children: notificationPreferences.enabled ? "Select below which notifications you want ON or OFF" : "Turn ON to customize Live, Party, Gifts, Social & Chat alerts"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleToggleMaster,
								"aria-label": "Toggle Push Notifications",
								className: `w-12 h-6 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${notificationPreferences.enabled ? "bg-gradient-to-r from-[#A855F7] to-[#EC4899]" : "bg-zinc-700"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-5 h-5 rounded-full bg-white shadow transition-transform ${notificationPreferences.enabled ? "translate-x-6" : "translate-x-0"}` })
							})]
						}), notificationPreferences.enabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowInlineCategories((prev) => !prev),
								className: "w-full px-4 py-2.5 flex items-center justify-between text-[11px] font-bold text-[#C084FC] hover:bg-white/[0.03] cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Customize Alert Categories (Live, Party, Friends, Gifts, Messages, Comments, Likes)" }), showInlineCategories ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-4 h-4 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-4 h-4 shrink-0" })]
							}), showInlineCategories && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-4 pb-4 space-y-2 border-t border-white/5 pt-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
									children: NOTIFICATION_CATEGORY_META.map((cat) => {
										const isOn = notificationPreferences.categories[cat.key] !== false;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											onClick: () => handleToggleCategory(cat.key),
											className: `p-2.5 rounded-2xl border flex items-center justify-between gap-2 cursor-pointer transition-all ${isOn ? "bg-[#1F133A] border-[#A855F7]/35" : "bg-[#120A22] border-white/5 opacity-60"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: `w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${cat.accent}`,
													children: getCategoryIconSmall(cat.key)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[11px] font-bold text-white truncate",
														children: cat.label
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[9.5px] text-zinc-400 truncate",
														children: cat.description
													})]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `w-9 h-5 rounded-full transition-colors p-0.5 shrink-0 ${isOn ? "bg-gradient-to-r from-[#A855F7] to-[#EC4899]" : "bg-zinc-700"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-4 h-4 rounded-full bg-white transition-transform ${isOn ? "translate-x-4" : "translate-x-0"}` })
											})]
										}, cat.key);
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-1 flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-emerald-400 font-medium",
										children: "Saved to Firestore & FCM Cloud Push"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowPushSettingsModal(true),
										className: "text-[10.5px] font-bold text-[#C084FC] hover:underline cursor-pointer",
										children: "Device Token & Test Alerts →"
									})]
								})]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none",
						children: [
							{
								id: "all",
								label: "All"
							},
							{
								id: "admin",
								label: "Official Admin"
							},
							{
								id: "live_party",
								label: "Live & Party"
							},
							{
								id: "gifts",
								label: "Gifts 💎"
							},
							{
								id: "social",
								label: "Friends, Comments & Likes"
							},
							{
								id: "messages",
								label: "Messages"
							},
							{
								id: "system",
								label: "Wallet & Official"
							}
						].map((tab) => {
							const active = activeFilter === tab.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setActiveFilter(tab.id),
								className: `px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap cursor-pointer transition-all ${active ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow" : "bg-[#140C26] text-zinc-400 border border-white/10 hover:text-white"}`,
								children: tab.label
							}, tab.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2.5",
						children: filteredNotifications.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-8 rounded-3xl bg-[#120A22] border border-white/5 text-center space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-8 h-8 text-zinc-500 mx-auto" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-zinc-300",
									children: "No notifications in this category yet"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-zinc-500",
									children: "Official Admin notices, Live broadcasts, party invites, gifts, friend requests, messages, likes and comments appear here in real time."
								})
							]
						}) : filteredNotifications.map((n) => {
							const isAdmin = Boolean(n.isAdminAction);
							const isWarning = n.actionKind === "admin_warning" || n.type === "admin_warning";
							const isRestored = n.type === "access_restored" || n.actionKind === "live_restored" || n.actionKind === "party_restored" || n.actionKind === "account_restored" || n.actionKind === "account_unblocked";
							const isSevere = n.actionKind === "account_blocked" || n.actionKind === "account_suspended" || n.actionKind === "live_suspended" || n.actionKind === "party_restricted";
							const cardStyle = isAdmin ? isSevere ? n.isRead ? "bg-[#1B0D18] border-rose-500/25 opacity-85 hover:opacity-100" : "bg-[#220E1D] border-rose-500/50 shadow-lg shadow-rose-950/30" : isWarning ? n.isRead ? "bg-[#1B140C] border-amber-500/25 opacity-85 hover:opacity-100" : "bg-[#24190D] border-amber-400/50 shadow-lg shadow-amber-950/30" : isRestored ? n.isRead ? "bg-[#0E1B16] border-emerald-500/25 opacity-85 hover:opacity-100" : "bg-[#10241C] border-emerald-400/45 shadow-lg shadow-emerald-950/30" : n.isRead ? "bg-[#141026] border-sky-500/25 opacity-85 hover:opacity-100" : "bg-[#181330] border-sky-400/45 shadow-lg" : n.isRead ? "bg-[#120A22] border-white/5 opacity-75 hover:opacity-100" : "bg-[#180E2E] border-[#A855F7]/35 shadow-md";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								onClick: () => handleNotificationTap(n),
								className: `p-3.5 rounded-2xl border transition-all cursor-pointer ${cardStyle}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3",
									children: [
										safeImageSrc(n.senderAvatar) && !isAdmin ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: safeImageSrc(n.senderAvatar, DEFAULT_AVATAR_URL),
												alt: "",
												referrerPolicy: "no-referrer",
												onError: (e) => handleAvatarImgError(e),
												className: "w-10 h-10 rounded-full object-cover border border-[#A855F7]/40"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#1B1033] border border-white/15 flex items-center justify-center",
												children: getIcon(n.type, n.actionKind)
											})]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isAdmin ? isSevere ? "bg-rose-500/20 border border-rose-400/35" : isWarning ? "bg-amber-500/20 border border-amber-400/35" : isRestored ? "bg-emerald-500/20 border border-emerald-400/35" : "bg-sky-500/20 border border-sky-400/35" : "bg-[#231542]"}`,
											children: getIcon(n.type, n.actionKind)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex-1 min-w-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1.5 min-w-0",
														children: [isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `px-1.5 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider shrink-0 ${isSevere ? "bg-rose-500/25 text-rose-200" : isWarning ? "bg-amber-500/25 text-amber-200" : isRestored ? "bg-emerald-500/25 text-emerald-200" : "bg-sky-500/25 text-sky-200"}`,
															children: isWarning ? "Warning" : "Official Admin"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
															className: "text-xs font-bold text-white truncate",
															children: n.actionTitle || n.title
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] text-zinc-400 shrink-0",
														children: n.timestamp
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-zinc-200 mt-1 leading-snug line-clamp-2",
													children: n.message
												}),
												(n.type === "follow" || n.type === "friend_request") && (() => {
													const senderUid = n.senderId || "";
													const isFollowBackNotif = n.title.toLowerCase().includes("followed you back") || n.message.toLowerCase().includes("mutual");
													const alreadyFollowing = senderUid ? followingUserIds.includes(senderUid) : isFollowBackNotif;
													const followsMe = senderUid ? followerUserIds.includes(senderUid) : true;
													const matchedUser = senderUid ? realUsers.find((u) => u.id === senderUid) : void 0;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "mt-2 flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-white/10",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `px-2 py-0.5 rounded-full text-[10px] font-black border ${isFollowBackNotif || alreadyFollowing && followsMe ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-300" : "bg-[#7928CA]/25 border-[#A855F7]/40 text-purple-200"}`,
															children: isFollowBackNotif || alreadyFollowing && followsMe ? "🤝 Follow Back • Mutual Friends" : "⭐ Followed You"
														}), senderUid && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-1.5",
															children: [matchedUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: (e) => {
																	e.stopPropagation();
																	openPublicUserProfile(matchedUser);
																},
																className: "px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-[10px] font-bold text-zinc-200 cursor-pointer",
																children: "Profile"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: followActionBusyId === senderUid,
																onClick: async (e) => {
																	e.stopPropagation();
																	setFollowActionBusyId(senderUid);
																	try {
																		await toggleFollowUser(matchedUser || {
																			id: senderUid,
																			uniqueId: `AM_${senderUid.slice(0, 6).toUpperCase()}`,
																			username: (n.senderName || "user").toLowerCase().replace(/\s+/g, "_"),
																			displayName: n.senderName || "Alpha User",
																			avatar: n.senderAvatar || "",
																			bio: "",
																			followersCount: 0,
																			followingCount: 0,
																			likesCount: 0,
																			level: 1,
																			xp: 0,
																			nextLevelXp: 100,
																			vipTier: 0,
																			coins: 0,
																			diamonds: 0,
																			isVerified: false
																		});
																	} finally {
																		setFollowActionBusyId(null);
																	}
																},
																className: `px-2.5 py-1 rounded-lg text-[10px] font-black cursor-pointer disabled:opacity-50 ${alreadyFollowing ? "bg-emerald-500/20 border border-emerald-400/35 text-emerald-300" : "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-sm"}`,
																children: alreadyFollowing ? "Mutual ✓" : "Follow Back"
															})]
														})]
													});
												})(),
												isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mt-2 pt-2 border-t border-white/10 space-y-1 text-[10.5px]",
													children: [n.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-zinc-300 truncate",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-zinc-400 font-semibold",
															children: "Reason: "
														}), n.reason]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center justify-between gap-2 text-zinc-400",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "truncate",
																children: ["By ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-zinc-200 font-semibold",
																	children: n.adminLabel || n.adminName || "Alpha Mate Admin"
																})]
															}),
															n.duration && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "inline-flex items-center gap-1 text-amber-300 font-semibold",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3 h-3" }), n.duration]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "inline-flex items-center gap-0.5 text-[#C084FC] font-bold ml-auto",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Full Details" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3 h-3" })]
															})
														]
													})]
												})
											]
										}),
										!n.isRead && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-[#EC4899] shrink-0 mt-1.5" })
									]
								})
							}, n.id);
						})
					})
				]
			})
		]
	});
};
export { NotificationsScreen };

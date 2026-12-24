import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { A as markChatMessageRead, B as subscribeToMyChatRequests, C as deleteChatMessage, D as getLocalChatClearedAt, E as getFriendlyChatErrorMessage, F as searchFirebaseUsers, H as subscribeToMyGroupInvites, I as sendChatMessage, L as sendChatRequest, M as removeConversationForMe, N as reportInappropriateChatVideo, O as getMessagingBanRecord, P as respondToGroupInvite, R as setChatPresence, S as createGroupChat, T as editChatMessage, U as subscribeToMySentChatRequests, V as subscribeToMyChats, W as uploadChatMedia, _ as useApp, b as buildDirectChatId, h as RefreshScopeButton, j as rejectOrBlockChatRequest, k as markChatAsRead, m as PullToRefresh, q as fetchUsersByIds, v as acceptChatRequest, w as detectInappropriateVideoContent, x as clearChatForMe, y as applyAutomatic24HourBan, z as subscribeToChatMessages } from "./index-CVvnlJa1.js";
import { d as auth } from "./firebase-DlDK1w4m.js";
import { a as isValidAvatarUrl, i as handleAvatarImgError, o as safeImageSrc } from "./imageHd-D9_FUHqa.js";
import { F as Smile, Gt as Link, J as ShieldAlert, K as ShieldCheck, M as Square, Mt as MessageCircle, Ot as Mic, Qn as CheckCheck, Qt as Image, Rn as Clock, Zn as Check, _ as UserPlus, _n as FilePlay, at as RotateCcw, d as Video, et as Send, gt as PhoneCall, ht as Phone, ot as Reply, p as Users, pn as Flag, pt as Plus, r as X, tr as Camera, tt as Search, u as Volume2, ur as Ban, v as UserCheck, vr as ArrowLeft, vt as Pencil, w as Trash2, wn as EllipsisVertical, xn as Eye } from "./vendor-icons-B3JCwiKM.js";
import { n as splitTextWithMentions, r as EmojiPickerPopover, t as applyChatAutoCorrect } from "./chatTextHelper-Deo9pfGB.js";
import { a as GEMINI_ASSISTANT_PUBLIC_ID, f as requestGeminiChat, i as GEMINI_ASSISTANT_NAME, m as saveInboxBotHistory, n as GEMINI_ASSISTANT_CONVERSATION_ID, o as GEMINI_ASSISTANT_USER_ID, r as GEMINI_ASSISTANT_HANDLE, s as clearInboxBotHistory, t as GEMINI_ASSISTANT_AVATAR, u as loadInboxBotHistory } from "./geminiChatService-7okxSZpW.js";
// src/screens/ChatScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function isVideoAttachment(msg) {
	if (msg.kind === "video") return true;
	const url = (msg.imageUrl || "").toLowerCase();
	if (!url) return false;
	if (url.startsWith("data:video")) return true;
	return /\.(mp4|webm|mov|m4v|3gp|mkv)(\?|&|$)/i.test(url);
}
function isAudioAttachment(msg) {
	if (msg.kind === "audio") return true;
	const url = (msg.imageUrl || "").toLowerCase();
	if (!url) return false;
	if (url.startsWith("data:audio")) return true;
	return /\.(mp3|wav|ogg|m4a|aac|opus)(\?|&|$)/i.test(url) || url.includes("voice_note_") && url.includes(".webm");
}
function formatVoiceDuration(totalSeconds) {
	return `${Math.floor(totalSeconds / 60)}:${(totalSeconds % 60).toString().padStart(2, "0")}`;
}
function formatBanRemaining(bannedUntilMs) {
	const remainingMs = Math.max(0, bannedUntilMs - Date.now());
	const totalMins = Math.ceil(remainingMs / 6e4);
	const hrs = Math.floor(totalMins / 60);
	const mins = totalMins % 60;
	if (hrs > 0) return `${hrs}h ${mins}m`;
	return `${mins}m`;
}
var FALLBACK_AVATAR = "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7928CA"/><stop offset="100%" stop-color="#EC4899"/></linearGradient></defs><rect width="96" height="96" rx="48" fill="url(#g)"/><circle cx="48" cy="36" r="16" fill="rgba(255,255,255,0.9)"/><path d="M20 82c4-15 16-24 28-24s24 9 28 24" fill="rgba(255,255,255,0.9)"/></svg>`);
function mapPendingMessagesToLocal(rawPending, fallbackText, senderId, senderName, senderAvatar, isMe) {
	if (Array.isArray(rawPending) && rawPending.length > 0) return rawPending.map((pm, idx) => ({
		id: pm.id || `pending_${idx}`,
		senderId: pm.senderId || senderId,
		senderName,
		senderAvatar: senderAvatar || FALLBACK_AVATAR,
		text: pm.text || "",
		imageUrl: pm.mediaUrl || void 0,
		timestamp: pm.createdAtMs ? new Date(pm.createdAtMs).toLocaleTimeString([], {
			hour: "2-digit",
			minute: "2-digit"
		}) : "Just now",
		isRead: false,
		isMe,
		pendingApproval: true
	}));
	if (!fallbackText) return [];
	return [{
		id: `pending_first_${senderId}`,
		senderId,
		senderName,
		senderAvatar: senderAvatar || FALLBACK_AVATAR,
		text: fallbackText,
		timestamp: "Just now",
		isRead: false,
		isMe,
		pendingApproval: true
	}];
}
var ChatScreen = () => {
	const { conversations, activeConversation, openConversation, sendMessage, currentUser, realUsers, registeredUsers, followingUserIds, followerUserIds, toggleFollowUser, openPublicUserProfile, sendNotificationToUser, refreshScope, chatRefreshEpoch, userSyncRefreshEpoch, activePartyRoom, setIsPartyMinimized, setCurrentScreen } = useApp();
	const [toastMsg, setToastMsg] = (0, import_react.useState)(null);
	const showToast = (msg) => {
		setToastMsg(msg);
		window.setTimeout(() => setToastMsg((curr) => curr === msg ? null : curr), 3200);
	};
	const [tab, setTab] = (0, import_react.useState)("chats");
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [query, setQuery] = (0, import_react.useState)("");
	const [newModalQuery, setNewModalQuery] = (0, import_react.useState)("");
	const [showSearch, setShowSearch] = (0, import_react.useState)(false);
	const [requests, setRequests] = (0, import_react.useState)([]);
	const [sentRequests, setSentRequests] = (0, import_react.useState)([]);
	const [optimisticSentByPartner, setOptimisticSentByPartner] = (0, import_react.useState)({});
	const [sendingRequest, setSendingRequest] = (0, import_react.useState)(false);
	const [approvingRequestId, setApprovingRequestId] = (0, import_react.useState)(null);
	const [showNew, setShowNew] = (0, import_react.useState)(false);
	const [showGroup, setShowGroup] = (0, import_react.useState)(false);
	const [groupName, setGroupName] = (0, import_react.useState)("");
	const [selectedMembers, setSelectedMembers] = (0, import_react.useState)([]);
	const [draft, setDraft] = (0, import_react.useState)("");
	const [showEmoji, setShowEmoji] = (0, import_react.useState)(false);
	const [menuMessage, setMenuMessage] = (0, import_react.useState)(null);
	const [replyTo, setReplyTo] = (0, import_react.useState)(null);
	const [editMessage, setEditMessage] = (0, import_react.useState)(null);
	const [showAttach, setShowAttach] = (0, import_react.useState)(false);
	const [callState, setCallState] = (0, import_react.useState)("idle");
	const [localGroups, setLocalGroups] = (0, import_react.useState)([]);
	const [conversationAction, setConversationAction] = (0, import_react.useState)(null);
	const [confirmingRemoveConv, setConfirmingRemoveConv] = (0, import_react.useState)(false);
	const [removingConv, setRemovingConv] = (0, import_react.useState)(false);
	const conversationPressTimer = (0, import_react.useRef)(null);
	const [firebaseChats, setFirebaseChats] = (0, import_react.useState)([]);
	const [firebaseMessages, setFirebaseMessages] = (0, import_react.useState)([]);
	const [foundUsers, setFoundUsers] = (0, import_react.useState)([]);
	const [userSearchLoading, setUserSearchLoading] = (0, import_react.useState)(false);
	const [groupInvites, setGroupInvites] = (0, import_react.useState)([]);
	const [geminiInboxMessages, setGeminiInboxMessages] = (0, import_react.useState)(() => loadInboxBotHistory(currentUser.id));
	const [geminiReplying, setGeminiReplying] = (0, import_react.useState)(false);
	const [geminiWelcoming, setGeminiWelcoming] = (0, import_react.useState)(false);
	const [geminiError, setGeminiError] = (0, import_react.useState)(null);
	const [clearedAtByChat, setClearedAtByChat] = (0, import_react.useState)({});
	const [hiddenMessageIds, setHiddenMessageIds] = (0, import_react.useState)({});
	const [isRecordingVoice, setIsRecordingVoice] = (0, import_react.useState)(false);
	const [voiceRecordSec, setVoiceRecordSec] = (0, import_react.useState)(0);
	const [isSendingVoice, setIsSendingVoice] = (0, import_react.useState)(false);
	const [myBanRecord, setMyBanRecord] = (0, import_react.useState)(() => getMessagingBanRecord(currentUser.id));
	const [banTick, setBanTick] = (0, import_react.useState)(0);
	const fileRef = (0, import_react.useRef)(null);
	const cameraRef = (0, import_react.useRef)(null);
	const videoRef = (0, import_react.useRef)(null);
	const chatEndRef = (0, import_react.useRef)(null);
	const messagesScrollRef = (0, import_react.useRef)(null);
	const messageInputRef = (0, import_react.useRef)(null);
	const geminiWelcomedUserRef = (0, import_react.useRef)(null);
	const geminiLastFailedPromptRef = (0, import_react.useRef)(null);
	const mediaRecorderRef = (0, import_react.useRef)(null);
	const voiceChunksRef = (0, import_react.useRef)([]);
	const voiceTimerRef = (0, import_react.useRef)(null);
	const voiceStreamRef = (0, import_react.useRef)(null);
	const voiceCancelledRef = (0, import_react.useRef)(false);
	const voiceDurationRef = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		setMyBanRecord(getMessagingBanRecord(currentUser.id));
		const interval = window.setInterval(() => {
			setMyBanRecord(getMessagingBanRecord(currentUser.id));
			setBanTick((t) => t + 1);
		}, 3e4);
		return () => window.clearInterval(interval);
	}, [currentUser.id]);
	(0, import_react.useEffect)(() => {
		return () => {
			if (voiceTimerRef.current) window.clearInterval(voiceTimerRef.current);
			if (voiceStreamRef.current) voiceStreamRef.current.getTracks().forEach((t) => t.stop());
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const stored = loadInboxBotHistory(currentUser.id);
		setGeminiInboxMessages(stored);
		setGeminiError(null);
	}, [currentUser.id]);
	(0, import_react.useEffect)(() => {}, [
		currentUser.id,
		currentUser.displayName,
		currentUser.vipTier,
		geminiInboxMessages.length
	]);
	const [hydratedUsersById, setHydratedUsersById] = (0, import_react.useState)({});
	const directoryUsers = (0, import_react.useMemo)(() => (realUsers.length > 0 ? realUsers : registeredUsers).filter((u) => u.id && u.id !== currentUser.id), [
		realUsers,
		registeredUsers,
		currentUser.id
	]);
	const directoryUsersById = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		directoryUsers.forEach((u) => {
			if (u?.id) map.set(u.id, u);
		});
		if (currentUser?.id) map.set(currentUser.id, currentUser);
		return map;
	}, [directoryUsers, currentUser]);
	(0, import_react.useEffect)(() => {
		const ids = /* @__PURE__ */ new Set();
		firebaseChats.forEach((c) => {
			if (c.user?.id) ids.add(c.user.id);
			c.groupMembers?.forEach((m) => {
				if (m?.id) ids.add(m.id);
			});
		});
		requests.forEach((r) => {
			if (r.user?.id) ids.add(r.user.id);
		});
		sentRequests.forEach((r) => {
			if (r.user?.id) ids.add(r.user.id);
		});
		conversations.forEach((c) => {
			if (c.user?.id) ids.add(c.user.id);
		});
		if (activeConversation?.user?.id) ids.add(activeConversation.user.id);
		const missing = Array.from(ids).filter((id) => id && id !== currentUser.id && id !== "alpha_mate_gemini_ai" && !directoryUsersById.has(id) && !hydratedUsersById[id]);
		if (missing.length === 0) return;
		let cancelled = false;
		fetchUsersByIds(missing).then((fetched) => {
			if (cancelled || fetched.length === 0) return;
			setHydratedUsersById((prev) => {
				const next = { ...prev };
				fetched.forEach((u) => {
					if (u?.id) next[u.id] = u;
				});
				return next;
			});
		}).catch(() => {});
		return () => {
			cancelled = true;
		};
	}, [
		firebaseChats,
		requests,
		sentRequests,
		conversations,
		activeConversation?.user?.id,
		currentUser.id,
		directoryUsersById,
		hydratedUsersById
	]);
	const resolveUserAvatar = (userId, storedAvatar) => {
		if (userId === "alpha_mate_gemini_ai") return safeImageSrc("data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%3E%0A%20%20%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%20%20%3ClinearGradient%20id%3D%22amAiBg%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%234F46E5%22%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2252%25%22%20stop-color%3D%22%237C3AED%22%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23DB2777%22%2F%3E%0A%20%20%20%20%20%20%20%20%3C%2FlinearGradient%3E%0A%20%20%20%20%20%20%3C%2Fdefs%3E%0A%20%20%20%20%20%20%3Crect%20width%3D%2296%22%20height%3D%2296%22%20rx%3D%2248%22%20fill%3D%22url(%23amAiBg)%22%2F%3E%0A%20%20%20%20%20%20%3Ccircle%20cx%3D%2248%22%20cy%3D%2248%22%20r%3D%2234%22%20fill%3D%22none%22%20stroke%3D%22rgba(255%2C255%2C255%2C0.22)%22%20stroke-width%3D%222.5%22%2F%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M48%2022L69%2066H58.5L53.8%2055.5H42.2L37.5%2066H27L48%2022ZM45.2%2047.5H50.8L48%2040.8L45.2%2047.5Z%22%20fill%3D%22%23FFFFFF%22%2F%3E%0A%20%20%20%20%3C%2Fsvg%3E", FALLBACK_AVATAR) || FALLBACK_AVATAR;
		const liveAvatar = (userId ? directoryUsersById.get(userId) || hydratedUsersById[userId] : void 0)?.avatar;
		if (liveAvatar && isValidAvatarUrl(liveAvatar) && liveAvatar !== "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") return liveAvatar;
		if (storedAvatar && isValidAvatarUrl(storedAvatar)) return storedAvatar;
		if (liveAvatar && isValidAvatarUrl(liveAvatar)) return liveAvatar;
		return FALLBACK_AVATAR;
	};
	(0, import_react.useEffect)(() => {
		if (!auth.currentUser?.uid || auth.currentUser.uid !== currentUser.id) return;
		let unsubscribeRequests;
		let unsubscribeSentRequests;
		let unsubscribeChats;
		let unsubscribeGroupInvites;
		try {
			unsubscribeRequests = subscribeToMyChatRequests((items) => setRequests(items.map((item) => {
				const senderId = item.sender?.id || item.senderId || "";
				const senderName = item.sender?.displayName || "Alpha Mate User";
				const senderAvatar = safeImageSrc(item.sender?.avatar, FALLBACK_AVATAR) || FALLBACK_AVATAR;
				const latestMsg = item.lastMessage || item.firstMessage || "";
				return {
					id: item.id,
					senderId,
					recipientId: item.recipientId || currentUser.id,
					user: {
						id: senderId,
						uniqueId: item.sender?.uniqueId || "",
						displayName: senderName,
						username: item.sender?.username || "",
						avatar: senderAvatar,
						followersCount: 0,
						followingCount: 0,
						likesCount: 0,
						level: 1,
						xp: 0,
						nextLevelXp: 1e3,
						vipTier: 0,
						coins: 0,
						diamonds: 0
					},
					message: latestMsg,
					time: item.updatedAt?.toDate?.()?.toLocaleTimeString?.([], {
						hour: "2-digit",
						minute: "2-digit"
					}) || item.createdAt?.toDate?.()?.toLocaleTimeString?.([], {
						hour: "2-digit",
						minute: "2-digit"
					}) || "Just now",
					messages: mapPendingMessagesToLocal(item.pendingMessages, item.firstMessage || "", senderId, senderName, senderAvatar, false)
				};
			})));
			unsubscribeSentRequests = subscribeToMySentChatRequests((items) => setSentRequests(items.map((item) => {
				const recipientId = item.recipient?.id || item.recipientId || "";
				const recipientName = item.recipient?.displayName || "Alpha Mate User";
				const recipientAvatar = safeImageSrc(item.recipient?.avatar, FALLBACK_AVATAR) || FALLBACK_AVATAR;
				const latestMsg = item.lastMessage || item.firstMessage || "";
				return {
					id: item.id,
					senderId: currentUser.id,
					recipientId,
					user: {
						id: recipientId,
						uniqueId: item.recipient?.uniqueId || "",
						displayName: recipientName,
						username: item.recipient?.username || "",
						avatar: recipientAvatar,
						followersCount: 0,
						followingCount: 0,
						likesCount: 0,
						level: 1,
						xp: 0,
						nextLevelXp: 1e3,
						vipTier: 0,
						coins: 0,
						diamonds: 0
					},
					message: latestMsg,
					time: item.updatedAt?.toDate?.()?.toLocaleTimeString?.([], {
						hour: "2-digit",
						minute: "2-digit"
					}) || item.createdAt?.toDate?.()?.toLocaleTimeString?.([], {
						hour: "2-digit",
						minute: "2-digit"
					}) || "Just now",
					messages: mapPendingMessagesToLocal(item.pendingMessages, item.firstMessage || "", currentUser.id, currentUser.displayName, currentUser.avatar, true)
				};
			})));
			unsubscribeChats = subscribeToMyChats((items) => {
				setClearedAtByChat((prev) => {
					const next = { ...prev };
					items.forEach((item) => {
						const clearedAt = Number(item.clearedAtBy?.[currentUser.id] || 0);
						if (clearedAt > 0) next[item.id] = Math.max(next[item.id] || 0, clearedAt);
					});
					return next;
				});
				setFirebaseChats(items.filter((item) => !(item.hiddenFor || []).includes(currentUser.id)).map((item) => {
					const otherId = (item.participantIds || []).find((id) => id !== currentUser.id);
					const profile = item.participantProfiles?.[otherId] || {};
					const directoryFallback = directoryUsers.find((u) => u.id === otherId);
					const isGroup = item.type === "group";
					return {
						id: item.id,
						inviteStatus: item.memberStatus?.[currentUser.id],
						requestStatus: "connected",
						user: {
							id: otherId || currentUser.id,
							uniqueId: profile.uniqueId || directoryFallback?.uniqueId || "",
							displayName: profile.displayName || directoryFallback?.displayName || "Alpha Mate User",
							username: profile.username || directoryFallback?.username || "",
							avatar: safeImageSrc(directoryFallback?.avatar) || safeImageSrc(profile.avatar) || FALLBACK_AVATAR,
							followersCount: directoryFallback?.followersCount || 0,
							followingCount: directoryFallback?.followingCount || 0,
							likesCount: directoryFallback?.likesCount || 0,
							level: directoryFallback?.level || 1,
							xp: 0,
							nextLevelXp: 1e3,
							vipTier: directoryFallback?.vipTier || 0,
							coins: 0,
							diamonds: 0
						},
						groupName: item.groupName,
						isGroup,
						groupMembers: Object.entries(item.participantProfiles || {}).map(([id, value]) => ({
							id,
							...value
						})),
						lastMessage: item.lastMessage || "",
						lastTimestamp: item.updatedAt?.toDate?.()?.toLocaleTimeString?.([], {
							hour: "2-digit",
							minute: "2-digit"
						}) || "Just now",
						unreadCount: Number(item.unreadBy?.[currentUser.id] || 0),
						messages: []
					};
				}));
			});
			unsubscribeGroupInvites = subscribeToMyGroupInvites(setGroupInvites);
			setChatPresence(true).catch(() => {});
		} catch (error) {
			console.warn("Chat listener unavailable:", error);
		}
		const handleOffline = () => setChatPresence(false).catch(() => {});
		window.addEventListener("pagehide", handleOffline);
		return () => {
			unsubscribeRequests?.();
			unsubscribeSentRequests?.();
			unsubscribeChats?.();
			unsubscribeGroupInvites?.();
			window.removeEventListener("pagehide", handleOffline);
			setChatPresence(false).catch(() => {});
		};
	}, [currentUser.id, chatRefreshEpoch]);
	(0, import_react.useEffect)(() => {
		setOptimisticSentByPartner((prev) => {
			const next = { ...prev };
			let changed = false;
			Object.keys(next).forEach((partnerId) => {
				const isNowConnected = firebaseChats.some((c) => !c.isGroup && c.user?.id === partnerId);
				const remotePending = sentRequests.find((r) => r.recipientId === partnerId);
				if (isNowConnected || remotePending && remotePending.messages.length >= next[partnerId].length) {
					delete next[partnerId];
					changed = true;
				}
			});
			return changed ? next : prev;
		});
	}, [firebaseChats, sentRequests]);
	const isGeminiConversation = activeConversation?.id === GEMINI_ASSISTANT_CONVERSATION_ID;
	const approvedActiveChat = (0, import_react.useMemo)(() => {
		if (!activeConversation || isGeminiConversation) return void 0;
		if (activeConversation.isGroup) return firebaseChats.find((c) => c.id === activeConversation.id);
		const partnerId = activeConversation.user?.id;
		return firebaseChats.find((c) => c.id === activeConversation.id || !c.isGroup && partnerId && c.user?.id === partnerId);
	}, [
		activeConversation,
		isGeminiConversation,
		firebaseChats
	]);
	const effectiveApprovedChatId = approvedActiveChat?.id || null;
	const isApprovedFirestoreChat = Boolean(effectiveApprovedChatId);
	const activeIncomingRequest = (0, import_react.useMemo)(() => {
		if (!activeConversation || activeConversation.isGroup || isApprovedFirestoreChat || isGeminiConversation) return void 0;
		const partnerId = activeConversation.user?.id;
		if (!partnerId) return void 0;
		return requests.find((r) => r.user.id === partnerId || r.senderId === partnerId);
	}, [
		activeConversation,
		isApprovedFirestoreChat,
		isGeminiConversation,
		requests
	]);
	const activeOutgoingRequest = (0, import_react.useMemo)(() => {
		if (!activeConversation || activeConversation.isGroup || isApprovedFirestoreChat || isGeminiConversation) return void 0;
		const partnerId = activeConversation.user?.id;
		if (!partnerId) return void 0;
		return sentRequests.find((r) => r.recipientId === partnerId || r.user.id === partnerId);
	}, [
		activeConversation,
		isApprovedFirestoreChat,
		isGeminiConversation,
		sentRequests
	]);
	(0, import_react.useEffect)(() => {
		if (!effectiveApprovedChatId || !auth.currentUser || auth.currentUser.uid !== currentUser.id) {
			setFirebaseMessages([]);
			return;
		}
		markChatAsRead(effectiveApprovedChatId).catch(() => {});
		return subscribeToChatMessages(effectiveApprovedChatId, (items) => {
			items.forEach((m) => {
				if (m.senderId !== currentUser.id && !(m.readBy || []).includes(currentUser.id)) markChatMessageRead(effectiveApprovedChatId, m.id).catch(() => {});
			});
			setFirebaseMessages(items.filter((m) => !(m.deletedFor || []).includes(currentUser.id)).map((m) => ({
				id: m.id,
				senderId: m.senderId,
				senderName: m.senderId === currentUser.id ? currentUser.displayName : activeConversation?.user?.displayName || "Member",
				senderAvatar: m.senderId === currentUser.id ? currentUser.avatar || FALLBACK_AVATAR : activeConversation?.user?.avatar || FALLBACK_AVATAR,
				text: m.deletedForEveryone ? "This message was deleted" : m.text || "",
				imageUrl: m.deletedForEveryone ? void 0 : m.mediaUrl || void 0,
				kind: m.mediaType || void 0,
				deletedForEveryone: !!m.deletedForEveryone,
				createdAtMs: m.createdAt?.toMillis?.() || Number(m.createdAtMs || 0),
				timestamp: m.createdAt?.toDate?.()?.toLocaleTimeString?.([], {
					hour: "2-digit",
					minute: "2-digit"
				}) || "Just now",
				isRead: (m.readBy || []).length > 1,
				isMe: m.senderId === currentUser.id,
				edited: !!m.edited,
				replyTo: m.replyTo
			})));
		});
	}, [
		effectiveApprovedChatId,
		activeConversation?.user?.displayName,
		activeConversation?.user?.avatar,
		currentUser.id,
		chatRefreshEpoch
	]);
	(0, import_react.useEffect)(() => {
		if (!activeConversation?.id) return;
		const focusTimer = window.setTimeout(() => {
			messageInputRef.current?.focus();
		}, 80);
		return () => window.clearTimeout(focusTimer);
	}, [activeConversation?.id]);
	const activeDisplayedMessages = (0, import_react.useMemo)(() => {
		if (!activeConversation) return [];
		if (isGeminiConversation) return geminiInboxMessages.map((m) => ({
			id: m.id,
			senderId: m.role === "user" ? currentUser.id : GEMINI_ASSISTANT_USER_ID,
			senderName: m.role === "user" ? currentUser.displayName : GEMINI_ASSISTANT_NAME,
			senderAvatar: m.role === "user" ? currentUser.avatar || FALLBACK_AVATAR : GEMINI_ASSISTANT_AVATAR,
			text: m.text,
			timestamp: m.timestamp,
			isRead: true,
			isMe: m.role === "user"
		}));
		let rawList;
		if (isApprovedFirestoreChat) rawList = firebaseMessages;
		else {
			const partnerId = activeConversation.user?.id || "";
			if (activeIncomingRequest) rawList = activeIncomingRequest.messages;
			else {
				const remoteOutgoing = activeOutgoingRequest?.messages || [];
				const localOptimistic = partnerId ? optimisticSentByPartner[partnerId] || [] : [];
				if (remoteOutgoing.length > 0 || localOptimistic.length > 0) {
					const seenTexts = new Set(remoteOutgoing.map((m) => `${m.text}_${m.imageUrl || ""}`));
					const unsyncedOptimistic = localOptimistic.filter((m) => !seenTexts.has(`${m.text}_${m.imageUrl || ""}`));
					rawList = [...remoteOutgoing, ...unsyncedOptimistic];
				} else rawList = activeConversation.messages || [];
			}
		}
		const activeChatKey = effectiveApprovedChatId || activeConversation.id;
		const localClearTs = Math.max(clearedAtByChat[activeChatKey] || 0, getLocalChatClearedAt(activeChatKey, currentUser.id));
		return rawList.filter((m) => {
			if (hiddenMessageIds[m.id]) return false;
			if (localClearTs > 0) {
				const msgMs = Number(m.createdAtMs || 0);
				if (msgMs === 0 || msgMs <= localClearTs) return false;
			}
			return true;
		});
	}, [
		activeConversation,
		isGeminiConversation,
		geminiInboxMessages,
		currentUser.id,
		currentUser.displayName,
		currentUser.avatar,
		isApprovedFirestoreChat,
		effectiveApprovedChatId,
		firebaseMessages,
		activeIncomingRequest,
		activeOutgoingRequest,
		optimisticSentByPartner,
		clearedAtByChat,
		hiddenMessageIds
	]);
	(0, import_react.useEffect)(() => {
		chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [
		activeDisplayedMessages.length,
		activeConversation?.id,
		geminiReplying
	]);
	const geminiAssistantConversation = (0, import_react.useMemo)(() => {
		const latest = geminiInboxMessages[geminiInboxMessages.length - 1];
		return {
			id: GEMINI_ASSISTANT_CONVERSATION_ID,
			user: {
				id: GEMINI_ASSISTANT_USER_ID,
				uniqueId: GEMINI_ASSISTANT_PUBLIC_ID,
				username: GEMINI_ASSISTANT_HANDLE,
				displayName: GEMINI_ASSISTANT_NAME,
				avatar: GEMINI_ASSISTANT_AVATAR,
				bio: "Built-in Alpha Mate Gemini Assistant",
				followersCount: 0,
				followingCount: 0,
				likesCount: 0,
				level: 99,
				xp: 0,
				nextLevelXp: 1e3,
				vipTier: 0,
				coins: 0,
				diamonds: 0,
				isVerified: true
			},
			lastMessage: latest?.text || (geminiWelcoming ? "Preparing your welcome..." : "Ask anything · Multi-turn Gemini chat"),
			lastTimestamp: latest?.timestamp || "Now",
			unreadCount: 0,
			isGroup: false,
			requestStatus: "connected",
			messages: []
		};
	}, [geminiInboxMessages, geminiWelcoming]);
	const outgoingPendingConversations = (0, import_react.useMemo)(() => {
		return sentRequests.filter((req) => !firebaseChats.some((c) => !c.isGroup && c.user?.id === req.recipientId)).map((req) => ({
			id: buildDirectChatId(currentUser.id, req.recipientId),
			user: req.user,
			lastMessage: `⏳ Request sent: ${req.message}`,
			lastTimestamp: req.time,
			unreadCount: 0,
			isGroup: false,
			requestStatus: "outgoing_pending",
			requestId: req.id,
			messages: req.messages
		}));
	}, [
		sentRequests,
		firebaseChats,
		currentUser.id
	]);
	const allConversations = (0, import_react.useMemo)(() => [
		...[],
		...firebaseChats,
		...outgoingPendingConversations,
		...localGroups.filter((g) => !firebaseChats.some((f) => f.id === g.id)),
		...conversations.filter((c) => c.id !== "gemini_assistant_inbox" && !firebaseChats.some((f) => f.id === c.id || !f.isGroup && !c.isGroup && f.user?.id === c.user?.id) && !outgoingPendingConversations.some((p) => p.user?.id === c.user?.id))
	], [
		geminiAssistantConversation,
		firebaseChats,
		outgoingPendingConversations,
		localGroups,
		conversations
	]);
	const filtered = allConversations.filter((c) => {
		if (filter === "direct" && c.isGroup) return false;
		if (filter === "groups" && !c.isGroup) return false;
		const name = c.isGroup ? c.groupName : c.user?.displayName;
		const uname = c.user?.username || "";
		const uid = c.user?.uniqueId || "";
		const q = query.trim().toLowerCase();
		return !q || (name || "").toLowerCase().includes(q) || uname.toLowerCase().includes(q) || uid.toLowerCase().includes(q);
	});
	const activeUserSearchTerm = showNew ? newModalQuery : query;
	const shouldRunUserSearch = showSearch || showNew;
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		if (!shouldRunUserSearch || !auth.currentUser?.uid || auth.currentUser.uid !== currentUser.id) {
			setFoundUsers([]);
			setUserSearchLoading(false);
			return;
		}
		const term = activeUserSearchTerm.trim().toLowerCase().replace(/^@/, "");
		const localHits = directoryUsers.filter((u) => !term || u.displayName.toLowerCase().includes(term) || (u.username || "").toLowerCase().includes(term) || (u.uniqueId || "").toLowerCase().includes(term) || u.id.toLowerCase().includes(term));
		setFoundUsers(localHits.slice(0, 30));
		if (!term && directoryUsers.length > 0 && userSyncRefreshEpoch === 0) {
			setUserSearchLoading(false);
			return;
		}
		setUserSearchLoading(true);
		const timer = window.setTimeout(() => {
			searchFirebaseUsers(activeUserSearchTerm, currentUser.id, 30).then((items) => {
				if (!cancelled) {
					const mapped = items.map((item) => ({
						...item,
						uniqueId: item.uniqueId || "",
						username: item.username || "",
						avatar: item.avatar || FALLBACK_AVATAR,
						level: item.level || 1,
						vipTier: item.vipTier || 0
					}));
					setFoundUsers(mapped.length > 0 ? mapped : localHits.slice(0, 30));
				}
			}).catch(() => {
				if (!cancelled) setFoundUsers(localHits.slice(0, 30));
			}).finally(() => {
				if (!cancelled) setUserSearchLoading(false);
			});
		}, term ? 200 : 0);
		return () => {
			cancelled = true;
			window.clearTimeout(timer);
		};
	}, [
		activeUserSearchTerm,
		shouldRunUserSearch,
		currentUser.id,
		directoryUsers,
		userSyncRefreshEpoch
	]);
	const openUser = (user) => {
		if (!user?.id || user.id === currentUser.id) return;
		const normalizedUser = {
			...user,
			displayName: user.displayName || "Alpha Mate User",
			username: user.username || "",
			uniqueId: user.uniqueId || "",
			avatar: user.avatar || FALLBACK_AVATAR
		};
		const existingApprovedOrPending = allConversations.find((c) => !c.isGroup && c.user?.id === normalizedUser.id);
		if (existingApprovedOrPending) openConversation({
			...existingApprovedOrPending,
			user: {
				...existingApprovedOrPending.user,
				displayName: normalizedUser.displayName || existingApprovedOrPending.user.displayName,
				username: normalizedUser.username || existingApprovedOrPending.user.username,
				uniqueId: normalizedUser.uniqueId || existingApprovedOrPending.user.uniqueId,
				avatar: normalizedUser.avatar || existingApprovedOrPending.user.avatar
			}
		});
		else {
			const incoming = requests.find((r) => r.user.id === normalizedUser.id || r.senderId === normalizedUser.id);
			const conv = {
				id: auth.currentUser?.uid === currentUser.id ? buildDirectChatId(currentUser.id, normalizedUser.id) : `conv_${normalizedUser.id}`,
				user: normalizedUser,
				lastMessage: incoming ? incoming.message : "Selected for chat",
				lastTimestamp: incoming ? incoming.time : "Just now",
				unreadCount: 0,
				isGroup: false,
				requestStatus: incoming ? "incoming_pending" : "new_request",
				requestId: incoming?.id,
				messages: incoming ? incoming.messages : []
			};
			openConversation(conv);
		}
		setShowNew(false);
		setShowSearch(false);
		setQuery("");
		setNewModalQuery("");
	};
	const acceptRequest = async (r) => {
		if (approvingRequestId === r.id) return;
		setApprovingRequestId(r.id);
		try {
			if (auth.currentUser?.uid === currentUser.id) {
				const chatId = await acceptChatRequest(r.id);
				sendNotificationToUser({
					recipientId: r.user.id,
					type: "friend_request",
					category: "friendRequests",
					title: `✅ ${currentUser.displayName} approved your chat request`,
					message: `You are now connected! Tap to chat in real time.`,
					screen: "chat",
					chatId
				}).catch(() => {});
				const conv = {
					id: chatId,
					user: r.user,
					lastMessage: r.message,
					lastTimestamp: "Just now",
					unreadCount: 0,
					isGroup: false,
					requestStatus: "connected",
					messages: []
				};
				setRequests((prev) => prev.filter((x) => x.id !== r.id));
				openConversation(conv);
				showToast(`Chat approved with ${r.user.displayName}!`);
			}
		} catch (error) {
			showToast(getFriendlyChatErrorMessage(error, "Could not approve request."));
		} finally {
			setApprovingRequestId(null);
		}
	};
	const handleDeclineOrBlockRequest = async (r, block) => {
		try {
			if (auth.currentUser?.uid === currentUser.id) await rejectOrBlockChatRequest(r.id, block);
			setRequests((prev) => prev.filter((x) => x.id !== r.id));
			if (activeConversation?.user?.id === r.user.id) openConversation(null);
			showToast(block ? "User blocked." : "Chat request declined.");
		} catch (error) {
			showToast(getFriendlyChatErrorMessage(error, "Unable to update request."));
		}
	};
	const dispatchMessageNotifications = (messagePreview, targetChatId, isRequest = false) => {
		if (!activeConversation) return;
		if (activeConversation.isGroup && activeConversation.groupMembers?.length) activeConversation.groupMembers.forEach((member) => {
			if (member.id && member.id !== currentUser.id) sendNotificationToUser({
				recipientId: member.id,
				type: "message",
				category: "messages",
				title: `💬 ${activeConversation.groupName || "Group Chat"}: ${currentUser.displayName}`,
				message: messagePreview.slice(0, 140),
				screen: "chat",
				chatId: targetChatId || activeConversation.id
			}).catch(() => {});
		});
		else if (activeConversation.user?.id && activeConversation.user.id !== currentUser.id) sendNotificationToUser({
			recipientId: activeConversation.user.id,
			type: isRequest ? "friend_request" : "message",
			category: isRequest ? "friendRequests" : "messages",
			title: isRequest ? `💌 New message request from ${currentUser.displayName}` : `💬 New message from ${currentUser.displayName}`,
			message: messagePreview.slice(0, 140),
			screen: "chat",
			chatId: targetChatId || activeConversation.id
		}).catch(() => {});
	};
	const sendToGeminiInbox = async (promptText, skipAppendUser = false) => {
		const cleanPrompt = promptText.trim();
		if (!cleanPrompt || geminiReplying) return;
		const nowMs = Date.now();
		const timeLabel = new Date(nowMs).toLocaleTimeString([], {
			hour: "2-digit",
			minute: "2-digit"
		});
		const historySnapshot = geminiInboxMessages.map((m) => ({
			role: m.role,
			text: m.text
		}));
		if (!skipAppendUser) {
			const userEntry = {
				id: `gemini_user_${nowMs}`,
				role: "user",
				text: cleanPrompt,
				timestamp: timeLabel,
				createdAtMs: nowMs
			};
			setGeminiInboxMessages((prev) => {
				const next = [...prev, userEntry];
				saveInboxBotHistory(currentUser.id, next);
				return next;
			});
		}
		setGeminiReplying(true);
		setGeminiError(null);
		geminiLastFailedPromptRef.current = null;
		try {
			const { reply, model } = await requestGeminiChat({
				message: cleanPrompt,
				history: historySnapshot,
				mode: "inbox",
				context: { userName: currentUser.displayName || "Friend" }
			});
			const replyMs = Date.now();
			const botEntry = {
				id: `gemini_bot_${replyMs}`,
				role: "model",
				text: reply,
				timestamp: new Date(replyMs).toLocaleTimeString([], {
					hour: "2-digit",
					minute: "2-digit"
				}),
				createdAtMs: replyMs,
				model
			};
			setGeminiInboxMessages((prev) => {
				const next = [...prev, botEntry];
				saveInboxBotHistory(currentUser.id, next);
				return next;
			});
		} catch (error) {
			const msg = error instanceof Error ? error.message : "Unable to get a reply from Alpha AI.";
			setGeminiError(msg);
			geminiLastFailedPromptRef.current = cleanPrompt;
		} finally {
			setGeminiReplying(false);
		}
	};
	const handleResetGeminiInbox = () => {
		clearInboxBotHistory(currentUser.id);
		setGeminiInboxMessages([]);
		setGeminiError(null);
		geminiLastFailedPromptRef.current = null;
		geminiWelcomedUserRef.current = null;
		showToast("Alpha AI chat history cleared.");
	};
	const isCurrentlyBanned = Boolean(myBanRecord && myBanRecord.bannedUntilMs > Date.now());
	const handleClearActiveChat = async () => {
		if (!activeConversation) return;
		if (isGeminiConversation) {
			handleResetGeminiInbox();
			return;
		}
		const chatKey = effectiveApprovedChatId || activeConversation.id;
		const cutoff = await clearChatForMe(chatKey, currentUser.id);
		setClearedAtByChat((prev) => ({
			...prev,
			[chatKey]: cutoff
		}));
		setShowAttach(false);
		showToast("Chat history cleared! 🧹");
	};
	const handleQuickDeleteMessage = async (msg, everyone = true) => {
		setHiddenMessageIds((prev) => ({
			...prev,
			[msg.id]: true
		}));
		if (auth.currentUser?.uid === currentUser.id && effectiveApprovedChatId) try {
			await deleteChatMessage(effectiveApprovedChatId, msg.id, everyone);
			showToast(everyone ? "Deleted for everyone! 🗑️" : "Deleted for you 🗑️");
		} catch (e) {
			showToast(getFriendlyChatErrorMessage(e, "Could not delete message."));
		}
		else {
			if (activeConversation?.user?.id) {
				const pid = activeConversation.user.id;
				setOptimisticSentByPartner((prev) => ({
					...prev,
					[pid]: (prev[pid] || []).filter((item) => item.id !== msg.id)
				}));
			}
			showToast("Message deleted 🗑️");
		}
	};
	const handleReportInappropriateVideo = async (msg) => {
		const offenderId = msg.senderId || activeConversation?.user?.id || "unknown";
		const offenderName = msg.senderName || activeConversation?.user?.displayName || "User";
		setHiddenMessageIds((prev) => ({
			...prev,
			[msg.id]: true
		}));
		setMenuMessage(null);
		await reportInappropriateChatVideo({
			chatId: effectiveApprovedChatId || activeConversation?.id,
			messageId: msg.id,
			offenderUserId: offenderId,
			offenderName,
			videoUrl: msg.imageUrl,
			reason: "Inappropriate video reported in Inbox chat (Auto 24h temporary ban)"
		});
		if (offenderId === currentUser.id) setMyBanRecord(getMessagingBanRecord(currentUser.id));
		showToast(`🚫 Inappropriate video removed. ${offenderName} received an automatic 24-hour temporary ban.`);
	};
	const send = async (text = draft, mediaUrl, kind = "text") => {
		if (!activeConversation || !text.trim() && !mediaUrl || sendingRequest) return;
		if (!isGeminiConversation) {
			const activeBan = getMessagingBanRecord(currentUser.id);
			if (activeBan && activeBan.bannedUntilMs > Date.now()) {
				setMyBanRecord(activeBan);
				showToast(`🚫 Messaging temporarily suspended for ${formatBanRemaining(activeBan.bannedUntilMs)} due to inappropriate video violation.`);
				return;
			}
		}
		if (isGeminiConversation) {
			const promptText = applyChatAutoCorrect(text.trim());
			if (!promptText || geminiReplying) return;
			setDraft("");
			setReplyTo(null);
			setShowEmoji(false);
			await sendToGeminiInbox(promptText, false);
			return;
		}
		if (editMessage) {
			const correctedEdit = applyChatAutoCorrect(text.trim());
			if (auth.currentUser?.uid === currentUser.id && effectiveApprovedChatId) editChatMessage(effectiveApprovedChatId, editMessage.id, correctedEdit).catch((e) => showToast(getFriendlyChatErrorMessage(e, "Could not edit message.")));
			setEditMessage(null);
			setDraft("");
			return;
		}
		const messageText = (kind === "text" ? applyChatAutoCorrect(text.trim()) : text.trim()) || (kind === "image" ? "Photo" : kind === "video" ? "Video" : kind === "audio" ? "Voice message" : "Shared link");
		setDraft("");
		setReplyTo(null);
		setShowEmoji(false);
		const isFirebaseSignedIn = auth.currentUser?.uid === currentUser.id;
		const partner = activeConversation.user;
		if (isFirebaseSignedIn && effectiveApprovedChatId) {
			const otherIds = activeConversation.isGroup ? (activeConversation.groupMembers || []).map((m) => m.id).filter((id) => id !== currentUser.id) : [partner?.id].filter(Boolean);
			sendChatMessage(effectiveApprovedChatId, {
				text: messageText,
				mediaUrl,
				mediaType: kind === "text" || kind === "link" ? void 0 : kind,
				replyTo: replyTo?.id
			}, otherIds).then(() => {
				dispatchMessageNotifications(messageText, effectiveApprovedChatId, false);
			}).catch((error) => {
				showToast(getFriendlyChatErrorMessage(error));
			});
			return;
		}
		if (isFirebaseSignedIn && !activeConversation.isGroup && activeIncomingRequest && partner?.id) {
			setSendingRequest(true);
			try {
				const chatId = await acceptChatRequest(activeIncomingRequest.id);
				setRequests((prev) => prev.filter((x) => x.id !== activeIncomingRequest.id));
				await sendChatMessage(chatId, {
					text: messageText,
					mediaUrl,
					mediaType: kind === "text" || kind === "link" ? void 0 : kind
				}, [partner.id]);
				openConversation({
					...activeConversation,
					id: chatId,
					requestStatus: "connected",
					lastMessage: messageText,
					lastTimestamp: "Just now"
				});
				dispatchMessageNotifications(messageText, chatId, false);
			} catch (error) {
				showToast(getFriendlyChatErrorMessage(error));
			} finally {
				setSendingRequest(false);
			}
			return;
		}
		if (isFirebaseSignedIn && !activeConversation.isGroup && partner?.id && partner.id !== currentUser.id) {
			const nowMs = Date.now();
			const optimisticBubble = {
				id: `opt_req_${nowMs}`,
				senderId: currentUser.id,
				senderName: currentUser.displayName,
				senderAvatar: currentUser.avatar || FALLBACK_AVATAR,
				text: messageText,
				imageUrl: mediaUrl,
				timestamp: new Date(nowMs).toLocaleTimeString([], {
					hour: "2-digit",
					minute: "2-digit"
				}),
				createdAtMs: nowMs,
				isRead: false,
				isMe: true,
				pendingApproval: true,
				kind
			};
			setOptimisticSentByPartner((prev) => ({
				...prev,
				[partner.id]: [...prev[partner.id] || [], optimisticBubble]
			}));
			setSendingRequest(true);
			try {
				const wasFirstRequestMessage = !activeOutgoingRequest;
				const { requestId } = await sendChatRequest({
					id: partner.id,
					displayName: partner.displayName || "Alpha Mate User",
					username: partner.username || "",
					uniqueId: partner.uniqueId || "",
					avatar: partner.avatar || ""
				}, messageText, {
					id: currentUser.id,
					displayName: currentUser.displayName,
					username: currentUser.username,
					uniqueId: currentUser.uniqueId,
					avatar: currentUser.avatar
				}, mediaUrl, kind === "text" || kind === "link" ? void 0 : kind);
				dispatchMessageNotifications(messageText, requestId, true);
				if (wasFirstRequestMessage) showToast(`Message sent to ${partner.displayName}'s Requests!`);
			} catch (error) {
				setOptimisticSentByPartner((prev) => ({
					...prev,
					[partner.id]: (prev[partner.id] || []).filter((m) => m.id !== optimisticBubble.id)
				}));
				showToast(getFriendlyChatErrorMessage(error));
			} finally {
				setSendingRequest(false);
			}
			return;
		}
		if (localGroups.some((group) => group.id === activeConversation.id)) {
			const nowMs = Date.now();
			const newMessage = {
				id: `group_msg_${nowMs}`,
				senderId: currentUser.id,
				senderName: currentUser.displayName,
				senderAvatar: currentUser.avatar || FALLBACK_AVATAR,
				text: messageText,
				imageUrl: mediaUrl,
				timestamp: "Just now",
				createdAtMs: nowMs,
				isRead: false,
				isMe: true,
				kind
			};
			const updated = {
				...activeConversation,
				lastMessage: messageText,
				lastTimestamp: "Just now",
				messages: [...activeConversation.messages, newMessage]
			};
			setLocalGroups((prev) => prev.map((group) => group.id === updated.id ? updated : group));
			openConversation(updated);
		} else sendMessage(activeConversation.id, messageText, mediaUrl);
	};
	const startVoiceRecording = async () => {
		if (isRecordingVoice || isSendingVoice) return;
		const activeBan = getMessagingBanRecord(currentUser.id);
		if (activeBan && activeBan.bannedUntilMs > Date.now()) {
			setMyBanRecord(activeBan);
			showToast(`🚫 Voice & chat suspended for ${formatBanRemaining(activeBan.bannedUntilMs)}.`);
			return;
		}
		if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
			showToast("Microphone recording is not supported on this device.");
			return;
		}
		try {
			const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
			voiceStreamRef.current = stream;
			voiceChunksRef.current = [];
			voiceCancelledRef.current = false;
			voiceDurationRef.current = 0;
			const preferredMime = MediaRecorder.isTypeSupported("audio/webm;codecs=opus") ? "audio/webm;codecs=opus" : MediaRecorder.isTypeSupported("audio/mp4") ? "audio/mp4" : "";
			const recorder = preferredMime ? new MediaRecorder(stream, { mimeType: preferredMime }) : new MediaRecorder(stream);
			recorder.ondataavailable = (ev) => {
				if (ev.data && ev.data.size > 0) voiceChunksRef.current.push(ev.data);
			};
			recorder.onstop = async () => {
				if (voiceTimerRef.current) {
					window.clearInterval(voiceTimerRef.current);
					voiceTimerRef.current = null;
				}
				stream.getTracks().forEach((t) => t.stop());
				voiceStreamRef.current = null;
				setIsRecordingVoice(false);
				const durationSec = Math.max(1, voiceDurationRef.current);
				setVoiceRecordSec(0);
				if (voiceCancelledRef.current || voiceChunksRef.current.length === 0) {
					voiceChunksRef.current = [];
					return;
				}
				const mimeType = recorder.mimeType || "audio/webm";
				const ext = mimeType.includes("mp4") ? "m4a" : "webm";
				const blob = new Blob(voiceChunksRef.current, { type: mimeType });
				voiceChunksRef.current = [];
				setIsSendingVoice(true);
				try {
					const voiceFile = new File([blob], `voice_note_${Date.now()}.${ext}`, { type: mimeType });
					let audioUrl = "";
					if (auth.currentUser?.uid === currentUser.id && activeConversation) {
						const bucketId = effectiveApprovedChatId || (activeConversation.isGroup ? activeConversation.id : buildDirectChatId(currentUser.id, activeConversation.user.id));
						try {
							audioUrl = await uploadChatMedia(bucketId, voiceFile);
						} catch {
							audioUrl = await new Promise((resolve) => {
								const reader = new FileReader();
								reader.onload = () => resolve(String(reader.result || ""));
								reader.readAsDataURL(blob);
							});
						}
					} else audioUrl = await new Promise((resolve) => {
						const reader = new FileReader();
						reader.onload = () => resolve(String(reader.result || ""));
						reader.readAsDataURL(blob);
					});
					if (audioUrl) await send(`🎙️ Voice message (${formatVoiceDuration(durationSec)})`, audioUrl, "audio");
				} catch (err) {
					showToast(getFriendlyChatErrorMessage(err, "Could not send voice message."));
				} finally {
					setIsSendingVoice(false);
				}
			};
			mediaRecorderRef.current = recorder;
			recorder.start(250);
			setIsRecordingVoice(true);
			setVoiceRecordSec(0);
			voiceTimerRef.current = window.setInterval(() => {
				voiceDurationRef.current += 1;
				setVoiceRecordSec(voiceDurationRef.current);
				if (voiceDurationRef.current >= 120) stopVoiceRecording(false);
			}, 1e3);
		} catch {
			showToast("Please allow microphone permission to record voice messages.");
		}
	};
	const stopVoiceRecording = (cancel = false) => {
		voiceCancelledRef.current = cancel;
		if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") mediaRecorderRef.current.stop();
		else {
			setIsRecordingVoice(false);
			setVoiceRecordSec(0);
		}
	};
	const handleFile = async (file) => {
		if (!file || !activeConversation) return;
		const activeBan = getMessagingBanRecord(currentUser.id);
		if (activeBan && activeBan.bannedUntilMs > Date.now()) {
			setMyBanRecord(activeBan);
			showToast(`🚫 Media sharing suspended for ${formatBanRemaining(activeBan.bannedUntilMs)}.`);
			setShowAttach(false);
			return;
		}
		const kind = file.type.startsWith("video/") ? "video" : file.type.startsWith("audio/") ? "audio" : "image";
		if (kind === "video" && detectInappropriateVideoContent(file.name, draft)) {
			const banRec = await applyAutomatic24HourBan(currentUser.id, `Automatic 24-hour ban: Inappropriate video detected ("${file.name.slice(0, 48)}")`);
			setMyBanRecord(banRec);
			setShowAttach(false);
			showToast("🚫 Inappropriate video blocked! Your chat has been temporarily banned for 24 hours.");
			return;
		}
		try {
			if (auth.currentUser?.uid === currentUser.id && !activeConversation.isGroup) {
				const uploadBucketId = effectiveApprovedChatId || buildDirectChatId(currentUser.id, activeConversation.user.id);
				const url = await uploadChatMedia(uploadBucketId, file);
				await send(kind === "video" ? `🎬 ${file.name}` : file.name, url, kind);
			} else if (auth.currentUser?.uid === currentUser.id && effectiveApprovedChatId) {
				const url = await uploadChatMedia(effectiveApprovedChatId, file);
				await send(kind === "video" ? `🎬 ${file.name}` : file.name, url, kind);
			} else {
				const reader = new FileReader();
				reader.onload = () => {
					send(kind === "video" ? `🎬 ${file.name}` : file.name, String(reader.result), kind);
				};
				reader.readAsDataURL(file);
			}
		} catch (error) {
			showToast(getFriendlyChatErrorMessage(error, "Upload failed."));
		}
		setShowAttach(false);
	};
	const createGroup = () => {
		if (!groupName.trim() || selectedMembers.length < 1) return;
		const members = directoryUsers.filter((u) => selectedMembers.includes(u.id));
		const makeGroup = async () => {
			let groupId = `group_${Date.now()}`;
			if (auth.currentUser?.uid === currentUser.id) try {
				groupId = await createGroupChat(groupName.trim(), members.map((m) => ({
					id: m.id,
					displayName: m.displayName,
					username: m.username,
					avatar: m.avatar
				})));
			} catch (error) {
				console.error("Firebase group creation failed:", error);
			}
			members.forEach((m) => {
				if (m.id && m.id !== currentUser.id) sendNotificationToUser({
					recipientId: m.id,
					type: "message",
					category: "messages",
					title: `👥 Invited to group "${groupName.trim()}"`,
					message: `${currentUser.displayName} invited you to join a group chat.`,
					screen: "chat",
					chatId: groupId
				}).catch(() => {});
			});
			const group = {
				id: groupId,
				user: currentUser,
				lastMessage: "Group created · invitations sent",
				lastTimestamp: "Just now",
				unreadCount: 0,
				isGroup: true,
				groupName: groupName.trim(),
				groupMembers: [currentUser, ...members],
				messages: []
			};
			setLocalGroups((prev) => [group, ...prev]);
			setGroupName("");
			setSelectedMembers([]);
			setShowGroup(false);
			setShowNew(false);
			openConversation(group);
		};
		makeGroup();
	};
	if (activeConversation) {
		const partner = approvedActiveChat?.user || activeConversation.user;
		const messages = activeDisplayedMessages;
		const partnerHandle = partner?.username ? `@${partner.username.replace(/^@/, "")}` : "";
		const partnerPublicId = partner?.uniqueId || (partner?.id ? partner.id.slice(0, 10) : "");
		const isDirectFirebase = !activeConversation.isGroup && !isGeminiConversation && auth.currentUser?.uid === currentUser.id && Boolean(partner?.id);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative flex h-full flex-1 min-h-0 w-full flex-col overflow-hidden bg-[#090510] text-white",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
					className: "shrink-0 border-b border-purple-500/20 bg-[#130922]/95 px-3 py-2.5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => openConversation(null),
								"aria-label": "Back to chats",
								className: "rounded-full p-2 text-zinc-300 hover:bg-white/10 cursor-pointer shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 21 })
							}),
							activePartyRoom && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									openConversation(null);
									setIsPartyMinimized(false);
									setCurrentScreen("party_room");
								},
								className: "shrink-0 px-2.5 py-1 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 text-[11px] font-bold flex items-center gap-1 transition-colors",
								title: "Return to active Party Room",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Party" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: () => {
									if (!activeConversation.isGroup && !isGeminiConversation && partner?.id) openPublicUserProfile(partner);
								},
								className: `relative shrink-0 ${isGeminiConversation ? "" : "cursor-pointer"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: activeConversation.isGroup ? resolveUserAvatar(activeConversation.groupMembers?.[0]?.id || partner?.id, activeConversation.groupMembers?.[0]?.avatar || partner?.avatar) : resolveUserAvatar(partner?.id, partner?.avatar),
									alt: "",
									referrerPolicy: "no-referrer",
									onError: (e) => handleAvatarImgError(e, FALLBACK_AVATAR),
									className: "h-10 w-10 rounded-full border border-fuchsia-400/60 object-cover bg-[#1F1235]"
								}), !activeConversation.isGroup && !isGeminiConversation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: `absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[#130922] ${isApprovedFirestoreChat ? "bg-emerald-400" : "bg-amber-400"}` })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: () => {
									if (!activeConversation.isGroup && !isGeminiConversation && partner?.id) openPublicUserProfile(partner);
								},
								className: `min-w-0 flex-1 ${isGeminiConversation ? "" : "cursor-pointer"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-1.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate text-[15px] font-bold",
										children: activeConversation.isGroup ? activeConversation.groupName : partner?.displayName || "Alpha Mate User"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "truncate text-[11px] text-zinc-300",
									children: isGeminiConversation ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-purple-200",
										children: "Gemini Assistant · Multi-turn Inbox Chat"
									}) : activeConversation.isGroup ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-emerald-400",
										children: `${activeConversation.groupMembers?.length || 1} members`
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										partnerHandle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-purple-300",
											children: partnerHandle
										}),
										partnerHandle && partnerPublicId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mx-1 text-zinc-500",
											children: "·"
										}),
										partnerPublicId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono text-[10px] text-zinc-400",
											children: ["ID: ", partnerPublicId]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mx-1 text-zinc-500",
											children: "·"
										}),
										isApprovedFirestoreChat ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-emerald-400 font-semibold",
											children: "Connected"
										}) : activeIncomingRequest ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-pink-400 font-semibold",
											children: "Needs Approval"
										}) : activeOutgoingRequest ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-amber-300 font-semibold",
											children: "In Requests"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-cyan-300 font-semibold",
											children: "Selected"
										})
									] })
								})]
							}),
							isGeminiConversation ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleResetGeminiInbox,
								disabled: geminiReplying,
								className: "flex items-center gap-1.5 rounded-xl border border-purple-400/25 bg-white/5 px-3 py-2 text-xs font-semibold text-purple-200 hover:bg-white/10 cursor-pointer disabled:opacity-50 shrink-0",
								title: "Reset conversation history",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 14 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Clear" })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setCallState("voice"),
									className: "rounded-full p-2 text-emerald-300 hover:bg-emerald-400/10 cursor-pointer shrink-0",
									title: "Voice call",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 18 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setCallState("video"),
									className: "rounded-full p-2 text-fuchsia-300 hover:bg-fuchsia-400/10 cursor-pointer shrink-0",
									title: "Video call",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { size: 19 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => void handleClearActiveChat(),
									className: "rounded-full p-2 text-rose-300 hover:bg-rose-500/15 cursor-pointer shrink-0",
									title: "Clear Chat",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 17 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshScopeButton, {
									scope: "chat",
									compact: true,
									className: "w-8 h-8 shrink-0",
									title: "Refresh chat messages"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowAttach((v) => !v),
									className: "rounded-full p-1.5 text-zinc-300 cursor-pointer shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EllipsisVertical, { size: 19 })
								})
							] })
						]
					})
				}),
				callState !== "idle" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-3 mt-2 shrink-0 flex items-center justify-between rounded-2xl border border-purple-400/30 bg-purple-950/70 p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneCall, {
							size: 17,
							className: "text-emerald-300"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold",
							children: callState === "voice" ? "Voice call" : "Video call"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] text-zinc-400",
							children: "Connecting call channel..."
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setCallState("idle"),
						className: "rounded-full bg-rose-500/20 p-2 text-rose-300 cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 17 })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					ref: messagesScrollRef,
					className: "flex-1 min-h-0 space-y-3 overflow-y-auto bg-[radial-gradient(ellipse_at_top,_#291044_0%,_#10091c_42%,_#090510_100%)] px-3 py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PullToRefresh, {
							scrollContainerRef: messagesScrollRef,
							label: "Refreshing messages...",
							onRefresh: () => refreshScope("chat")
						}),
						!isGeminiConversation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto w-fit rounded-full border border-white/10 bg-black/25 px-3 py-1 text-[10px] text-zinc-300",
							children: isApprovedFirestoreChat ? "Connected · Real-Time Chat Active" : activeIncomingRequest ? "Chat Request · Approve to connect" : activeOutgoingRequest ? "Request Pending · Stored in Recipient Requests" : "Direct Message · Send a message request"
						}),
						isDirectFirebase && !isApprovedFirestoreChat && !activeIncomingRequest && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto max-w-sm rounded-2xl border border-purple-400/25 bg-[#180d2c]/90 px-3.5 py-2.5 text-center text-[11px] leading-relaxed text-purple-100",
							children: activeOutgoingRequest || messages.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
									size: 14,
									className: "mr-1.5 inline text-amber-300"
								}),
								"Your message is in ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: partner?.displayName }),
								"'s ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Requests" }),
								" inbox. As soon as they approve, live two-way chat will start automatically."
							] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								"Selected ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: partner?.displayName }),
								" ",
								partnerPublicId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-purple-300",
									children: [
										"(",
										partnerPublicId,
										")"
									]
								}) : null,
								". Write a message below — it will stay in their ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Requests" }),
								" until they approve."
							] })
						}),
						messages.length === 0 && !geminiWelcoming && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-center py-8 text-xs text-zinc-400",
							children: isGeminiConversation ? "Say hello or ask Alpha AI anything in Hindi, Urdu, or English." : "Type your message below and tap Send to start chatting!"
						}),
						messages.map((msg) => {
							const isVideoMsg = Boolean(msg.imageUrl && isVideoAttachment(msg));
							const isAudioMsg = Boolean(msg.imageUrl && isAudioAttachment(msg));
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `flex ${msg.isMe ? "justify-end" : "justify-start"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `max-w-[84%] ${msg.isMe ? "items-end" : "items-start"} flex flex-col`,
									children: [
										msg.replyTo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mb-1 rounded-lg bg-black/30 px-3 py-1 text-[10px] text-purple-200",
											children: "Replying to a message"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											onContextMenu: (e) => {
												e.preventDefault();
												if (!msg.pendingApproval && !isGeminiConversation) setMenuMessage(msg);
											},
											onClick: () => {
												if (!msg.pendingApproval && !isGeminiConversation && !isVideoMsg && !isAudioMsg) setMenuMessage(msg);
											},
											className: `rounded-2xl px-3.5 py-2.5 text-left text-[13.5px] leading-relaxed shadow-lg ${msg.isMe ? "rounded-br-sm bg-gradient-to-br from-[#8B27D8] to-[#D52DAB] text-white" : "rounded-bl-sm border border-purple-400/20 bg-[#211332] text-white"}`,
											children: [
												msg.imageUrl && (isVideoMsg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
													src: msg.imageUrl,
													controls: true,
													playsInline: true,
													preload: "metadata",
													className: "mb-2 max-h-56 w-full rounded-xl bg-black"
												}) : isAudioMsg ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mb-1.5 flex flex-col gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1.5 text-[11px] font-bold text-purple-100",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, {
															size: 14,
															className: "text-amber-300 shrink-0"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Voice Message" })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
														src: msg.imageUrl,
														controls: true,
														preload: "metadata",
														className: "h-9 w-56 max-w-full"
													})]
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: safeImageSrc(msg.imageUrl, FALLBACK_AVATAR) || FALLBACK_AVATAR,
													alt: "Attachment",
													referrerPolicy: "no-referrer",
													onError: (e) => handleAvatarImgError(e, FALLBACK_AVATAR),
													className: "mb-2 max-h-52 rounded-xl object-cover"
												})),
												msg.text && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "break-words whitespace-pre-wrap",
													children: splitTextWithMentions(msg.text).map((seg, i) => seg.isMention ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-cyan-200 font-bold underline decoration-cyan-300/60",
														children: seg.text
													}, i) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: seg.text }, i))
												}),
												msg.edited && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "ml-2 text-[9px] opacity-75",
													children: "edited"
												}),
												isVideoMsg && !msg.deletedForEveryone && !isGeminiConversation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mt-2 pt-2 border-t border-white/15 flex items-center justify-between gap-2",
													children: [msg.isMe ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: (e) => {
															e.stopPropagation();
															handleQuickDeleteMessage(msg, true);
														},
														className: "inline-flex items-center gap-1 rounded-full bg-rose-600/85 hover:bg-rose-500 px-2.5 py-1 text-[10px] font-bold text-white cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 11 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Delete Video" })]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: (e) => {
															e.stopPropagation();
															handleReportInappropriateVideo(msg);
														},
														className: "inline-flex items-center gap-1 rounded-full bg-rose-500/20 border border-rose-400/40 hover:bg-rose-500/35 px-2.5 py-1 text-[10px] font-bold text-rose-200 cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { size: 11 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Report Inappropriate (24h Ban)" })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: (e) => {
															e.stopPropagation();
															setMenuMessage(msg);
														},
														className: "text-[10px] text-white/75 hover:text-white underline cursor-pointer",
														children: "Options"
													})]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-1 flex items-center gap-1.5 px-1 text-[10px] text-zinc-400",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: msg.timestamp }),
												!isGeminiConversation && !msg.pendingApproval && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setMenuMessage(msg),
													className: "text-zinc-500 hover:text-purple-200 cursor-pointer",
													title: "Message options",
													children: "•••"
												}),
												msg.isMe && (msg.pendingApproval ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 text-amber-300",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { size: 11 }), " Request sent"]
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, {
													size: 13,
													className: msg.isRead ? "text-cyan-300" : "text-zinc-400"
												}))
											]
										})
									]
								})
							}, msg.id);
						}),
						isGeminiConversation && (geminiReplying || geminiWelcoming) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-start",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-2xl rounded-bl-sm border border-purple-400/20 bg-[#211332] px-4 py-2.5 text-xs text-purple-200",
								children: geminiWelcoming ? "Alpha AI is welcoming you..." : "Alpha AI is typing..."
							})
						}),
						isGeminiConversation && geminiError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-sm rounded-2xl border border-rose-400/30 bg-rose-950/40 px-3.5 py-2.5 text-xs text-rose-200 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "leading-snug",
								children: geminiError
							}), geminiLastFailedPromptRef.current && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									const lastPrompt = geminiLastFailedPromptRef.current;
									if (lastPrompt) sendToGeminiInbox(lastPrompt, true);
								},
								className: "shrink-0 rounded-lg bg-rose-500/25 border border-rose-400/40 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-rose-500/40 cursor-pointer",
								children: "Retry"
							})]
						}),
						isGeminiConversation && messages.length <= 1 && !geminiReplying && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2 pt-2",
							children: [
								"Party Room kaise join karein?",
								"Live stream me audience kaise badhayein?",
								"Ek pyari si welcome shayari sunao"
							].map((prompt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => void sendToGeminiInbox(prompt, false),
								className: "rounded-xl border border-purple-400/25 bg-[#1b102c] px-3 py-2 text-left text-xs text-purple-100 hover:bg-purple-500/20 cursor-pointer transition-colors",
								children: prompt
							}, prompt))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: chatEndRef })
					]
				}),
				activeIncomingRequest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shrink-0 border-t border-pink-500/30 bg-[#1B0E2E] px-3 py-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mb-2 text-[11px] text-purple-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: partner?.displayName }), " sent you a chat request. Approve to start chatting, or reply below to approve automatically."]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-3 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: approvingRequestId === activeIncomingRequest.id,
							onClick: () => void acceptRequest(activeIncomingRequest),
							className: "col-span-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 py-2 text-xs font-bold text-white cursor-pointer disabled:opacity-50",
							children: approvingRequestId === activeIncomingRequest.id ? "Approving…" : "Approve & Start Chat"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => void handleDeclineOrBlockRequest(activeIncomingRequest, true),
							className: "rounded-xl border border-rose-400/35 bg-rose-500/10 py-2 text-xs font-bold text-rose-300 cursor-pointer",
							children: "Block"
						})]
					})]
				}),
				menuMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 z-30 flex items-end bg-black/55 p-3",
					onClick: () => setMenuMessage(null),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: (e) => e.stopPropagation(),
						className: "w-full rounded-3xl border border-purple-400/30 bg-[#1b102b] p-3 shadow-2xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mb-2 flex justify-around border-b border-white/10 pb-3",
								children: [
									"👍",
									"❤️",
									"😂",
									"😮",
									"😢",
									"🔥"
								].map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setMenuMessage(null),
									className: "text-2xl cursor-pointer",
									children: e
								}, e))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setReplyTo(menuMessage);
									setMenuMessage(null);
									messageInputRef.current?.focus();
								},
								className: "flex w-full items-center gap-3 rounded-xl p-3 text-sm hover:bg-white/5 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reply, { size: 17 }), " Reply"]
							}),
							menuMessage.isMe && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setEditMessage(menuMessage);
									setDraft(menuMessage.text || "");
									setMenuMessage(null);
									messageInputRef.current?.focus();
								},
								className: "flex w-full items-center gap-3 rounded-xl p-3 text-sm hover:bg-white/5 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 17 }), " Edit message"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									handleQuickDeleteMessage(menuMessage, false);
									setMenuMessage(null);
								},
								className: "flex w-full items-center gap-3 rounded-xl p-3 text-sm hover:bg-white/5 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 17 }), " Delete for me"]
							}),
							menuMessage.isMe && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									handleQuickDeleteMessage(menuMessage, true);
									setMenuMessage(null);
								},
								className: "flex w-full items-center gap-3 rounded-xl p-3 text-sm text-rose-300 hover:bg-white/5 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 17 }), " Delete for everyone"]
							}),
							!menuMessage.isMe && menuMessage.imageUrl && isVideoAttachment(menuMessage) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void handleReportInappropriateVideo(menuMessage),
								className: "flex w-full items-center gap-3 rounded-xl p-3 text-sm text-rose-300 hover:bg-rose-500/10 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { size: 17 }), " Report Inappropriate Video (Auto 24h Ban)"]
							})
						]
					})
				}),
				showEmoji && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "shrink-0 border-t border-purple-400/20 bg-[#140A24] p-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmojiPickerPopover, {
						onSelect: (emoji) => {
							setDraft((v) => v + emoji);
							messageInputRef.current?.focus();
						},
						onClose: () => setShowEmoji(false)
					})
				}),
				showAttach && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shrink-0 grid grid-cols-5 gap-2 border-t border-purple-400/20 bg-[#160d25] p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => cameraRef.current?.click(),
							className: "flex flex-col items-center gap-1 text-[11px] text-purple-200 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, {
								className: "text-fuchsia-300",
								size: 20
							}), "Camera"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => fileRef.current?.click(),
							className: "flex flex-col items-center gap-1 text-[11px] text-purple-200 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, {
								className: "text-cyan-300",
								size: 20
							}), "Gallery"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => videoRef.current?.click(),
							className: "flex flex-col items-center gap-1 text-[11px] text-purple-200 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilePlay, {
								className: "text-pink-300",
								size: 20
							}), "Video"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setDraft((v) => v + " https://");
								setShowAttach(false);
								messageInputRef.current?.focus();
							},
							className: "flex flex-col items-center gap-1 text-[11px] text-purple-200 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								className: "text-amber-300",
								size: 20
							}), "Link"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void handleClearActiveChat(),
							className: "flex flex-col items-center gap-1 text-[11px] text-rose-300 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
								className: "text-rose-400",
								size: 20
							}), "Clear Chat"]
						})
					]
				}),
				replyTo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shrink-0 flex items-center justify-between border-t border-purple-400/20 bg-[#190f2b] px-4 py-2 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "truncate text-purple-200",
						children: ["Replying to: ", replyTo.text?.slice(0, 50) || "attachment"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setReplyTo(null),
						className: "cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 15 })
					})]
				}),
				editMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shrink-0 flex items-center justify-between border-t border-purple-400/20 bg-[#190f2b] px-4 py-2 text-xs text-amber-200",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Editing message" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setEditMessage(null);
							setDraft("");
						},
						className: "cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 15 })
					})]
				}),
				!isGeminiConversation && isCurrentlyBanned && myBanRecord && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-tick": banTick,
					className: "shrink-0 flex items-center gap-2.5 border-t border-rose-500/40 bg-rose-950/90 px-3.5 py-2.5 text-xs text-rose-100",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, {
						size: 18,
						className: "text-rose-400 shrink-0"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-bold text-rose-200",
							children: [
								"24-Hour Temporary Ban Active (",
								formatBanRemaining(myBanRecord.bannedUntilMs),
								" remaining)"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10.5px] text-rose-200/80 truncate",
							children: "Sending inappropriate videos triggers an automatic 24-hour messaging ban."
						})]
					})]
				}),
				isRecordingVoice ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex shrink-0 items-center justify-between gap-2.5 border-t border-rose-500/40 bg-[#1B0B24] px-3 py-2.5 pb-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => stopVoiceRecording(true),
							className: "rounded-full bg-white/10 p-2.5 text-rose-300 hover:bg-rose-500/20 cursor-pointer shrink-0",
							title: "Cancel voice message",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 18 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-1 items-center justify-center gap-2 rounded-full bg-rose-950/70 border border-rose-500/40 px-4 py-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-rose-500 animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-bold text-rose-100",
								children: ["Recording Voice · ", formatVoiceDuration(voiceRecordSec)]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => stopVoiceRecording(false),
							className: "rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-2.5 text-xs font-black text-white shadow-md cursor-pointer shrink-0 flex items-center gap-1.5",
							title: "Stop & Send voice note",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, {
								size: 12,
								fill: "currentColor"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Send" })]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: (e) => {
						e.preventDefault();
						send();
					},
					onClick: () => messageInputRef.current?.focus(),
					className: "flex shrink-0 items-center gap-2 border-t border-purple-400/25 bg-[#10091d] px-3 pt-2.5",
					style: { paddingBottom: "calc(var(--app-keyboard-inset, 0px) + max(0.75rem, var(--app-safe-bottom, 0px)))" },
					children: [
						!isGeminiConversation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: isCurrentlyBanned,
							onClick: (e) => {
								e.stopPropagation();
								setShowAttach((v) => !v);
							},
							className: "rounded-full bg-purple-500/15 p-2.5 text-purple-200 cursor-pointer shrink-0 disabled:opacity-40",
							title: "Attach media",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 19 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: !isGeminiConversation && isCurrentlyBanned,
							onClick: (e) => {
								e.stopPropagation();
								setShowEmoji((v) => !v);
							},
							className: `cursor-pointer shrink-0 disabled:opacity-40 ${showEmoji ? "text-amber-300" : "text-zinc-300 hover:text-purple-200"}`,
							title: "Emoji Picker",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smile, { size: 21 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: messageInputRef,
							type: "text",
							inputMode: "text",
							enterKeyHint: "send",
							autoComplete: "on",
							autoCorrect: "on",
							spellCheck: true,
							autoCapitalize: "sentences",
							disabled: !isGeminiConversation && isCurrentlyBanned,
							value: draft,
							onChange: (e) => setDraft(e.target.value),
							placeholder: !isGeminiConversation && isCurrentlyBanned ? "Messaging suspended for 24 hours..." : isGeminiConversation ? "Ask Alpha AI anything..." : isApprovedFirestoreChat ? `Message ${activeConversation.isGroup ? activeConversation.groupName : partner?.displayName || ""}...` : activeIncomingRequest ? "Write a reply to approve & chat..." : `Send message to ${partner?.displayName || "user"}...`,
							className: "h-11 min-w-0 flex-1 rounded-full border border-purple-400/40 bg-[#251738] px-4 text-[14px] font-medium text-white caret-pink-400 outline-none placeholder:text-zinc-400 focus:border-fuchsia-400 disabled:opacity-50"
						}),
						!draft.trim() && !isGeminiConversation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: isCurrentlyBanned || isSendingVoice,
							onClick: (e) => {
								e.stopPropagation();
								startVoiceRecording();
							},
							className: "rounded-full bg-purple-500/20 border border-purple-400/30 p-2.5 text-purple-100 hover:bg-purple-500/35 cursor-pointer shrink-0 disabled:opacity-40",
							title: "Record voice message",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { size: 18 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: !draft.trim() || sendingRequest || isSendingVoice || !isGeminiConversation && isCurrentlyBanned || isGeminiConversation && geminiReplying,
							"aria-label": "Send message",
							className: "rounded-full bg-gradient-to-r from-purple-600 to-pink-500 p-3 text-white shadow-md cursor-pointer disabled:opacity-45 shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 17 })
						})
					]
				}),
				toastMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed bottom-20 inset-x-4 z-50 mx-auto max-w-sm rounded-2xl border border-purple-400/40 bg-[#1c1033]/95 px-4 py-2.5 text-center text-xs font-bold text-white shadow-2xl",
					children: toastMsg
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: fileRef,
					type: "file",
					accept: "image/*",
					className: "hidden",
					onChange: (e) => handleFile(e.target.files?.[0])
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: cameraRef,
					type: "file",
					accept: "image/*",
					capture: "environment",
					className: "hidden",
					onChange: (e) => handleFile(e.target.files?.[0])
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: videoRef,
					type: "file",
					accept: "video/*",
					className: "hidden",
					onChange: (e) => handleFile(e.target.files?.[0])
				})
			]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-full bg-[#090510] pb-28 text-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-10 border-b border-purple-500/15 bg-[#10091d]/95 px-4 pb-3 pt-3.5 backdrop-blur-xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-2xl font-black tracking-tight",
							children: "Chats"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 text-[11px] text-zinc-500",
							children: "Select any user ID to message · Requests & Live Chat"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshScopeButton, {
									scope: "chat",
									compact: true,
									className: "h-11 w-11 border-purple-400/20 bg-purple-500/10 text-purple-200",
									title: "Refresh chats"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setShowSearch((prev) => !prev);
										setQuery("");
									},
									className: "rounded-full border border-purple-400/20 bg-purple-500/10 p-3 text-purple-200 cursor-pointer",
									title: "Search users and chats",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 19 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setNewModalQuery("");
										setShowNew(true);
									},
									className: "rounded-full bg-gradient-to-r from-purple-600 to-pink-500 p-3 text-white shadow-lg shadow-purple-900/30 cursor-pointer",
									title: "New conversation",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 19 })
								})
							]
						})]
					}),
					showSearch && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex items-center gap-2 rounded-2xl border border-purple-400/30 bg-[#21152f] px-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
								size: 17,
								className: "text-purple-300"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								autoFocus: true,
								value: query,
								onChange: (e) => setQuery(e.target.value),
								placeholder: "Search name, @username or AM ID...",
								className: "h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-zinc-500"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setShowSearch(false);
									setQuery("");
								},
								className: "cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 17 })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 rounded-2xl border border-purple-400/20 bg-[#1a1028] p-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setTab("chats"),
							className: `rounded-xl py-2.5 text-sm font-bold cursor-pointer ${tab === "chats" ? "bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white" : "text-zinc-400"}`,
							children: ["Chats ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-1 text-[10px]",
								children: allConversations.length
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setTab("requests"),
							className: `rounded-xl py-2.5 text-sm font-bold cursor-pointer ${tab === "requests" ? "bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white" : "text-zinc-400"}`,
							children: [
								"Requests",
								" ",
								requests.length + groupInvites.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-1 rounded-full bg-pink-500 px-1.5 py-0.5 text-[10px] text-white",
									children: requests.length + groupInvites.length
								})
							]
						})]
					}),
					tab === "chats" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex gap-2",
						children: [
							"all",
							"direct",
							"groups"
						].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setFilter(f),
							className: `rounded-full px-4 py-1.5 text-xs font-semibold capitalize cursor-pointer ${filter === f ? "bg-purple-600 text-white" : "border border-purple-400/15 bg-[#1b1129] text-zinc-400"}`,
							children: f === "all" ? "All chats" : f === "direct" ? "Private" : "Groups"
						}, f))
					})
				]
			}),
			tab === "requests" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 rounded-2xl border border-amber-400/20 bg-amber-500/5 p-3 text-xs leading-relaxed text-amber-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
							size: 16,
							className: "mr-2 inline"
						}), "Messages from users you haven't approved yet stay here in Requests. Approve to start chatting in real time."]
					}),
					groupInvites.map((invite) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-fuchsia-400/25 bg-[#1b102b] p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold",
								children: invite.groupName || "Group invitation"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-zinc-400",
								children: "You have been invited to join this group."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 grid grid-cols-2 gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => respondToGroupInvite(invite.chatId, true).then(() => setGroupInvites((v) => v.filter((x) => x.id !== invite.id))).catch((e) => showToast(getFriendlyChatErrorMessage(e))),
									className: "rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 py-2 text-xs font-bold cursor-pointer",
									children: "Accept Group"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => respondToGroupInvite(invite.chatId, false).then(() => setGroupInvites((v) => v.filter((x) => x.id !== invite.id))).catch((e) => showToast(getFriendlyChatErrorMessage(e))),
									className: "rounded-xl border border-rose-400/30 py-2 text-xs font-bold text-rose-300 cursor-pointer",
									children: "Decline"
								})]
							})
						]
					}, invite.id)),
					requests.length === 0 && groupInvites.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
						title: "No message requests",
						subtitle: "When someone sends you a message before connecting, it stays here until you approve."
					}) : requests.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-purple-400/25 bg-[#160d25] p-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => openUser(r.user),
							className: "flex w-full items-center gap-3 text-left cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: resolveUserAvatar(r.user.id, r.user.avatar),
								alt: "",
								referrerPolicy: "no-referrer",
								onError: (e) => handleAvatarImgError(e, FALLBACK_AVATAR),
								className: "h-12 w-12 rounded-full object-cover border border-purple-400/30 bg-[#1F1235] shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "truncate font-bold text-sm text-white",
											children: r.user.displayName
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "shrink-0 text-[10px] text-zinc-500",
											children: r.time
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-purple-300 truncate",
										children: [r.user.username ? `@${r.user.username.replace(/^@/, "")}` : "Alpha Mate User", r.user.uniqueId ? ` · ID: ${r.user.uniqueId}` : ""]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1.5 rounded-xl bg-black/25 px-2.5 py-1.5 text-xs text-zinc-200 line-clamp-2",
										children: r.message
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 grid grid-cols-3 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: approvingRequestId === r.id,
								onClick: () => void acceptRequest(r),
								className: "col-span-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 py-2 text-xs font-bold text-white cursor-pointer disabled:opacity-50",
								children: approvingRequestId === r.id ? "Approving…" : "Approve & Chat"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void handleDeclineOrBlockRequest(r, true),
								className: "rounded-xl border border-rose-400/30 py-2 text-xs font-bold text-rose-300 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, {
									size: 13,
									className: "mr-1 inline"
								}), "Block"]
							})]
						})]
					}, r.id))
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "p-3",
				children: [showSearch && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 rounded-2xl border border-purple-400/25 bg-[#130B23] p-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between px-2 pb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-bold text-purple-200",
							children: [
								"Tap a user to select ID & message (",
								foundUsers.length,
								")"
							]
						}), userSearchLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] text-fuchsia-300",
							children: "Searching…"
						})]
					}), !userSearchLoading && foundUsers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-3 py-3 text-xs text-zinc-500",
						children: "No registered users matched."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "max-h-72 overflow-y-auto space-y-1",
						children: foundUsers.map((u) => {
							const isFollowing = followingUserIds.includes(u.id);
							const followsMe = followerUserIds.includes(u.id);
							const isMutualFriend = isFollowing && followsMe;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex w-full items-center gap-2 rounded-xl p-2 hover:bg-white/5 transition-colors",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => openUser(u),
										className: "flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: resolveUserAvatar(u.id, u.avatar),
											alt: "",
											referrerPolicy: "no-referrer",
											onError: (e) => handleAvatarImgError(e, FALLBACK_AVATAR),
											className: "h-10 w-10 rounded-full object-cover border border-purple-400/30 bg-[#1F1235] shrink-0"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
												className: "block text-xs sm:text-sm text-white truncate",
												children: u.displayName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", {
												className: "text-[10.5px] text-zinc-400 block truncate",
												children: [
													u.username ? `@${u.username.replace(/^@/, "")}` : "User",
													" ",
													u.uniqueId ? `· ID: ${u.uniqueId}` : ""
												]
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => toggleFollowUser(u),
										className: `px-2.5 py-1.5 rounded-xl text-[10px] font-bold flex items-center gap-1 cursor-pointer shrink-0 ${isMutualFriend ? "bg-emerald-500/20 border border-emerald-400/40 text-emerald-300" : isFollowing ? "bg-white/10 text-zinc-300" : followsMe ? "bg-emerald-500/20 border border-emerald-400/40 text-emerald-300" : "bg-purple-600/30 border border-purple-400/40 text-purple-200"}`,
										children: [isFollowing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { size: 12 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMutualFriend ? "Friends" : isFollowing ? "Following" : followsMe ? "Follow Back" : "Follow" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => openUser(u),
										title: "Select ID & send message",
										className: "px-2.5 h-8 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 flex items-center gap-1 text-[11px] font-bold text-white cursor-pointer shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 13 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Chat" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => openPublicUserProfile(u),
										title: "Visit Profile",
										className: "w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 14 })
									})
								]
							}, u.id);
						})
					})]
				}), filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					title: "No chats yet",
					subtitle: "Tap + or the search icon above to select any user ID and send a message."
				}) : filtered.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						if (conversationAction?.id === c.id) {
							setConversationAction(null);
							return;
						}
						openConversation(c);
					},
					onContextMenu: (e) => {
						e.preventDefault();
						if (c.id !== "gemini_assistant_inbox") setConversationAction(c);
					},
					onTouchStart: () => {
						if (c.id === "gemini_assistant_inbox") return;
						conversationPressTimer.current = setTimeout(() => setConversationAction(c), 550);
					},
					onTouchEnd: () => {
						if (conversationPressTimer.current) clearTimeout(conversationPressTimer.current);
						conversationPressTimer.current = null;
					},
					onTouchMove: () => {
						if (conversationPressTimer.current) clearTimeout(conversationPressTimer.current);
						conversationPressTimer.current = null;
					},
					className: "flex w-full items-center gap-3 border-b border-purple-400/10 px-2 py-3.5 text-left hover:bg-white/[0.03] cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative shrink-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: c.isGroup ? resolveUserAvatar(c.groupMembers?.[0]?.id || c.user.id, c.groupMembers?.[0]?.avatar || c.user.avatar) : resolveUserAvatar(c.user.id, c.user.avatar),
								alt: "",
								referrerPolicy: "no-referrer",
								onError: (e) => handleAvatarImgError(e, FALLBACK_AVATAR),
								className: "h-13 w-13 rounded-full border border-purple-400/30 object-cover bg-[#1F1235]"
							}),
							!c.isGroup && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: `absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#090510] ${c.requestStatus === "outgoing_pending" ? "bg-amber-400" : "bg-emerald-400"}` }),
							c.isGroup && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute -bottom-1 -right-1 rounded-full bg-purple-600 p-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 11 })
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
										className: "truncate text-sm",
										children: c.isGroup ? c.groupName : c.user.displayName
									}), c.requestStatus === "outgoing_pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "shrink-0 rounded-md border border-amber-400/30 bg-amber-500/15 px-1.5 py-0.5 text-[9px] font-bold text-amber-300",
										children: "Pending"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "shrink-0 text-[10px] text-zinc-500",
									children: c.lastTimestamp
								})]
							}),
							!c.isGroup && (c.user.username || c.user.uniqueId) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "truncate text-[10.5px] text-purple-300/80",
								children: [
									c.user.username ? `@${c.user.username.replace(/^@/, "")}` : "",
									c.user.username && c.user.uniqueId ? " · " : "",
									c.user.uniqueId ? `ID: ${c.user.uniqueId}` : ""
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-0.5 flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-xs text-zinc-400",
									children: c.lastMessage
								}), c.unreadCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-5 min-w-5 items-center justify-center rounded-full bg-fuchsia-500 px-1 text-[10px] font-bold",
									children: c.unreadCount
								})]
							})
						]
					})]
				}, c.id))]
			}),
			toastMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed bottom-20 inset-x-4 z-50 mx-auto max-w-sm rounded-2xl border border-purple-400/40 bg-[#1c1033]/95 px-4 py-2.5 text-center text-xs font-bold text-white shadow-2xl",
				children: toastMsg
			}),
			conversationAction && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[120] flex items-end justify-center bg-black/60 p-4",
				onClick: () => {
					if (removingConv) return;
					setConfirmingRemoveConv(false);
					setConversationAction(null);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-full max-w-md rounded-2xl border border-white/10 bg-[#171022] p-4 shadow-2xl",
					onClick: (e) => e.stopPropagation(),
					children: !confirmingRemoveConv ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-3 text-sm font-bold text-white",
							children: "Chat options"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-rose-300 hover:bg-rose-500/10",
							onClick: () => setConfirmingRemoveConv(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 17 }), " Delete / Remove Chat"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "mt-1 w-full rounded-xl px-3 py-2 text-sm text-zinc-300 hover:bg-white/5",
							onClick: () => {
								setConfirmingRemoveConv(false);
								setConversationAction(null);
							},
							children: "Cancel"
						})
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-1.5 text-sm font-bold text-white",
							children: "Remove conversation?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mb-4 text-xs leading-relaxed text-zinc-400",
							children: [
								"Remove chat with",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-white",
									children: conversationAction.isGroup ? conversationAction.groupName : conversationAction.user?.displayName || "this user"
								}),
								" ",
								"and its history from your inbox?"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: removingConv,
								className: "flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-xs font-semibold text-zinc-200 hover:bg-white/10 disabled:opacity-50",
								onClick: () => setConfirmingRemoveConv(false),
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: removingConv,
								className: "flex-1 rounded-xl bg-rose-600 px-3 py-2.5 text-xs font-bold text-white hover:bg-rose-500 disabled:opacity-50",
								onClick: async () => {
									const selected = conversationAction;
									if (!selected || removingConv) return;
									setRemovingConv(true);
									try {
										if (selected.id.startsWith("local_")) setLocalGroups((prev) => prev.filter((item) => item.id !== selected.id));
										else {
											await removeConversationForMe(selected.id);
											setFirebaseChats((prev) => prev.filter((item) => item.id !== selected.id));
										}
										setConfirmingRemoveConv(false);
										setConversationAction(null);
										showToast("Chat removed from your inbox.");
									} catch (error) {
										showToast(getFriendlyChatErrorMessage(error, "Unable to remove this chat. Please try again."));
									} finally {
										setRemovingConv(false);
									}
								},
								children: removingConv ? "Removing..." : "Delete Chat"
							})]
						})
					] })
				})
			}),
			showNew && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-30 flex items-end bg-black/70",
				onClick: () => setShowNew(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "flex max-h-[82dvh] w-full flex-col rounded-t-3xl border border-purple-400/30 bg-[#170d26] p-5 pb-[max(24px,var(--app-safe-bottom,0px))]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3 flex items-center justify-between shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg font-black",
								children: "Select User to Chat"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-400",
								children: "Tap any user ID to open chat & send a message"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowNew(false),
								className: "rounded-full p-1.5 hover:bg-white/10 cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 20 })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3 flex items-center gap-2 rounded-2xl border border-purple-400/30 bg-[#241436] px-3 shrink-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
									size: 16,
									className: "text-fuchsia-300 shrink-0"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									autoFocus: true,
									value: newModalQuery,
									onChange: (e) => setNewModalQuery(e.target.value),
									placeholder: "Search name, @username or AM ID...",
									className: "h-11 min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-zinc-400"
								}),
								newModalQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setNewModalQuery(""),
									className: "cursor-pointer text-zinc-400",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 15 })
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-3 flex-1 min-h-0 overflow-y-auto rounded-2xl border border-purple-400/15 bg-[#120920] p-2 space-y-1",
							children: userSearchLoading && foundUsers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "py-6 text-center text-xs text-purple-300",
								children: "Loading users…"
							}) : foundUsers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "py-6 text-center text-xs text-zinc-500",
								children: "No users found for this search."
							}) : foundUsers.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => openUser(u),
								className: "flex w-full items-center gap-3 rounded-xl p-2.5 text-left hover:bg-white/5 transition-colors cursor-pointer",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: resolveUserAvatar(u.id, u.avatar),
										alt: "",
										referrerPolicy: "no-referrer",
										onError: (e) => handleAvatarImgError(e, FALLBACK_AVATAR),
										className: "h-10 w-10 rounded-full object-cover border border-purple-400/30 bg-[#1F1235] shrink-0"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
											className: "block truncate text-sm text-white",
											children: u.displayName
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", {
											className: "block truncate text-[11px] text-zinc-400",
											children: [
												u.username ? `@${u.username.replace(/^@/, "")}` : "User",
												" ",
												u.uniqueId ? `· ID: ${u.uniqueId}` : ""
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 px-3 py-1.5 text-xs font-bold text-white shrink-0",
										children: "Select"
									})
								]
							}, u.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setShowGroup(true);
								setShowNew(false);
							},
							className: "flex shrink-0 w-full items-center gap-3 rounded-2xl border border-purple-400/20 bg-[#241436] p-3.5 text-left cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "text-purple-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
								className: "block text-sm",
								children: "Create a group chat"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
								className: "text-zinc-400",
								children: "Invite multiple members and chat together"
							})] })]
						})
					]
				})
			}),
			showGroup && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-40 flex items-end bg-black/70",
				onClick: () => setShowGroup(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "max-h-[85dvh] w-full overflow-y-auto rounded-t-3xl border border-purple-400/30 bg-[#170d26] p-5 pb-[max(24px,var(--app-safe-bottom,0px))]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-4 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg font-black",
								children: "Create group"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowGroup(false),
								className: "cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: groupName,
							onChange: (e) => setGroupName(e.target.value),
							placeholder: "Group name",
							className: "mb-4 h-12 w-full rounded-xl border border-purple-400/25 bg-[#241436] px-4 text-sm outline-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mb-2 text-xs font-bold text-purple-200",
							children: [
								"Add members (",
								directoryUsers.length,
								" registered users)"
							]
						}),
						directoryUsers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "py-4 text-xs text-zinc-400",
							children: "No other registered users found yet."
						}) : directoryUsers.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSelectedMembers((prev) => prev.includes(u.id) ? prev.filter((x) => x !== u.id) : [...prev, u.id]),
							className: "flex w-full items-center gap-3 rounded-xl p-2 text-left cursor-pointer hover:bg-white/5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: resolveUserAvatar(u.id, u.avatar),
									alt: "",
									referrerPolicy: "no-referrer",
									onError: (e) => handleAvatarImgError(e, FALLBACK_AVATAR),
									className: "h-10 w-10 rounded-full object-cover bg-[#1F1235]"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex-1 text-sm",
									children: [u.displayName, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", {
										className: "block text-zinc-500",
										children: [
											"@",
											u.username,
											" ",
											u.uniqueId ? `· ${u.uniqueId}` : ""
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `flex h-5 w-5 items-center justify-center rounded-full border ${selectedMembers.includes(u.id) ? "border-purple-400 bg-purple-600" : "border-zinc-600"}`,
									children: selectedMembers.includes(u.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 13 })
								})
							]
						}, u.id)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: createGroup,
							disabled: !groupName.trim() || selectedMembers.length === 0,
							className: "mt-4 w-full rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 py-3 text-sm font-bold disabled:opacity-40 cursor-pointer",
							children: [
								"Create group · ",
								selectedMembers.length,
								" selected"
							]
						})
					]
				})
			})
		]
	});
};
var EmptyState = ({ title, subtitle }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "flex flex-col items-center px-8 py-16 text-center",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-4 rounded-full border border-purple-400/20 bg-purple-500/10 p-5 text-purple-300",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { size: 30 })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "font-bold",
			children: title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-xs text-zinc-500",
			children: subtitle
		})
	]
});
export { ChatScreen };

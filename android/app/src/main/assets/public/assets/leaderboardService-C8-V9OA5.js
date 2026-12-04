import { r as __exportAll } from "./rolldown-runtime-DQp2zzRu.js";
import { $ as doc, B as orderBy, C as signInWithEmailAndPassword, D as updateCurrentUser, E as signOut, F as getDocFromServer, G as runTransaction, H as persistentMultipleTabManager, I as getDocs, J as where, K as setDoc, L as limit, M as deleteDoc, N as getDoc, O as updatePassword, P as getDocFromCache, Q as collection, R as memoryLocalCache, S as signInWithCustomToken, T as signInWithRedirect, U as persistentSingleTabManager, V as persistentLocalCache, W as query, Y as writeBatch, a as getFunctions, at as deleteApp, b as sendPasswordResetEmail, c as GoogleAuthProvider, ct as initializeApp, d as getAuth, et as enableNetwork, f as getRedirectResult, h as linkWithCredential, it as serverTimestamp, j as addDoc, k as FirebaseAuthentication, l as browserLocalPersistence, m as initializeAuth, nt as increment, ot as getApp, p as indexedDBLocalPersistence, q as updateDoc, rt as initializeFirestore, s as EmailAuthProvider, st as getApps, tt as getFirestore, u as createUserWithEmailAndPassword, v as reload, w as signInWithPopup, x as signInWithCredential, y as sendEmailVerification, z as onSnapshot } from "./vendor-firebase-C0sFCUbC.js";
import { a as __vitePreload, l as registerPlugin, o as Capacitor } from "./vendor-capacitor-BGfyiHk1.js";
var firebase_applet_config_default = {
	projectId: "gen-lang-client-0468444352",
	appId: "1:723931015485:web:f98e87d67150c51109fd54",
	apiKey: "AIzaSyBvTPyVnoubFs9J36o4thMhta5-NYUWPn0",
	authDomain: "gen-lang-client-0468444352.firebaseapp.com",
	firestoreDatabaseId: "ai-studio-alphamatelivepar-88a3637b-56a3-47f2-a3ab-b67bf1702cff",
	storageBucket: "gen-lang-client-0468444352.firebasestorage.app",
	messagingSenderId: "723931015485",
	measurementId: "",
	oAuthClientId: "723931015485-qp013uftulftmkk56odo4em0166uk02b.apps.googleusercontent.com",
	recaptchaSiteKey: ""
};
// src/utils/imageCompressor.ts
/**
* Image compression utility to ensure uploaded user photos
* (avatars, cover images, party room visuals) are lightweight (< 50KB)
* and strictly conform to Firestore's 1MB document size limit.
*/
async function compressImage(file, maxWidth = 400, maxHeight = 400, quality = .75) {
	return new Promise((resolve, reject) => {
		if (!file.type.startsWith("image/") || file.type.includes("svg")) {
			const reader = new FileReader();
			reader.onload = () => resolve(reader.result);
			reader.onerror = reject;
			reader.readAsDataURL(file);
			return;
		}
		const reader = new FileReader();
		reader.onload = (e) => {
			const img = new Image();
			img.onload = () => {
				let width = img.width;
				let height = img.height;
				if (width > height) {
					if (width > maxWidth) {
						height = Math.round(height * maxWidth / width);
						width = maxWidth;
					}
				} else if (height > maxHeight) {
					width = Math.round(width * maxHeight / height);
					height = maxHeight;
				}
				const canvas = document.createElement("canvas");
				canvas.width = Math.max(width, 1);
				canvas.height = Math.max(height, 1);
				const ctx = canvas.getContext("2d");
				if (!ctx) {
					resolve(e.target?.result);
					return;
				}
				ctx.drawImage(img, 0, 0, width, height);
				resolve(canvas.toDataURL("image/jpeg", quality));
			};
			img.onerror = () => {
				resolve(e.target?.result);
			};
			img.src = e.target?.result;
		};
		reader.onerror = reject;
		reader.readAsDataURL(file);
	});
}
/**
* Truncates or replaces oversized data URLs (> 50KB)
* with a reliable standard avatar or placeholder to guard Firestore writes
*/
function sanitizeAvatarString(avatarStr, fallback = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80") {
	if (!avatarStr || typeof avatarStr !== "string") return fallback;
	if (avatarStr.startsWith("data:") && avatarStr.length > 6e4) return fallback;
	return avatarStr;
}
// src/services/adminModerationService.ts
var OFFICIAL_ADMIN_EMAIL = "alphamateapp@gmail.com";
/**
* Keys on `users/{uid}` that are strictly controlled by the Admin Panel / Super Admin.
* Regular user client profile syncs must strip these so normal profile edits never fail
* Firestore security rules and cannot accidentally overwrite Admin moderation state.
*/
var ADMIN_PROTECTED_USER_FIELDS = /* @__PURE__ */ new Set([
	"isBlocked",
	"blocked",
	"isBanned",
	"banned",
	"blockReason",
	"banReason",
	"blockedAt",
	"blockedAtMs",
	"blockedBy",
	"blockedByName",
	"blockMessage",
	"isSuspended",
	"suspended",
	"suspensionReason",
	"suspendReason",
	"suspensionDuration",
	"suspensionHours",
	"suspensionDays",
	"suspendedAt",
	"suspendedAtMs",
	"suspensionStartAt",
	"suspendedUntil",
	"suspensionExpiresAt",
	"suspensionExpiry",
	"isPermanentSuspension",
	"permanentSuspension",
	"suspensionMessage",
	"suspendedBy",
	"liveDisabled",
	"liveSuspended",
	"liveRestricted",
	"liveBanned",
	"liveAccess",
	"canGoLive",
	"liveRestrictionReason",
	"liveSuspensionReason",
	"liveRestrictionDuration",
	"liveSuspendedAt",
	"liveSuspendedUntil",
	"liveExpiresAt",
	"liveRestrictionMessage",
	"liveRestrictedBy",
	"partyDisabled",
	"partySuspended",
	"partyRestricted",
	"partyBanned",
	"partyAccess",
	"canJoinParty",
	"canCreateParty",
	"partyRestrictionReason",
	"partySuspensionReason",
	"partyRestrictionDuration",
	"partyRestrictedAt",
	"partySuspendedUntil",
	"partyExpiresAt",
	"partyRestrictionMessage",
	"partyRestrictedBy",
	"moderation",
	"restrictions",
	"warnings",
	"latestWarning",
	"activeWarning",
	"lastAdminAction",
	"adminActions",
	"isVerified",
	"blueTick",
	"hasBlueTick",
	"verificationStatus",
	"verificationReason",
	"verificationUpdatedAt",
	"verificationUpdatedBy",
	"verifiedBy",
	"verifiedAt",
	"agencyId",
	"hostAgencyId",
	"agencyName",
	"hostAgencyName",
	"agencyCode",
	"hostAgencyCode",
	"agencyTag",
	"hostAgencyTag",
	"hostAgencyStatus",
	"isAgencyHost",
	"agencyOwnerId",
	"agencyOwnerName",
	"agencyJoinedAt"
]);
function isOfficialAdminAuthUser() {
	const email = auth.currentUser?.email?.trim().toLowerCase();
	return Boolean(email && email === OFFICIAL_ADMIN_EMAIL && auth.currentUser?.emailVerified);
}
/**
* Strips Admin-controlled moderation and verification fields from non-admin client profile updates.
*/
function stripAdminProtectedUserFields(payload, options) {
	if (isOfficialAdminAuthUser()) return payload;
	const cleaned = {};
	for (const [key, value] of Object.entries(payload)) {
		if (ADMIN_PROTECTED_USER_FIELDS.has(key)) {
			if (options?.isNewUserDoc && key === "isVerified" && value === false) cleaned[key] = false;
			continue;
		}
		if (key === "accountStatus") {
			const s = String(value || "").toLowerCase();
			if (s === "blocked" || s === "banned" || s === "suspended") continue;
			if (s !== "deactivated" && s !== "pending_deletion" && s !== "permanently_deleted") continue;
		}
		cleaned[key] = value;
	}
	return cleaned;
}
/**
* Robustly parses Firestore Timestamp, {seconds}, epoch ms, epoch sec, Date, or ISO string to epoch ms.
*/
function parseFirestoreTimestampMs(value) {
	if (value === null || value === void 0 || value === "") return null;
	if (typeof value === "number") {
		if (!Number.isFinite(value) || value <= 0) return null;
		return value < 1e11 ? Math.round(value * 1e3) : Math.round(value);
	}
	if (value instanceof Date) {
		const ms = value.getTime();
		return Number.isFinite(ms) ? ms : null;
	}
	if (typeof value === "object") {
		if (typeof value.toMillis === "function") try {
			const ms = value.toMillis();
			return Number.isFinite(ms) ? ms : null;
		} catch {
			return null;
		}
		const secs = typeof value.seconds === "number" ? value.seconds : typeof value._seconds === "number" ? value._seconds : null;
		if (secs !== null && Number.isFinite(secs)) {
			const nanos = typeof value.nanoseconds === "number" ? value.nanoseconds : typeof value._nanoseconds === "number" ? value._nanoseconds : 0;
			return Math.round(secs * 1e3 + nanos / 1e6);
		}
	}
	if (typeof value === "string") {
		const trimmed = value.trim();
		if (!trimmed) return null;
		if (/^\d+$/.test(trimmed)) {
			const n = Number(trimmed);
			if (Number.isFinite(n) && n > 0) return n < 1e11 ? Math.round(n * 1e3) : Math.round(n);
		}
		const parsed = Date.parse(trimmed);
		return Number.isFinite(parsed) ? parsed : null;
	}
	return null;
}
function formatAdminDateTime(ms) {
	if (!ms || !Number.isFinite(ms)) return "Not specified";
	try {
		return new Date(ms).toLocaleString(void 0, {
			year: "numeric",
			month: "short",
			day: "numeric",
			hour: "2-digit",
			minute: "2-digit"
		});
	} catch {
		return new Date(ms).toISOString();
	}
}
function formatRelativeNotificationTime(ms) {
	if (!ms || !Number.isFinite(ms)) return "Just now";
	const diffSec = Math.max(0, Math.floor((Date.now() - ms) / 1e3));
	if (diffSec < 60) return "Just now";
	if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
	if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
	if (diffSec < 604800) return `${Math.floor(diffSec / 86400)}d ago`;
	return new Date(ms).toLocaleDateString();
}
function formatRemainingTime(expiresAtMs, nowMs = Date.now()) {
	if (!expiresAtMs || !Number.isFinite(expiresAtMs)) return "";
	const diffMs = Math.max(0, expiresAtMs - nowMs);
	if (diffMs <= 0) return "Expired — restoring access...";
	const totalSec = Math.floor(diffMs / 1e3);
	const days = Math.floor(totalSec / 86400);
	const hours = Math.floor(totalSec % 86400 / 3600);
	const minutes = Math.floor(totalSec % 3600 / 60);
	const seconds = totalSec % 60;
	const parts = [];
	if (days > 0) parts.push(`${days}d`);
	if (hours > 0 || days > 0) parts.push(`${hours}h`);
	if (minutes > 0 || hours > 0 || days > 0) parts.push(`${minutes}m`);
	parts.push(`${seconds}s`);
	return parts.join(" ");
}
function formatDurationLabel(rawDuration, startedAtMs, expiresAtMs, isPermanent) {
	if (isPermanent) return "Permanent";
	if (typeof rawDuration === "string" && rawDuration.trim()) {
		const cleaned = rawDuration.trim();
		if (/^perm/i.test(cleaned)) return "Permanent";
		return cleaned;
	}
	if (typeof rawDuration === "number" && Number.isFinite(rawDuration) && rawDuration > 0) {
		if (rawDuration >= 24 && rawDuration % 24 === 0) {
			const days = rawDuration / 24;
			return `${days} ${days === 1 ? "Day" : "Days"}`;
		}
		return `${rawDuration} ${rawDuration === 1 ? "Hour" : "Hours"}`;
	}
	if (startedAtMs && expiresAtMs && expiresAtMs > startedAtMs) {
		const diffMin = Math.round((expiresAtMs - startedAtMs) / 6e4);
		if (diffMin < 60) return `${Math.max(1, diffMin)} Minutes`;
		const diffHours = Math.round(diffMin / 60);
		if (diffHours < 24) return `${diffHours} ${diffHours === 1 ? "Hour" : "Hours"}`;
		const diffDays = Math.round(diffHours / 24);
		return `${diffDays} ${diffDays === 1 ? "Day" : "Days"}`;
	}
	return "Until Admin Review";
}
function firstNonEmptyString(...candidates) {
	for (const c of candidates) if (typeof c === "string" && c.trim().length > 0) return c.trim();
}
function resolveAdminLabel(obj, fallbackObj) {
	const adminName = firstNonEmptyString(obj?.adminName, obj?.actedByName, obj?.performedByName, obj?.issuedByName, obj?.blockedByName, obj?.suspendedByName, obj?.moderatorName, obj?.adminLabel, obj?.byName, obj?.admin, obj?.actedBy, obj?.performedBy, obj?.issuedBy, obj?.blockedBy, obj?.suspendedBy, fallbackObj?.adminName, fallbackObj?.adminLabel, fallbackObj?.blockedByName, fallbackObj?.suspendedByName, fallbackObj?.blockedBy, fallbackObj?.suspendedBy) || "Alpha Mate Admin";
	const adminEmail = firstNonEmptyString(obj?.adminEmail, obj?.performedByEmail, obj?.actedByEmail, fallbackObj?.adminEmail);
	return {
		adminName,
		adminLabel: firstNonEmptyString(obj?.adminLabel, obj?.adminRole, fallbackObj?.adminLabel) || (adminName.toLowerCase().includes("super") ? "Alpha Mate Super Admin" : adminName.toLowerCase().includes("admin") ? adminName : `${adminName} (Alpha Mate Admin)`),
		adminEmail
	};
}
function isRestrictionStatusString(val) {
	if (typeof val !== "string") return false;
	const s = val.trim().toLowerCase();
	return s === "suspended" || s === "disabled" || s === "restricted" || s === "blocked" || s === "banned" || s === "revoked" || s === "off";
}
function isRestoredStatusString(val) {
	if (typeof val !== "string") return false;
	const s = val.trim().toLowerCase();
	return s === "active" || s === "enabled" || s === "restored" || s === "allowed" || s === "normal";
}
/**
* Resolves the user's Blue Tick verification status cleanly from Firestore user profile fields.
* Never conflates email verification with Blue Tick verification.
*/
function resolveUserBlueTickVerified(rawUser, fallback = false) {
	if (!rawUser || typeof rawUser !== "object") return fallback;
	const modVer = rawUser.moderation?.verification || rawUser.verification || null;
	if (typeof modVer?.isVerified === "boolean") return modVer.isVerified;
	if (typeof modVer?.blueTick === "boolean") return modVer.blueTick;
	if (typeof modVer?.enabled === "boolean") return modVer.enabled;
	if (typeof rawUser.blueTick === "boolean") return rawUser.blueTick;
	if (typeof rawUser.hasBlueTick === "boolean") return rawUser.hasBlueTick;
	const vStatus = firstNonEmptyString(rawUser.verificationStatus, modVer?.status, rawUser.moderation?.verificationStatus)?.toLowerCase();
	if (vStatus) {
		if ([
			"verified",
			"approved",
			"active",
			"granted",
			"blue_tick",
			"enabled"
		].includes(vStatus)) return true;
		if ([
			"removed",
			"revoked",
			"unverified",
			"rejected",
			"disabled",
			"none",
			"false"
		].includes(vStatus)) return false;
	}
	if (typeof rawUser.isVerified === "boolean") return rawUser.isVerified;
	return fallback;
}
/**
* Resolves the user's automatic Green Tick (account/email verification) status from Firestore profile fields.
* Automatically active for any user who has completed email OTP, Firebase email verification, or Google/Apple sign-in.
*/
function resolveUserGreenTickVerified(rawUser, fallback = false) {
	if (!rawUser || typeof rawUser !== "object") return fallback;
	if (rawUser.greenTick === true) return true;
	if (rawUser.isAccountVerified === true || rawUser.accountVerified === true) return true;
	if (rawUser.emailOtpVerified === true || rawUser.emailVerified === true) return true;
	if (typeof rawUser.emailOtpVerifiedAt === "string" && rawUser.emailOtpVerifiedAt.trim().length > 0) return true;
	const provider = String(rawUser.authProvider || "").trim().toLowerCase();
	if (provider === "google" || provider === "apple") return true;
	if (rawUser.greenTick === false || rawUser.isAccountVerified === false) return false;
	return fallback;
}
/**
* Parses all Admin moderation & verification states from a Firestore `users/{uid}` document.
* Compatible with both flat fields and nested `moderation` / `restrictions` objects written by
* the existing Alpha Mate Admin Panel / Super Admin Dashboard.
*/
function parseAdminModerationState(rawUser, nowMs = Date.now()) {
	const u = rawUser && typeof rawUser === "object" ? rawUser : {};
	const mod = u.moderation && typeof u.moderation === "object" ? u.moderation : {};
	const res = u.restrictions && typeof u.restrictions === "object" ? u.restrictions : {};
	const accountStatusRaw = String(u.accountStatus || u.status || mod.accountStatus || "").trim().toLowerCase();
	const blockObj = mod.accountBlock && typeof mod.accountBlock === "object" && mod.accountBlock || mod.block && typeof mod.block === "object" && mod.block || res.accountBlock && typeof res.accountBlock === "object" && res.accountBlock || res.block && typeof res.block === "object" && res.block || (res.account && typeof res.account === "object" && res.account.blocked ? res.account : null) || null;
	const isBlockFlagged = Boolean(accountStatusRaw === "blocked" || accountStatusRaw === "banned" || u.isBlocked === true || u.blocked === true || u.isBanned === true || u.banned === true || mod.isBlocked === true || mod.blocked === true || mod.isBanned === true || blockObj?.active === true || blockObj?.isBlocked === true || blockObj?.blocked === true || blockObj?.status === "blocked" || blockObj?.status === "banned");
	let accountBlock = null;
	if (isBlockFlagged) {
		const adminInfo = resolveAdminLabel(blockObj, u);
		const startedAtMs = parseFirestoreTimestampMs(blockObj?.blockedAt ?? blockObj?.startedAt ?? blockObj?.createdAt ?? blockObj?.actionDate ?? u.blockedAt ?? u.blockedAtMs ?? u.bannedAt ?? mod.blockedAt);
		accountBlock = {
			isActive: true,
			scope: "account",
			actionKind: "account_blocked",
			title: "YOUR ACCOUNT HAS BEEN BLOCKED",
			actionTaken: firstNonEmptyString(blockObj?.actionTaken, blockObj?.action, "Account Blocked by Admin") || "Account Blocked by Admin",
			reason: firstNonEmptyString(blockObj?.reason, u.blockReason, u.banReason, mod.blockReason, u.lastAdminAction?.reason, "Violation of Alpha Mate community safety guidelines.") || "Violation of Alpha Mate community safety guidelines.",
			adminName: adminInfo.adminName,
			adminLabel: adminInfo.adminLabel,
			adminEmail: adminInfo.adminEmail,
			adminMessage: firstNonEmptyString(blockObj?.adminMessage, blockObj?.message, blockObj?.note, u.blockMessage, mod.blockMessage, u.adminMessage),
			duration: "Permanent until Admin unblock",
			startedAtMs,
			expiresAtMs: null,
			isPermanent: true,
			currentStatus: "Blocked",
			actionId: firstNonEmptyString(blockObj?.actionId, blockObj?.id)
		};
	}
	const suspendObj = mod.accountSuspension && typeof mod.accountSuspension === "object" && mod.accountSuspension || mod.suspension && typeof mod.suspension === "object" && mod.suspension || res.accountSuspension && typeof res.accountSuspension === "object" && res.accountSuspension || res.suspension && typeof res.suspension === "object" && res.suspension || (res.account && typeof res.account === "object" && (res.account.suspended || res.account.isSuspended) ? res.account : null) || null;
	const isSuspendFlagged = Boolean(accountStatusRaw === "suspended" || u.isSuspended === true || u.suspended === true || mod.isSuspended === true || mod.suspended === true || suspendObj?.active === true || suspendObj?.isSuspended === true || suspendObj?.suspended === true || suspendObj?.status === "suspended");
	let accountSuspension = null;
	if (isSuspendFlagged) {
		const adminInfo = resolveAdminLabel(suspendObj, u);
		const startedAtMs = parseFirestoreTimestampMs(suspendObj?.startedAt ?? suspendObj?.suspendedAt ?? suspendObj?.startTime ?? suspendObj?.createdAt ?? u.suspendedAt ?? u.suspendedAtMs ?? u.suspensionStartAt ?? mod.suspendedAt);
		let expiresAtMs = parseFirestoreTimestampMs(suspendObj?.expiresAt ?? suspendObj?.expiresAtMs ?? suspendObj?.suspendedUntil ?? suspendObj?.expiryDate ?? suspendObj?.endTime ?? u.suspendedUntil ?? u.suspensionExpiresAt ?? u.suspensionExpiry ?? mod.suspendedUntil ?? mod.suspensionExpiresAt);
		const rawDuration = suspendObj?.duration ?? suspendObj?.suspensionDuration ?? u.suspensionDuration ?? mod.suspensionDuration ?? (typeof suspendObj?.durationHours === "number" ? `${suspendObj.durationHours} Hours` : typeof u.suspensionHours === "number" ? `${u.suspensionHours} Hours` : typeof suspendObj?.durationDays === "number" ? `${suspendObj.durationDays} Days` : typeof u.suspensionDays === "number" ? `${u.suspensionDays} Days` : void 0);
		if (!expiresAtMs && startedAtMs) {
			const hours = Number(suspendObj?.durationHours ?? u.suspensionHours ?? 0);
			const days = Number(suspendObj?.durationDays ?? u.suspensionDays ?? 0);
			if (hours > 0) expiresAtMs = startedAtMs + hours * 3600 * 1e3;
			else if (days > 0) expiresAtMs = startedAtMs + days * 86400 * 1e3;
		}
		const isPermanent = Boolean(suspendObj?.isPermanent === true || suspendObj?.permanent === true || u.isPermanentSuspension === true || u.permanentSuspension === true || mod.isPermanentSuspension === true || typeof rawDuration === "string" && /^perm/i.test(rawDuration.trim())) || !expiresAtMs;
		const hasExpired = !isPermanent && Boolean(expiresAtMs && nowMs >= expiresAtMs);
		accountSuspension = {
			isActive: !hasExpired,
			hasExpired,
			scope: "account",
			actionKind: "account_suspended",
			title: "YOUR ACCOUNT HAS BEEN SUSPENDED",
			actionTaken: firstNonEmptyString(suspendObj?.actionTaken, suspendObj?.action, isPermanent ? "Permanent Account Suspension" : "Temporary Account Suspension") || "Account Suspension",
			reason: firstNonEmptyString(suspendObj?.reason, u.suspensionReason, u.suspendReason, mod.suspensionReason, u.lastAdminAction?.reason, "Your account was suspended by Alpha Mate moderation.") || "Your account was suspended by Alpha Mate moderation.",
			adminName: adminInfo.adminName,
			adminLabel: adminInfo.adminLabel,
			adminEmail: adminInfo.adminEmail,
			adminMessage: firstNonEmptyString(suspendObj?.adminMessage, suspendObj?.message, suspendObj?.note, u.suspensionMessage, mod.suspensionMessage, u.adminMessage),
			duration: formatDurationLabel(rawDuration, startedAtMs, expiresAtMs, isPermanent),
			startedAtMs,
			expiresAtMs: isPermanent ? null : expiresAtMs,
			isPermanent,
			currentStatus: hasExpired ? "Active (Suspension Expired)" : isPermanent ? "Permanently Suspended" : "Temporarily Suspended",
			actionId: firstNonEmptyString(suspendObj?.actionId, suspendObj?.id)
		};
	}
	const liveObj = mod.liveRestriction && typeof mod.liveRestriction === "object" && mod.liveRestriction || mod.live && typeof mod.live === "object" && mod.live || res.live && typeof res.live === "object" && res.live || res.liveStreaming && typeof res.liveStreaming === "object" && res.liveStreaming || null;
	const isLiveFlagged = Boolean(!isRestoredStatusString(u.liveAccess) && (u.liveDisabled === true || u.liveSuspended === true || u.liveRestricted === true || u.liveBanned === true || u.canGoLive === false || isRestrictionStatusString(u.liveAccess) || mod.liveDisabled === true || mod.liveSuspended === true || mod.liveRestricted === true || liveObj?.active === true || liveObj?.suspended === true || liveObj?.disabled === true || liveObj?.restricted === true || liveObj?.canGoLive === false || isRestrictionStatusString(liveObj?.status)));
	let liveRestriction = null;
	if (isLiveFlagged) {
		const adminInfo = resolveAdminLabel(liveObj, u);
		const startedAtMs = parseFirestoreTimestampMs(liveObj?.startedAt ?? liveObj?.suspendedAt ?? liveObj?.restrictedAt ?? liveObj?.createdAt ?? u.liveSuspendedAt ?? u.liveRestrictedAt ?? mod.liveSuspendedAt);
		let expiresAtMs = parseFirestoreTimestampMs(liveObj?.expiresAt ?? liveObj?.expiresAtMs ?? liveObj?.suspendedUntil ?? liveObj?.expiryDate ?? u.liveSuspendedUntil ?? u.liveExpiresAt ?? mod.liveSuspendedUntil);
		const rawDuration = liveObj?.duration ?? liveObj?.suspensionDuration ?? u.liveRestrictionDuration ?? mod.liveRestrictionDuration;
		if (!expiresAtMs && startedAtMs) {
			const hours = Number(liveObj?.durationHours ?? 0);
			const days = Number(liveObj?.durationDays ?? 0);
			if (hours > 0) expiresAtMs = startedAtMs + hours * 3600 * 1e3;
			else if (days > 0) expiresAtMs = startedAtMs + days * 86400 * 1e3;
		}
		const isPermanent = Boolean(liveObj?.isPermanent === true || liveObj?.permanent === true || typeof rawDuration === "string" && /^perm/i.test(rawDuration.trim())) || !expiresAtMs;
		const hasExpired = !isPermanent && Boolean(expiresAtMs && nowMs >= expiresAtMs);
		liveRestriction = {
			isActive: !hasExpired,
			hasExpired,
			scope: "live",
			actionKind: "live_suspended",
			title: "YOUR LIVE ACCESS HAS BEEN SUSPENDED",
			actionTaken: firstNonEmptyString(liveObj?.actionTaken, liveObj?.action, "Live Streaming Access Suspended") || "Live Streaming Access Suspended",
			reason: firstNonEmptyString(liveObj?.reason, u.liveRestrictionReason, u.liveSuspensionReason, mod.liveRestrictionReason, "Live streaming privileges were suspended by Admin.") || "Live streaming privileges were suspended by Admin.",
			adminName: adminInfo.adminName,
			adminLabel: adminInfo.adminLabel,
			adminEmail: adminInfo.adminEmail,
			adminMessage: firstNonEmptyString(liveObj?.adminMessage, liveObj?.message, liveObj?.note, u.liveRestrictionMessage, mod.liveRestrictionMessage),
			duration: formatDurationLabel(rawDuration, startedAtMs, expiresAtMs, isPermanent),
			startedAtMs,
			expiresAtMs: isPermanent ? null : expiresAtMs,
			isPermanent,
			currentStatus: hasExpired ? "Live Access Active" : isPermanent ? "Live Access Suspended (Permanent)" : "Live Access Suspended",
			actionId: firstNonEmptyString(liveObj?.actionId, liveObj?.id)
		};
	}
	const partyObj = mod.partyRestriction && typeof mod.partyRestriction === "object" && mod.partyRestriction || mod.party && typeof mod.party === "object" && mod.party || res.party && typeof res.party === "object" && res.party || res.partyRooms && typeof res.partyRooms === "object" && res.partyRooms || null;
	const isPartyFlagged = Boolean(!isRestoredStatusString(u.partyAccess) && (u.partyDisabled === true || u.partySuspended === true || u.partyRestricted === true || u.partyBanned === true || u.canJoinParty === false || u.canCreateParty === false || isRestrictionStatusString(u.partyAccess) || mod.partyDisabled === true || mod.partySuspended === true || mod.partyRestricted === true || partyObj?.active === true || partyObj?.disabled === true || partyObj?.suspended === true || partyObj?.restricted === true || partyObj?.canJoinParty === false || partyObj?.canCreateParty === false || isRestrictionStatusString(partyObj?.status)));
	let partyRestriction = null;
	if (isPartyFlagged) {
		const adminInfo = resolveAdminLabel(partyObj, u);
		const startedAtMs = parseFirestoreTimestampMs(partyObj?.startedAt ?? partyObj?.restrictedAt ?? partyObj?.suspendedAt ?? partyObj?.createdAt ?? u.partyRestrictedAt ?? u.partySuspendedAt ?? mod.partyRestrictedAt);
		let expiresAtMs = parseFirestoreTimestampMs(partyObj?.expiresAt ?? partyObj?.expiresAtMs ?? partyObj?.suspendedUntil ?? partyObj?.expiryDate ?? u.partySuspendedUntil ?? u.partyExpiresAt ?? mod.partySuspendedUntil);
		const rawDuration = partyObj?.duration ?? partyObj?.suspensionDuration ?? u.partyRestrictionDuration ?? mod.partyRestrictionDuration;
		if (!expiresAtMs && startedAtMs) {
			const hours = Number(partyObj?.durationHours ?? 0);
			const days = Number(partyObj?.durationDays ?? 0);
			if (hours > 0) expiresAtMs = startedAtMs + hours * 3600 * 1e3;
			else if (days > 0) expiresAtMs = startedAtMs + days * 86400 * 1e3;
		}
		const isPermanent = Boolean(partyObj?.isPermanent === true || partyObj?.permanent === true || typeof rawDuration === "string" && /^perm/i.test(rawDuration.trim())) || !expiresAtMs;
		const hasExpired = !isPermanent && Boolean(expiresAtMs && nowMs >= expiresAtMs);
		partyRestriction = {
			isActive: !hasExpired,
			hasExpired,
			scope: "party",
			actionKind: "party_restricted",
			title: "YOUR PARTY ACCESS HAS BEEN RESTRICTED",
			actionTaken: firstNonEmptyString(partyObj?.actionTaken, partyObj?.action, "Party Room Access Restricted") || "Party Room Access Restricted",
			reason: firstNonEmptyString(partyObj?.reason, u.partyRestrictionReason, u.partySuspensionReason, mod.partyRestrictionReason, "Party Room creation and participation were restricted by Admin.") || "Party Room creation and participation were restricted by Admin.",
			adminName: adminInfo.adminName,
			adminLabel: adminInfo.adminLabel,
			adminEmail: adminInfo.adminEmail,
			adminMessage: firstNonEmptyString(partyObj?.adminMessage, partyObj?.message, partyObj?.note, u.partyRestrictionMessage, mod.partyRestrictionMessage),
			duration: formatDurationLabel(rawDuration, startedAtMs, expiresAtMs, isPermanent),
			startedAtMs,
			expiresAtMs: isPermanent ? null : expiresAtMs,
			isPermanent,
			currentStatus: hasExpired ? "Party Access Active" : isPermanent ? "Party Access Restricted (Permanent)" : "Party Access Restricted",
			actionId: firstNonEmptyString(partyObj?.actionId, partyObj?.id)
		};
	}
	let latestWarning = null;
	const rawWarnCandidate = (u.latestWarning && typeof u.latestWarning === "object" ? u.latestWarning : null) || (u.activeWarning && typeof u.activeWarning === "object" ? u.activeWarning : null) || (mod.latestWarning && typeof mod.latestWarning === "object" ? mod.latestWarning : null) || (mod.warning && typeof mod.warning === "object" ? mod.warning : null) || (Array.isArray(u.warnings) && u.warnings.length > 0 ? u.warnings[u.warnings.length - 1] : null);
	if (rawWarnCandidate && typeof rawWarnCandidate === "object") {
		const adminInfo = resolveAdminLabel(rawWarnCandidate, u);
		const createdAtMs = parseFirestoreTimestampMs(rawWarnCandidate.createdAtMs ?? rawWarnCandidate.createdAt ?? rawWarnCandidate.issuedAt ?? rawWarnCandidate.timestamp) || Date.now();
		const message = firstNonEmptyString(rawWarnCandidate.message, rawWarnCandidate.warningMessage, rawWarnCandidate.adminMessage, rawWarnCandidate.text, rawWarnCandidate.reason);
		if (message) latestWarning = {
			id: firstNonEmptyString(rawWarnCandidate.id, rawWarnCandidate.warningId) || `profile_warn_${createdAtMs}`,
			title: firstNonEmptyString(rawWarnCandidate.title, "OFFICIAL ADMIN WARNING") || "OFFICIAL ADMIN WARNING",
			message,
			reason: firstNonEmptyString(rawWarnCandidate.reason, "Community Guidelines Notice") || "Community Guidelines Notice",
			adminName: adminInfo.adminName,
			adminLabel: adminInfo.adminLabel,
			adminEmail: adminInfo.adminEmail,
			createdAtMs,
			isRead: Boolean(rawWarnCandidate.isRead || rawWarnCandidate.acknowledged)
		};
	}
	const isVerified = resolveUserBlueTickVerified(u, false);
	const verObj = (mod.verification && typeof mod.verification === "object" ? mod.verification : u.verification) || null;
	const verificationStatus = firstNonEmptyString(u.verificationStatus, verObj?.status, isVerified ? "Verified (Blue Tick Active)" : "Not Verified") || (isVerified ? "Verified (Blue Tick Active)" : "Not Verified");
	const verificationReason = firstNonEmptyString(u.verificationReason, verObj?.reason, mod.verificationReason);
	const verificationAdmin = resolveAdminLabel(verObj, u);
	const verificationUpdatedAtMs = parseFirestoreTimestampMs(u.verificationUpdatedAt ?? verObj?.updatedAt ?? u.verifiedAt);
	const futureExpiries = [
		accountSuspension?.isActive ? accountSuspension.expiresAtMs : null,
		liveRestriction?.isActive ? liveRestriction.expiresAtMs : null,
		partyRestriction?.isActive ? partyRestriction.expiresAtMs : null
	].filter((ms) => typeof ms === "number" && ms > nowMs);
	const nextExpiryMs = futureExpiries.length > 0 ? Math.min(...futureExpiries) : null;
	const isAccountBlocked = Boolean(accountBlock?.isActive);
	const isAccountSuspended = Boolean(!isAccountBlocked && accountSuspension?.isActive);
	const isLiveRestricted = Boolean(liveRestriction?.isActive);
	const isPartyRestricted = Boolean(partyRestriction?.isActive);
	let currentAccountStatusLabel = "Active";
	if (isAccountBlocked) currentAccountStatusLabel = "Account Blocked";
	else if (isAccountSuspended) currentAccountStatusLabel = accountSuspension?.currentStatus || "Account Suspended";
	else if (isLiveRestricted && isPartyRestricted) currentAccountStatusLabel = "Live & Party Access Restricted";
	else if (isLiveRestricted) currentAccountStatusLabel = "Live Access Suspended";
	else if (isPartyRestricted) currentAccountStatusLabel = "Party Access Restricted";
	return {
		isAccountBlocked,
		isAccountSuspended,
		isLiveRestricted,
		isPartyRestricted,
		accountBlock,
		accountSuspension,
		liveRestriction,
		partyRestriction,
		latestWarning,
		isVerified,
		verificationStatus,
		verificationReason,
		verificationAdminName: verificationAdmin.adminLabel,
		verificationUpdatedAtMs,
		nextExpiryMs,
		currentAccountStatusLabel
	};
}
/**
* Determines whether a Firestore notification document is an Admin / Moderation action.
*/
function isAdminNotificationRecord(raw) {
	if (!raw || typeof raw !== "object") return false;
	if (raw.isAdminAction === true) return true;
	const type = String(raw.type || raw.actionType || raw.action || "").trim().toLowerCase();
	if ([
		"admin_action",
		"admin_warning",
		"warning",
		"moderation",
		"verification",
		"blue_tick",
		"bluetick",
		"account_blocked",
		"block",
		"ban",
		"account_unblocked",
		"unblock",
		"unban",
		"account_suspended",
		"suspend",
		"account_restored",
		"restore",
		"unsuspend",
		"live_restricted",
		"live_suspended",
		"live_disabled",
		"live_restored",
		"party_restricted",
		"party_disabled",
		"party_suspended",
		"party_restored",
		"access_restored"
	].includes(type)) return true;
	const cat = String(raw.category || "").trim().toLowerCase();
	if (cat === "admin" || cat === "moderation" || cat === "warning" || cat === "verification") return true;
	const sender = String(raw.senderId || "").trim().toLowerCase();
	if (sender === "admin" || sender === "super_admin" || sender === "alpha_admin" || sender === "moderation") return true;
	if (raw.actionType || raw.actionTaken || raw.moderationAction || raw.restrictionScope) return true;
	return false;
}
function inferAdminActionKind(raw) {
	const combined = `${raw.actionKind || ""} ${raw.actionType || ""} ${raw.type || ""} ${raw.action || ""} ${raw.title || ""}`.trim().toLowerCase();
	if (combined.includes("unblock") || combined.includes("unban")) return {
		actionKind: "account_unblocked",
		eventType: "access_restored",
		scope: "account",
		defaultTitle: "YOUR ACCOUNT HAS BEEN RESTORED",
		defaultActionTaken: "Account Unblocked by Admin",
		defaultStatus: "Active"
	};
	if (combined.includes("block") || combined.includes("ban")) {
		if (combined.includes("live")) return {
			actionKind: "live_suspended",
			eventType: "live_restricted",
			scope: "live",
			defaultTitle: "YOUR LIVE ACCESS HAS BEEN SUSPENDED",
			defaultActionTaken: "Live Streaming Access Suspended",
			defaultStatus: "Live Access Suspended"
		};
		if (combined.includes("party")) return {
			actionKind: "party_restricted",
			eventType: "party_restricted",
			scope: "party",
			defaultTitle: "YOUR PARTY ACCESS HAS BEEN RESTRICTED",
			defaultActionTaken: "Party Room Access Restricted",
			defaultStatus: "Party Access Restricted"
		};
		return {
			actionKind: "account_blocked",
			eventType: "account_blocked",
			scope: "account",
			defaultTitle: "YOUR ACCOUNT HAS BEEN BLOCKED",
			defaultActionTaken: "Account Blocked by Admin",
			defaultStatus: "Blocked"
		};
	}
	if (combined.includes("live") && (combined.includes("restore") || combined.includes("enable") || combined.includes("unsuspend") || combined.includes("lift"))) return {
		actionKind: "live_restored",
		eventType: "access_restored",
		scope: "live",
		defaultTitle: "YOUR LIVE ACCESS HAS BEEN RESTORED",
		defaultActionTaken: "Live Streaming Access Restored",
		defaultStatus: "Live Access Active"
	};
	if (combined.includes("live") && (combined.includes("suspend") || combined.includes("disable") || combined.includes("restrict"))) return {
		actionKind: "live_suspended",
		eventType: "live_restricted",
		scope: "live",
		defaultTitle: "YOUR LIVE ACCESS HAS BEEN SUSPENDED",
		defaultActionTaken: "Live Streaming Access Suspended",
		defaultStatus: "Live Access Suspended"
	};
	if (combined.includes("party") && (combined.includes("restore") || combined.includes("enable") || combined.includes("unsuspend") || combined.includes("lift"))) return {
		actionKind: "party_restored",
		eventType: "access_restored",
		scope: "party",
		defaultTitle: "YOUR PARTY ACCESS HAS BEEN RESTORED",
		defaultActionTaken: "Party Room Access Restored",
		defaultStatus: "Party Access Active"
	};
	if (combined.includes("party") && (combined.includes("restrict") || combined.includes("disable") || combined.includes("suspend"))) return {
		actionKind: "party_restricted",
		eventType: "party_restricted",
		scope: "party",
		defaultTitle: "YOUR PARTY ACCESS HAS BEEN RESTRICTED",
		defaultActionTaken: "Party Room Access Restricted",
		defaultStatus: "Party Access Restricted"
	};
	if (combined.includes("unsuspend") || combined.includes("restore") || combined.includes("reactivate")) return {
		actionKind: "account_restored",
		eventType: "access_restored",
		scope: "account",
		defaultTitle: "YOUR ACCOUNT ACCESS HAS BEEN RESTORED",
		defaultActionTaken: "Account Suspension Removed",
		defaultStatus: "Active"
	};
	if (combined.includes("suspend")) return {
		actionKind: "account_suspended",
		eventType: "account_suspended",
		scope: "account",
		defaultTitle: "YOUR ACCOUNT HAS BEEN SUSPENDED",
		defaultActionTaken: "Account Suspended by Admin",
		defaultStatus: "Suspended"
	};
	if (combined.includes("warn")) return {
		actionKind: "admin_warning",
		eventType: "admin_warning",
		scope: "warning",
		defaultTitle: "OFFICIAL ADMIN WARNING",
		defaultActionTaken: "Official Admin Warning Issued",
		defaultStatus: "Warning Issued"
	};
	if (combined.includes("blue") || combined.includes("verif") || combined.includes("tick")) {
		const removed = combined.includes("remov") || combined.includes("revok") || combined.includes("disable");
		const granted = combined.includes("grant") || combined.includes("approv") || combined.includes("add") || combined.includes("verified");
		return {
			actionKind: removed ? "verification_removed" : granted ? "verification_granted" : "verification_updated",
			eventType: "verification",
			scope: "verification",
			defaultTitle: removed ? "Blue Tick Verification Removed" : granted ? "Blue Tick Verification Approved" : "Verification Status Updated",
			defaultActionTaken: removed ? "Blue Tick Verification Removed" : granted ? "Blue Tick Verification Granted" : "Verification Status Updated",
			defaultStatus: removed ? "Not Verified" : granted ? "Verified (Blue Tick)" : "Verification Updated"
		};
	}
	return {
		actionKind: "admin_action",
		eventType: "admin_action",
		scope: "general",
		defaultTitle: "Official Alpha Mate Admin Notice",
		defaultActionTaken: firstNonEmptyString(raw.actionTaken, raw.actionType, "Admin Moderation Action") || "Admin Moderation Action",
		defaultStatus: firstNonEmptyString(raw.currentStatus, "Updated by Admin") || "Updated by Admin"
	};
}
/**
* Normalizes any Firestore document from `users/{uid}/notifications`, `users/{uid}/adminActions`,
* `users/{uid}/warnings`, or top-level `adminActions` into a rich `NotificationItem`.
*/
function normalizeNotificationDocument(docId, raw, sourceCollection = "notifications") {
	const isAdmin = sourceCollection !== "notifications" || isAdminNotificationRecord(raw);
	const createdAtMs = parseFirestoreTimestampMs(raw.createdAtMs ?? raw.createdAt ?? raw.actionDateMs ?? raw.actionDate ?? raw.timestamp ?? raw.issuedAt ?? raw.updatedAt) || Date.now();
	if (!isAdmin) return {
		id: docId,
		type: raw.type || "system",
		category: raw.category,
		title: firstNonEmptyString(raw.title, "Alpha Mate") || "Alpha Mate",
		message: firstNonEmptyString(raw.message, raw.body, "") || "",
		senderId: raw.senderId,
		senderName: raw.senderName,
		senderAvatar: raw.senderAvatar,
		recipientId: raw.recipientId || raw.targetUserId || raw.userId,
		screen: raw.screen,
		tab: raw.tab,
		roomId: raw.roomId,
		streamId: raw.streamId,
		reelId: raw.reelId,
		chatId: raw.chatId,
		isRead: Boolean(raw.isRead),
		createdAtMs,
		timestamp: formatRelativeNotificationTime(createdAtMs),
		sourceCollection,
		user: raw.senderId ? {
			id: raw.senderId,
			displayName: raw.senderName || "Alpha Mate User",
			avatar: raw.senderAvatar || ""
		} : void 0
	};
	const inferred = inferAdminActionKind(sourceCollection === "warnings" ? {
		...raw,
		actionType: raw.actionType || "admin_warning"
	} : raw);
	const adminInfo = resolveAdminLabel(raw);
	const startedAtMs = parseFirestoreTimestampMs(raw.startedAtMs ?? raw.startedAt ?? raw.startDate ?? raw.suspendedAt ?? raw.createdAtMs ?? raw.createdAt) || createdAtMs;
	const expiresAtMs = parseFirestoreTimestampMs(raw.expiresAtMs ?? raw.expiresAt ?? raw.expiryDate ?? raw.suspendedUntil ?? raw.endTime);
	const isPermanent = Boolean(raw.isPermanent === true || raw.permanent === true || typeof raw.duration === "string" && /^perm/i.test(raw.duration.trim()));
	const duration = raw.duration !== void 0 || raw.durationHours !== void 0 || expiresAtMs || isPermanent ? formatDurationLabel(raw.duration ?? (typeof raw.durationHours === "number" ? `${raw.durationHours} Hours` : void 0), startedAtMs, expiresAtMs, isPermanent) : void 0;
	const title = firstNonEmptyString(raw.actionTitle, raw.title, inferred.defaultTitle) || inferred.defaultTitle;
	const reason = firstNonEmptyString(raw.reason, raw.moderationReason, raw.warningReason);
	const adminMessage = firstNonEmptyString(raw.adminMessage, raw.note, raw.details, raw.warningMessage);
	const actionTaken = firstNonEmptyString(raw.actionTaken, raw.actionLabel, inferred.defaultActionTaken) || inferred.defaultActionTaken;
	const message = firstNonEmptyString(raw.message, raw.body, adminMessage, reason ? `${actionTaken}. Reason: ${reason}` : actionTaken) || actionTaken;
	const dedupBucket = Math.floor(createdAtMs / 15e3);
	const dedupKey = firstNonEmptyString(raw.dedupKey, raw.actionId ? `action_${raw.actionId}` : void 0, `${inferred.actionKind}:${(reason || "").toLowerCase().slice(0, 48)}:${dedupBucket}`);
	return {
		id: sourceCollection === "notifications" ? docId : `${sourceCollection}_${docId}`,
		type: inferred.eventType,
		category: "walletAndSystem",
		title,
		message,
		senderId: raw.senderId || "alpha_mate_admin",
		senderName: adminInfo.adminLabel,
		senderAvatar: raw.senderAvatar,
		recipientId: raw.recipientId || raw.targetUserId || raw.userId,
		screen: raw.screen || "notifications",
		isRead: Boolean(raw.isRead || raw.acknowledged),
		createdAtMs,
		timestamp: formatRelativeNotificationTime(createdAtMs),
		isAdminAction: true,
		actionKind: inferred.actionKind,
		actionType: firstNonEmptyString(raw.actionType, raw.type, inferred.actionKind),
		actionTitle: title,
		actionTaken,
		reason: reason || "Official Alpha Mate moderation review",
		adminName: adminInfo.adminName,
		adminLabel: adminInfo.adminLabel,
		adminEmail: adminInfo.adminEmail,
		adminMessage: adminMessage || (message !== actionTaken ? message : void 0),
		duration,
		startedAt: formatAdminDateTime(startedAtMs),
		startedAtMs,
		expiresAt: expiresAtMs ? formatAdminDateTime(expiresAtMs) : void 0,
		expiresAtMs,
		isPermanent,
		currentStatus: firstNonEmptyString(raw.currentStatus, raw.accountStatus, inferred.defaultStatus),
		restrictionScope: raw.restrictionScope || inferred.scope,
		verificationStatus: firstNonEmptyString(raw.verificationStatus),
		actionDate: formatAdminDateTime(createdAtMs),
		actionDateMs: createdAtMs,
		sourceCollection,
		dedupKey
	};
}
/**
* Merges notifications from `users/{uid}/notifications`, `users/{uid}/adminActions`,
* `users/{uid}/warnings`, and live state-transition records without ever creating duplicates.
*/
function mergeAndDeduplicateNotifications(lists) {
	const byId = /* @__PURE__ */ new Map();
	const adminByDedupKey = /* @__PURE__ */ new Map();
	const flat = lists.flat().filter(Boolean);
	for (const item of flat) {
		if (!item?.id) continue;
		if (item.isAdminAction && item.dedupKey) {
			const existing = adminByDedupKey.get(item.dedupKey);
			if (existing) {
				if ((item.sourceCollection === "notifications" ? 3 : item.sourceCollection === "adminActions" || item.sourceCollection === "warnings" ? 2 : 1) > (existing.sourceCollection === "notifications" ? 3 : existing.sourceCollection === "adminActions" || existing.sourceCollection === "warnings" ? 2 : 1)) {
					byId.delete(existing.id);
					const merged = {
						...existing,
						...item,
						isRead: existing.isRead || item.isRead
					};
					adminByDedupKey.set(item.dedupKey, merged);
					byId.set(merged.id, merged);
				} else {
					const merged = {
						...item,
						...existing,
						isRead: existing.isRead || item.isRead
					};
					adminByDedupKey.set(item.dedupKey, merged);
					byId.set(merged.id, merged);
				}
				continue;
			}
			adminByDedupKey.set(item.dedupKey, item);
		}
		const prev = byId.get(item.id);
		if (!prev) byId.set(item.id, item);
		else byId.set(item.id, {
			...prev,
			...item,
			isRead: prev.isRead || item.isRead
		});
	}
	return Array.from(byId.values()).sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
}
/**
* Subscribes in real time to optional per-user Admin Action & Warning collections
* (`users/{uid}/adminActions`, `users/{uid}/warnings`, and top-level `adminActions` scoped strictly to `uid`).
* Any missing collection or non-granted optional path degrades silently without breaking the user session.
*/
function subscribeToUserAdminActionCollections(userId, onUpdate) {
	if (!userId || isFirestoreQuotaExceeded()) return () => {};
	let subActions = [];
	let subWarnings = [];
	let topTargetActions = [];
	let topUserActions = [];
	const emit = () => {
		onUpdate(mergeAndDeduplicateNotifications([
			subActions,
			subWarnings,
			topTargetActions,
			topUserActions
		]));
	};
	const unsubs = [];
	try {
		unsubs.push(onSnapshot(query(collection(db, "users", userId, "adminActions"), limit(60)), (snap) => {
			subActions = snap.docs.map((d) => normalizeNotificationDocument(d.id, d.data(), "adminActions"));
			emit();
		}, () => {
			subActions = [];
		}));
	} catch {}
	try {
		unsubs.push(onSnapshot(query(collection(db, "users", userId, "warnings"), limit(60)), (snap) => {
			subWarnings = snap.docs.map((d) => normalizeNotificationDocument(d.id, d.data(), "warnings"));
			emit();
		}, () => {
			subWarnings = [];
		}));
	} catch {}
	try {
		unsubs.push(onSnapshot(query(collection(db, "adminActions"), where("targetUserId", "==", userId), limit(50)), (snap) => {
			topTargetActions = snap.docs.map((d) => normalizeNotificationDocument(d.id, d.data(), "adminActions"));
			emit();
		}, () => {
			topTargetActions = [];
		}));
	} catch {}
	try {
		unsubs.push(onSnapshot(query(collection(db, "adminActions"), where("userId", "==", userId), limit(50)), (snap) => {
			topUserActions = snap.docs.map((d) => normalizeNotificationDocument(d.id, d.data(), "adminActions"));
			emit();
		}, () => {
			topUserActions = [];
		}));
	} catch {}
	return () => {
		unsubs.forEach((u) => {
			try {
				u();
			} catch {}
		});
	};
}
/**
* Marks an admin action / warning item as read in whichever Firestore collection it originated from.
*/
async function markAdminActionItemRead(userId, item) {
	if (!userId || !item?.id || isFirestoreQuotaExceeded()) return;
	const readAt = (/* @__PURE__ */ new Date()).toISOString();
	try {
		if (item.sourceCollection === "notifications" || !item.sourceCollection) await updateDoc(doc(db, "users", userId, "notifications", item.id), {
			isRead: true,
			readAt
		});
		else if (item.sourceCollection === "adminActions" && item.id.startsWith("adminActions_")) {
			const rawId = item.id.replace(/^adminActions_/, "");
			await updateDoc(doc(db, "users", userId, "adminActions", rawId), {
				isRead: true,
				readAt
			});
		} else if (item.sourceCollection === "warnings" && item.id.startsWith("warnings_")) {
			const rawId = item.id.replace(/^warnings_/, "");
			await updateDoc(doc(db, "users", userId, "warnings", rawId), {
				isRead: true,
				acknowledged: true,
				readAt
			});
		}
	} catch {}
}
/**
* Persists a real moderation action from the existing Admin Console (requires Official Admin auth)
* to both `users/{targetUid}` and `users/{targetUid}/notifications` + `users/{targetUid}/adminActions`.
*/
async function recordAdminModerationAction(params) {
	if (!isOfficialAdminAuthUser()) return {
		success: false,
		error: "Official Admin authorization required."
	};
	const targetUid = String(params.targetUserId || "").trim();
	if (!targetUid) return {
		success: false,
		error: "Target user ID is required."
	};
	const nowMs = Date.now();
	const nowIso = new Date(nowMs).toISOString();
	const actionId = `adm_${nowMs}_${Math.random().toString(36).slice(2, 8)}`;
	const adminName = params.adminName || auth.currentUser?.displayName || "Alpha Mate Official Admin";
	const adminEmail = auth.currentUser?.email || OFFICIAL_ADMIN_EMAIL;
	const expiresAtMs = !params.isPermanent && params.durationHours && params.durationHours > 0 ? nowMs + params.durationHours * 3600 * 1e3 : null;
	const expiresAtIso = expiresAtMs ? new Date(expiresAtMs).toISOString() : null;
	const durationLabel = params.actionKind === "admin_warning" ? void 0 : formatDurationLabel(params.durationHours ? `${params.durationHours} Hours` : void 0, nowMs, expiresAtMs, Boolean(params.isPermanent || !expiresAtMs));
	const inferred = inferAdminActionKind({ actionKind: params.actionKind });
	const userUpdates = { updatedAt: nowIso };
	if (params.actionKind === "admin_warning") userUpdates.latestWarning = {
		id: actionId,
		title: "OFFICIAL ADMIN WARNING",
		message: params.adminMessage || params.reason,
		reason: params.reason,
		adminName,
		adminLabel: `${adminName} (Alpha Mate Admin)`,
		adminEmail,
		createdAt: nowIso,
		createdAtMs: nowMs,
		isRead: false
	};
	else if (params.actionKind === "live_suspended") {
		userUpdates.liveDisabled = true;
		userUpdates.liveSuspended = true;
		userUpdates.canGoLive = false;
		userUpdates.liveAccess = "suspended";
		userUpdates.liveRestrictionReason = params.reason;
		userUpdates.liveSuspendedAt = nowIso;
		userUpdates.liveSuspendedUntil = expiresAtIso;
		userUpdates["moderation.liveRestriction"] = {
			active: true,
			actionId,
			reason: params.reason,
			adminName,
			adminLabel: `${adminName} (Alpha Mate Admin)`,
			adminEmail,
			adminMessage: params.adminMessage || "",
			duration: durationLabel,
			startedAt: nowIso,
			startedAtMs: nowMs,
			expiresAt: expiresAtIso,
			expiresAtMs,
			isPermanent: Boolean(params.isPermanent || !expiresAtMs)
		};
	} else if (params.actionKind === "live_restored") {
		userUpdates.liveDisabled = false;
		userUpdates.liveSuspended = false;
		userUpdates.canGoLive = true;
		userUpdates.liveAccess = "active";
		userUpdates.liveSuspendedUntil = null;
		userUpdates["moderation.liveRestriction"] = {
			active: false,
			restoredAt: nowIso
		};
	} else if (params.actionKind === "account_blocked") {
		userUpdates.accountStatus = "blocked";
		userUpdates.isBlocked = true;
		userUpdates.blockReason = params.reason;
		userUpdates.blockedAt = nowIso;
		userUpdates.blockedByName = adminName;
		userUpdates.blockMessage = params.adminMessage || "";
	}
	try {
		await updateDoc(doc(db, "users", targetUid), userUpdates);
		const notifPayload = {
			recipientId: targetUid,
			senderId: auth.currentUser?.uid || "alpha_mate_admin",
			senderName: `${adminName} (Alpha Mate Admin)`,
			type: inferred.eventType,
			category: "walletAndSystem",
			title: inferred.defaultTitle,
			message: params.adminMessage || params.reason,
			isRead: false,
			createdAt: nowIso,
			createdAtMs: nowMs,
			isAdminAction: true,
			actionId,
			actionKind: params.actionKind,
			actionType: params.actionKind,
			actionTitle: inferred.defaultTitle,
			actionTaken: inferred.defaultActionTaken,
			reason: params.reason,
			adminName,
			adminLabel: `${adminName} (Alpha Mate Admin)`,
			adminEmail,
			adminMessage: params.adminMessage || "",
			currentStatus: inferred.defaultStatus,
			restrictionScope: inferred.scope,
			startedAt: nowIso,
			startedAtMs: nowMs,
			...durationLabel ? { duration: durationLabel } : {},
			...expiresAtIso ? {
				expiresAt: expiresAtIso,
				expiresAtMs
			} : {},
			isPermanent: Boolean(params.isPermanent)
		};
		await setDoc(doc(db, "users", targetUid, "notifications", actionId), notifPayload);
		await setDoc(doc(db, "users", targetUid, "adminActions", actionId), notifPayload).catch(() => {});
		if (params.streamIdToClose) await updateDoc(doc(db, "liveStreams", params.streamIdToClose), {
			isActive: false,
			endedByAdmin: true,
			updatedAt: nowIso
		}).catch(() => {});
		return { success: true };
	} catch (err) {
		return {
			success: false,
			error: err?.message || "Failed to persist admin moderation action."
		};
	}
}
/**
* Generates synthetic transition notifications ONLY when the Admin Panel updates `users/{uid}` directly
* (for example toggling `isVerified`, `liveDisabled`, `partyDisabled`, `isBlocked`, `isSuspended`)
* without writing a companion notification doc. Deduplication prevents duplicates if a real doc arrives.
*/
function buildProfileTransitionNotifications(prevState, nextState, userId) {
	if (!prevState) return [];
	const generated = [];
	const nowMs = Date.now();
	const bucket = Math.floor(nowMs / 15e3);
	if (prevState.isLiveRestricted && !nextState.isLiveRestricted) {
		const expired = Boolean(nextState.liveRestriction?.hasExpired);
		generated.push({
			id: `local_admin_live_restored_${nowMs}`,
			type: "access_restored",
			category: "walletAndSystem",
			recipientId: userId,
			senderId: "alpha_mate_admin",
			senderName: "Alpha Mate Admin",
			title: "YOUR LIVE ACCESS HAS BEEN RESTORED",
			message: expired ? "Your temporary Live streaming suspension has expired. You can now go Live again." : "Alpha Mate Admin has restored your Live streaming access. You can now broadcast Live again.",
			isRead: false,
			createdAtMs: nowMs,
			timestamp: "Just now",
			isAdminAction: true,
			actionKind: "live_restored",
			actionType: "live_restored",
			actionTitle: "YOUR LIVE ACCESS HAS BEEN RESTORED",
			actionTaken: expired ? "Temporary Live Suspension Expired" : "Live Access Restored by Admin",
			reason: expired ? "Temporary restriction duration completed" : "Admin restored your Live streaming privileges.",
			adminName: nextState.liveRestriction?.adminName || "Alpha Mate Admin",
			adminLabel: nextState.liveRestriction?.adminLabel || "Alpha Mate Admin",
			currentStatus: "Live Access Active",
			restrictionScope: "live",
			actionDate: formatAdminDateTime(nowMs),
			actionDateMs: nowMs,
			sourceCollection: "profile_transition",
			dedupKey: `live_restored::${bucket}`
		});
	}
	if (prevState.isPartyRestricted && !nextState.isPartyRestricted) {
		const expired = Boolean(nextState.partyRestriction?.hasExpired);
		generated.push({
			id: `local_admin_party_restored_${nowMs}`,
			type: "access_restored",
			category: "walletAndSystem",
			recipientId: userId,
			senderId: "alpha_mate_admin",
			senderName: "Alpha Mate Admin",
			title: "YOUR PARTY ACCESS HAS BEEN RESTORED",
			message: expired ? "Your temporary Party Room restriction has expired. You can now create and join Party Rooms again." : "Alpha Mate Admin has restored your Party Room access. You can now create and join Party Rooms again.",
			isRead: false,
			createdAtMs: nowMs,
			timestamp: "Just now",
			isAdminAction: true,
			actionKind: "party_restored",
			actionType: "party_restored",
			actionTitle: "YOUR PARTY ACCESS HAS BEEN RESTORED",
			actionTaken: expired ? "Temporary Party Restriction Expired" : "Party Access Restored by Admin",
			reason: expired ? "Temporary restriction duration completed" : "Admin restored your Party Room privileges.",
			adminName: nextState.partyRestriction?.adminName || "Alpha Mate Admin",
			adminLabel: nextState.partyRestriction?.adminLabel || "Alpha Mate Admin",
			currentStatus: "Party Access Active",
			restrictionScope: "party",
			actionDate: formatAdminDateTime(nowMs),
			actionDateMs: nowMs,
			sourceCollection: "profile_transition",
			dedupKey: `party_restored::${bucket}`
		});
	}
	if (prevState.isAccountBlocked && !nextState.isAccountBlocked || prevState.isAccountSuspended && !nextState.isAccountSuspended) {
		const wasBlocked = prevState.isAccountBlocked;
		const expired = Boolean(nextState.accountSuspension?.hasExpired);
		const kind = wasBlocked ? "account_unblocked" : "account_restored";
		generated.push({
			id: `local_admin_account_restored_${nowMs}`,
			type: "access_restored",
			category: "walletAndSystem",
			recipientId: userId,
			senderId: "alpha_mate_admin",
			senderName: "Alpha Mate Admin",
			title: "YOUR ACCOUNT ACCESS HAS BEEN RESTORED",
			message: expired ? "Your temporary account suspension has expired and full account access has been restored." : wasBlocked ? "Your account has been unblocked by Alpha Mate Admin. Welcome back!" : "Your account suspension has been removed by Alpha Mate Admin.",
			isRead: false,
			createdAtMs: nowMs,
			timestamp: "Just now",
			isAdminAction: true,
			actionKind: kind,
			actionType: kind,
			actionTitle: "YOUR ACCOUNT ACCESS HAS BEEN RESTORED",
			actionTaken: expired ? "Temporary Suspension Expired" : wasBlocked ? "Account Unblocked by Admin" : "Account Restored by Admin",
			reason: expired ? "Suspension duration completed" : "Account review completed by Alpha Mate Admin.",
			adminName: "Alpha Mate Admin",
			adminLabel: "Alpha Mate Admin",
			currentStatus: nextState.currentAccountStatusLabel,
			restrictionScope: "account",
			actionDate: formatAdminDateTime(nowMs),
			actionDateMs: nowMs,
			sourceCollection: "profile_transition",
			dedupKey: `${kind}::${bucket}`
		});
	}
	if (prevState.isVerified !== nextState.isVerified) {
		const granted = nextState.isVerified;
		const kind = granted ? "verification_granted" : "verification_removed";
		generated.push({
			id: `local_admin_verification_${nowMs}`,
			type: "verification",
			category: "walletAndSystem",
			recipientId: userId,
			senderId: "alpha_mate_admin",
			senderName: nextState.verificationAdminName || "Alpha Mate Admin",
			title: granted ? "Blue Tick Respect Badge Approved" : "Blue Tick Verification Removed",
			message: granted ? "Your Alpha Mate Blue Tick respect badge (Host / Gifter Honor) is now active on your profile." : nextState.verificationReason ? `Your Blue Tick respect badge was removed by Admin. Reason: ${nextState.verificationReason}` : "Your Blue Tick respect badge has been removed by Alpha Mate Admin. Your other profile details remain unchanged.",
			isRead: false,
			createdAtMs: nowMs,
			timestamp: "Just now",
			isAdminAction: true,
			actionKind: kind,
			actionType: kind,
			actionTitle: granted ? "Blue Tick Respect Badge Approved" : "Blue Tick Verification Removed",
			actionTaken: granted ? "Blue Tick Respect Badge Granted" : "Blue Tick Verification Removed",
			reason: nextState.verificationReason || (granted ? "Official Blue Tick respect honor granted by Alpha Mate Admin" : "Verification status updated by Alpha Mate Admin"),
			adminName: nextState.verificationAdminName || "Alpha Mate Admin",
			adminLabel: nextState.verificationAdminName || "Alpha Mate Admin",
			currentStatus: granted ? "Blue Tick Respect Badge Active" : "No Blue Tick",
			restrictionScope: "verification",
			verificationStatus: nextState.verificationStatus,
			actionDate: formatAdminDateTime(nowMs),
			actionDateMs: nowMs,
			sourceCollection: "profile_transition",
			dedupKey: `${kind}::${bucket}`
		});
	}
	return generated;
}
// src/services/financialLedgerService.ts
/**
* Authoritative financial ledger calculations, canonical agency balance resolution,
* deterministic transaction IDs, and validation helpers for Alpha Mate.
*
* ZERO Math.max() across legacy agency balance aliases — `agencyBalance` is always
* the single canonical source of truth when present, with safe fallback to legacy
* fields only when `agencyBalance` is missing on an unmigrated record.
*/
var GIFT_RECIPIENT_EARNING_RATE = .6;
/**
* Resolves the authoritative Coin Seller Agency balance from a Firestore document.
* Strict canonical precedence:
*   1. `agencyBalance` (canonical live balance)
*   2. `coinBalance` (admin panel alias, fallback only when `agencyBalance` is undefined/null)
*   3. `coins`
*   4. `coinStock` (legacy)
*   5. `stock` (legacy)
*
* NEVER takes Math.max() across fields, preventing stale legacy aliases from restoring
* an old balance after deduction.
*/
function resolveCanonicalAgencyBalance(doc) {
	if (!doc || typeof doc !== "object") return 0;
	const candidates = [
		doc.agencyBalance,
		doc.coinBalance,
		doc.coins,
		doc.coinStock,
		doc.stock
	];
	for (const raw of candidates) {
		if (raw === void 0 || raw === null || raw === "") continue;
		const parsed = Number(raw);
		if (Number.isFinite(parsed)) return Math.max(0, Math.floor(parsed));
	}
	return 0;
}
/**
* Builds the exact Firestore update payload for an agency balance write.
* Always writes the canonical `agencyBalance` plus synchronized `coinBalance` and `coins`,
* and also updates legacy `coinStock`/`stock` if those keys already exist on the document
* so no stale balance alias can ever survive on disk.
*/
function buildSynchronizedAgencyBalanceUpdate(existingDoc, nextBalance, extraFields) {
	const safeBalance = Math.max(0, Math.floor(Number(nextBalance) || 0));
	const payload = {
		agencyBalance: safeBalance,
		coinBalance: safeBalance,
		coins: safeBalance,
		...extraFields || {}
	};
	if ("coinStock" in existingDoc) payload.coinStock = safeBalance;
	if ("stock" in existingDoc) payload.stock = safeBalance;
	return payload;
}
/**
* Checks whether a Firestore agency document is owned by `uid`.
*/
function isAgencyOwnedByUid(doc, uid) {
	if (!doc || !uid) return false;
	return [
		doc.ownerUserId,
		doc.ownerUid,
		doc.ownerId,
		doc.ownerAuthUid,
		doc.managerUserId,
		doc.managerUid
	].some((v) => typeof v === "string" && v.trim() === uid);
}
/**
* Checks whether an agency document is a Coin Seller agency.
*/
function isCoinSellerAgencyDoc(doc) {
	if (!doc || typeof doc !== "object") return false;
	const raw = String(doc.type ?? doc.agencyType ?? doc.agency_type ?? "").trim().toLowerCase().replace(/[\s_-]+/g, " ");
	return raw === "coin seller" || raw === "coin seller agency" || raw === "coinseller" || raw === "coinseller agency" || raw === "coin agency" || raw === "coin merchant";
}
/**
* Checks whether an agency document is Active (not Hold, Suspended, Banned, or Deleted).
*/
function isActiveAgencyDoc(doc) {
	if (!doc || typeof doc !== "object") return false;
	if (doc.isSuspended === true || doc.suspended === true || doc.isBanned === true || doc.isDeleted === true || doc.onHold === true || doc.isOnHold === true || doc.isActive === false) return false;
	const status = String(doc.status ?? doc.agencyStatus ?? "").trim().toLowerCase().replace(/[\s_-]+/g, " ");
	return status === "active" || status === "activated" || status === "approved active";
}
/**
* Validates every invariant required before executing an atomic Agency Coin Transfer.
*/
function validateAgencyTransfer(input) {
	const safeAmount = Math.floor(Number(input.amount));
	if (!Number.isFinite(Number(input.amount)) || Number(input.amount) !== safeAmount || safeAmount <= 0) return {
		valid: false,
		error: "Transfer amount must be a positive whole number of coins.",
		safeAmount: 0,
		currentAgencyBalance: 0,
		nextAgencyBalance: 0
	};
	if (safeAmount > 1e9) return {
		valid: false,
		error: "Transfer amount exceeds the maximum single-transaction limit.",
		safeAmount: 0,
		currentAgencyBalance: 0,
		nextAgencyBalance: 0
	};
	if (!input.callerUid) return {
		valid: false,
		error: "Authentication required to transfer agency coins.",
		safeAmount,
		currentAgencyBalance: 0,
		nextAgencyBalance: 0
	};
	if (!input.agencyId || !input.agencyDoc) return {
		valid: false,
		error: "Official Coin Seller Agency record not found.",
		safeAmount,
		currentAgencyBalance: 0,
		nextAgencyBalance: 0
	};
	if (!isAgencyOwnedByUid(input.agencyDoc, input.callerUid)) return {
		valid: false,
		error: "Unauthorized: only the approved Coin Seller Agency owner can transfer coins.",
		safeAmount,
		currentAgencyBalance: 0,
		nextAgencyBalance: 0
	};
	if (!isCoinSellerAgencyDoc(input.agencyDoc)) return {
		valid: false,
		error: "Only Coin Seller Agencies can transfer coin stock.",
		safeAmount,
		currentAgencyBalance: 0,
		nextAgencyBalance: 0
	};
	if (!isActiveAgencyDoc(input.agencyDoc)) return {
		valid: false,
		error: "This agency is currently inactive, on hold, or suspended.",
		safeAmount,
		currentAgencyBalance: 0,
		nextAgencyBalance: 0
	};
	if (!input.recipientUid || !input.recipientExists) return {
		valid: false,
		error: "Recipient Alpha Mate account was not found in Firestore.",
		safeAmount,
		currentAgencyBalance: 0,
		nextAgencyBalance: 0
	};
	const currentAgencyBalance = resolveCanonicalAgencyBalance(input.agencyDoc);
	if (safeAmount > currentAgencyBalance) return {
		valid: false,
		error: `Insufficient agency stock. Available: ${currentAgencyBalance.toLocaleString()} Coins.`,
		safeAmount,
		currentAgencyBalance,
		nextAgencyBalance: currentAgencyBalance
	};
	const nextAgencyBalance = currentAgencyBalance - safeAmount;
	if (nextAgencyBalance < 0) return {
		valid: false,
		error: "Transfer rejected: agency balance cannot become negative.",
		safeAmount,
		currentAgencyBalance,
		nextAgencyBalance: currentAgencyBalance
	};
	return {
		valid: true,
		safeAmount,
		currentAgencyBalance,
		nextAgencyBalance
	};
}
/**
* Computes the exact authoritative 60% Recipient Earnings / 40% Platform Share split.
* Invariant: recipientEarnings + platformShare === totalCoins.
*   100 coins     -> 60 earnings / 40 platform
*   1,000 coins   -> 600 earnings / 400 platform
*   10,000 coins  -> 6,000 earnings / 4,000 platform
*   100,000 coins -> 60,000 earnings / 40,000 platform
*/
function calculateSixtyFortyGiftSplit(rawUnitCoins, rawQuantity = 1) {
	const unitCoins = Math.floor(Number(rawUnitCoins));
	const quantity = Math.floor(Number(rawQuantity));
	if (!Number.isFinite(unitCoins) || unitCoins < 1) throw new Error("Gift coin value must be at least 1 coin.");
	if (!Number.isFinite(quantity) || quantity < 1 || quantity > 9999) throw new Error("Gift quantity must be between 1 and 9999.");
	const totalCoins = unitCoins * quantity;
	if (totalCoins > 5e7) throw new Error("Gift transaction exceeds single-send coin limit.");
	const recipientEarnings = Math.round(totalCoins * GIFT_RECIPIENT_EARNING_RATE);
	return {
		unitCoins,
		quantity,
		totalCoins,
		recipientEarnings,
		platformShare: totalCoins - recipientEarnings
	};
}
/**
* Generates a Firestore-safe unique transaction ID (<= 128 chars, [a-zA-Z0-9_-]).
* If an explicit idempotency key is provided, deterministically sanitizes it so retries
* resolve to the exact same Firestore document ID.
*/
function buildIdempotentTxId(prefix, idempotencyKey) {
	const cleanPrefix = String(prefix || "tx").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 20) || "tx";
	if (idempotencyKey && idempotencyKey.trim()) {
		const cleanKey = idempotencyKey.trim().replace(/[^a-zA-Z0-9_-]/g, "_");
		return (cleanKey.startsWith(`${cleanPrefix}_`) ? cleanKey : `${cleanPrefix}_${cleanKey}`).slice(0, 120);
	}
	const rand = typeof crypto !== "undefined" && typeof crypto.randomUUID === "function" ? crypto.randomUUID().replace(/-/g, "").slice(0, 14) : `${Math.random().toString(36).slice(2, 10)}${Math.random().toString(36).slice(2, 8)}`;
	return `${cleanPrefix}_${Date.now()}_${rand}`.slice(0, 120);
}
// src/data/levelData.ts
/**
* 12 Distinct Official Level Tier Groups (Levels 0 to 100):
* - Level 0: Normal (Grey)
* - Levels 1-9: Bronze (Bronze)
* - Levels 10-19: Silver (Silver)
* - Levels 20-29: Gold (Gold)
* - Levels 30-39: Platinum (Platinum)
* - Levels 40-49: Sapphire (Blue)
* - Levels 50-59: Emerald (Green)
* - Levels 60-69: Ruby (Red)
* - Levels 70-79: Amethyst (Purple)
* - Levels 80-89: Diamond (Ice Blue)
* - Levels 90-99: Master (Gold + Purple)
* - Level 100: Legend (Royal Gold + Purple)
*/
var LEVEL_TIER_GROUPS = [
	{
		tierGroup: 0,
		name: "Normal",
		tagline: "Standard Tier",
		minLevel: 0,
		maxLevel: 0,
		badge: "🛡️",
		color: "#94A3B8",
		gradientBg: "from-[#334155] via-[#475569] to-[#1E293B]",
		borderColor: "border-slate-500/50",
		perks: "Default free lounge guest seat. Reach 50,000 coins spent to unlock Level 1 Bronze!"
	},
	{
		tierGroup: 1,
		name: "Bronze",
		tagline: "Bronze Elite",
		minLevel: 1,
		maxLevel: 9,
		badge: "🥉",
		color: "#CD7F32",
		gradientBg: "from-[#8C5523] via-[#B46A34] to-[#593311]",
		borderColor: "border-[#CD7F32]/80",
		perks: "Bronze badge & chat nameplate. Unlocks VIP 1 at Level 8."
	},
	{
		tierGroup: 2,
		name: "Silver",
		tagline: "Silver Knight",
		minLevel: 10,
		maxLevel: 19,
		badge: "🥈",
		color: "#E2E8F0",
		gradientBg: "from-[#475569] via-[#94A3B8] to-[#334155]",
		borderColor: "border-slate-200/90",
		perks: "Silver metallic badge with laurels. VIP 2 at Lv.16."
	},
	{
		tierGroup: 3,
		name: "Gold",
		tagline: "Golden Crown",
		minLevel: 20,
		maxLevel: 29,
		badge: "🥇",
		color: "#F59E0B",
		gradientBg: "from-[#B45309] via-[#F59E0B] to-[#78350F]",
		borderColor: "border-amber-300",
		perks: "Radiant 24K gold winged badge. VIP 3 at Lv.24."
	},
	{
		tierGroup: 4,
		name: "Platinum",
		tagline: "Platinum Sovereign",
		minLevel: 30,
		maxLevel: 39,
		badge: "💠",
		color: "#38BDF8",
		gradientBg: "from-[#0369A1] via-[#0284C7] to-[#0C4A6E]",
		borderColor: "border-sky-400",
		perks: "Platinum crystal wings, VIP 4 at Lv.32."
	},
	{
		tierGroup: 5,
		name: "Sapphire",
		tagline: "Sapphire Lord",
		minLevel: 40,
		maxLevel: 49,
		badge: "🔷",
		color: "#2563EB",
		gradientBg: "from-[#1E3A8A] via-[#2563EB] to-[#172554]",
		borderColor: "border-blue-400",
		perks: "Royal blue sapphire faceted badge, VIP 5 at Lv.40 & VIP 6 at Lv.48."
	},
	{
		tierGroup: 6,
		name: "Emerald",
		tagline: "Emerald Knight",
		minLevel: 50,
		maxLevel: 59,
		badge: "🟢",
		color: "#10B981",
		gradientBg: "from-[#065F46] via-[#10B981] to-[#064E3B]",
		borderColor: "border-emerald-300",
		perks: "Vivid emerald green wings, VIP 7 at Lv.56."
	},
	{
		tierGroup: 7,
		name: "Ruby",
		tagline: "Ruby Champion",
		minLevel: 60,
		maxLevel: 69,
		badge: "🔴",
		color: "#EF4444",
		gradientBg: "from-[#991B1B] via-[#EF4444] to-[#7F1D1D]",
		borderColor: "border-red-400",
		perks: "Crimson ruby flame wings, VIP 8 at Lv.64."
	},
	{
		tierGroup: 8,
		name: "Amethyst",
		tagline: "Amethyst Royal",
		minLevel: 70,
		maxLevel: 79,
		badge: "🔮",
		color: "#A855F7",
		gradientBg: "from-[#581C87] via-[#9333EA] to-[#3B0764]",
		borderColor: "border-purple-400",
		perks: "Radiant amethyst violet crystal badge, VIP 9 at Lv.72."
	},
	{
		tierGroup: 9,
		name: "Diamond",
		tagline: "Diamond Legend",
		minLevel: 80,
		maxLevel: 89,
		badge: "💎",
		color: "#67E8F9",
		gradientBg: "from-[#0E7490] via-[#06B6D4] to-[#164E63]",
		borderColor: "border-cyan-300",
		perks: "Ice-blue diamond cut wings, VIP 10 at Lv.80 & VIP 11 at Lv.88."
	},
	{
		tierGroup: 10,
		name: "Master",
		tagline: "Grand Master",
		minLevel: 90,
		maxLevel: 99,
		badge: "👑",
		color: "#F59E0B",
		gradientBg: "from-[#581C87] via-[#A855F7] to-[#F59E0B]",
		borderColor: "border-amber-300",
		perks: "Imperial purple crowned master wings, VIP 12 at Lv.96."
	},
	{
		tierGroup: 11,
		name: "Legend",
		tagline: "Ultimate Legend",
		minLevel: 100,
		maxLevel: 100,
		badge: "✨",
		color: "#EAB308",
		gradientBg: "from-[#4C0519] via-[#A855F7] to-[#F59E0B]",
		borderColor: "border-yellow-300",
		perks: "Supreme Level 100 Legend badge with grand golden wings and triple crown."
	}
];
var getTierGroupForLevel = (lvl) => {
	if (lvl <= 0) return LEVEL_TIER_GROUPS[0];
	if (lvl <= 9) return LEVEL_TIER_GROUPS[1];
	if (lvl <= 19) return LEVEL_TIER_GROUPS[2];
	if (lvl <= 29) return LEVEL_TIER_GROUPS[3];
	if (lvl <= 39) return LEVEL_TIER_GROUPS[4];
	if (lvl <= 49) return LEVEL_TIER_GROUPS[5];
	if (lvl <= 59) return LEVEL_TIER_GROUPS[6];
	if (lvl <= 69) return LEVEL_TIER_GROUPS[7];
	if (lvl <= 79) return LEVEL_TIER_GROUPS[8];
	if (lvl <= 89) return LEVEL_TIER_GROUPS[9];
	if (lvl <= 99) return LEVEL_TIER_GROUPS[10];
	return LEVEL_TIER_GROUPS[11];
};
var getUnlockedVip = (lvl) => {
	if (lvl > 0 && lvl % 8 === 0 && lvl <= 96) return lvl / 8;
};
var ALL_LEVELS_0_TO_100 = [
	[
		0,
		0,
		0
	],
	[
		1,
		100,
		100
	],
	[
		2,
		300,
		200
	],
	[
		3,
		600,
		300
	],
	[
		4,
		1e3,
		400
	],
	[
		5,
		1500,
		500
	],
	[
		6,
		2500,
		1e3
	],
	[
		7,
		4e3,
		1500
	],
	[
		8,
		6e3,
		2e3
	],
	[
		9,
		8500,
		2500
	],
	[
		10,
		12e3,
		3500
	],
	[
		11,
		16e3,
		4e3
	],
	[
		12,
		21e3,
		5e3
	],
	[
		13,
		27e3,
		6e3
	],
	[
		14,
		34e3,
		7e3
	],
	[
		15,
		42e3,
		8e3
	],
	[
		16,
		52e3,
		1e4
	],
	[
		17,
		64e3,
		12e3
	],
	[
		18,
		78e3,
		14e3
	],
	[
		19,
		94e3,
		16e3
	],
	[
		20,
		115e3,
		21e3
	],
	[
		21,
		14e4,
		25e3
	],
	[
		22,
		17e4,
		3e4
	],
	[
		23,
		205e3,
		35e3
	],
	[
		24,
		245e3,
		4e4
	],
	[
		25,
		29e4,
		45e3
	],
	[
		26,
		34e4,
		5e4
	],
	[
		27,
		4e5,
		6e4
	],
	[
		28,
		47e4,
		7e4
	],
	[
		29,
		55e4,
		8e4
	],
	[
		30,
		64e4,
		9e4
	],
	[
		31,
		74e4,
		1e5
	],
	[
		32,
		86e4,
		12e4
	],
	[
		33,
		1e6,
		14e4
	],
	[
		34,
		116e4,
		16e4
	],
	[
		35,
		134e4,
		18e4
	],
	[
		36,
		154e4,
		2e5
	],
	[
		37,
		176e4,
		22e4
	],
	[
		38,
		2e6,
		24e4
	],
	[
		39,
		228e4,
		28e4
	],
	[
		40,
		26e5,
		32e4
	],
	[
		41,
		295e4,
		35e4
	],
	[
		42,
		335e4,
		4e5
	],
	[
		43,
		38e5,
		45e4
	],
	[
		44,
		43e5,
		5e5
	],
	[
		45,
		485e4,
		55e4
	],
	[
		46,
		545e4,
		6e5
	],
	[
		47,
		61e5,
		65e4
	],
	[
		48,
		68e5,
		7e5
	],
	[
		49,
		76e5,
		8e5
	],
	[
		50,
		85e5,
		9e5
	],
	[
		51,
		95e5,
		1e6
	],
	[
		52,
		106e5,
		11e5
	],
	[
		53,
		118e5,
		12e5
	],
	[
		54,
		131e5,
		13e5
	],
	[
		55,
		145e5,
		14e5
	],
	[
		56,
		16e6,
		15e5
	],
	[
		57,
		177e5,
		17e5
	],
	[
		58,
		195e5,
		18e5
	],
	[
		59,
		215e5,
		2e6
	],
	[
		60,
		237e5,
		22e5
	],
	[
		61,
		261e5,
		24e5
	],
	[
		62,
		287e5,
		26e5
	],
	[
		63,
		315e5,
		28e5
	],
	[
		64,
		345e5,
		3e6
	],
	[
		65,
		378e5,
		33e5
	],
	[
		66,
		414e5,
		36e5
	],
	[
		67,
		453e5,
		39e5
	],
	[
		68,
		495e5,
		42e5
	],
	[
		69,
		54e6,
		45e5
	],
	[
		70,
		59e6,
		5e6
	],
	[
		71,
		645e5,
		55e5
	],
	[
		72,
		705e5,
		6e6
	],
	[
		73,
		77e6,
		65e5
	],
	[
		74,
		84e6,
		7e6
	],
	[
		75,
		915e5,
		75e5
	],
	[
		76,
		995e5,
		8e6
	],
	[
		77,
		108e6,
		85e5
	],
	[
		78,
		117e6,
		9e6
	],
	[
		79,
		127e6,
		1e7
	],
	[
		80,
		138e6,
		11e6
	],
	[
		81,
		15e7,
		12e6
	],
	[
		82,
		163e6,
		13e6
	],
	[
		83,
		177e6,
		14e6
	],
	[
		84,
		192e6,
		15e6
	],
	[
		85,
		208e6,
		16e6
	],
	[
		86,
		225e6,
		17e6
	],
	[
		87,
		243e6,
		18e6
	],
	[
		88,
		262e6,
		19e6
	],
	[
		89,
		282e6,
		2e7
	],
	[
		90,
		303e6,
		21e6
	],
	[
		91,
		325e6,
		22e6
	],
	[
		92,
		348e6,
		23e6
	],
	[
		93,
		372e6,
		24e6
	],
	[
		94,
		397e6,
		25e6
	],
	[
		95,
		423e6,
		26e6
	],
	[
		96,
		45e7,
		27e6
	],
	[
		97,
		462e6,
		12e6
	],
	[
		98,
		474e6,
		12e6
	],
	[
		99,
		487e6,
		13e6
	],
	[
		100,
		5e8,
		13e6
	]
].map(([level, totalCumulativeCoins, additionalCoins]) => {
	const tierGroup = getTierGroupForLevel(level);
	return {
		level,
		totalCumulativeCoins,
		additionalCoins,
		tier: tierGroup.name,
		tierGroup: tierGroup.tierGroup,
		tierName: tierGroup.name,
		tierBadge: tierGroup.badge,
		tierColor: tierGroup.color,
		gradientBg: tierGroup.gradientBg,
		borderColor: tierGroup.borderColor,
		unlockedVipTier: getUnlockedVip(level)
	};
});
var ALL_LEVELS_1_TO_100 = ALL_LEVELS_0_TO_100;
var formatCoinsCompact = (coins) => {
	if (coins >= 1e9) return `${(coins / 1e9).toFixed(coins % 1e9 === 0 ? 0 : 2)}B`;
	if (coins >= 1e6) return `${(coins / 1e6).toFixed(coins % 1e6 === 0 ? 0 : 1)}M`;
	if (coins >= 1e3) return `${(coins / 1e3).toFixed(0)}K`;
	return coins.toLocaleString();
};
var getLevelConfig = (lvl) => {
	return ALL_LEVELS_0_TO_100[Math.max(0, Math.min(100, Math.floor(lvl || 0)))];
};
var getNextLevelConfig = (currentLvl) => {
	if (currentLvl >= 100) return null;
	return ALL_LEVELS_0_TO_100[Math.max(0, currentLvl) + 1];
};
var getNextVipUnlockInfo = (currentLevel, totalCoins = 0) => {
	const currentVipTier = Math.min(12, Math.floor(currentLevel / 8));
	const nextVipTier = currentVipTier < 12 ? currentVipTier + 1 : 12;
	const targetLevel = nextVipTier * 8;
	if (targetLevel > 96 || currentVipTier >= 12) return {
		currentVipTier: 12,
		nextVipTier: 12,
		targetLevel: 96,
		requiredCoins: ALL_LEVELS_0_TO_100[96].totalCumulativeCoins,
		levelsRemaining: 0,
		coinsRemaining: 0,
		isMaxVip: true
	};
	const requiredCoins = ALL_LEVELS_0_TO_100[targetLevel].totalCumulativeCoins;
	const currentLevelConfig = ALL_LEVELS_0_TO_100[Math.max(0, Math.min(100, Math.floor(currentLevel || 0)))];
	const estimatedUserCoins = Math.max(Math.max(0, Math.floor(Number(totalCoins) || 0)), currentLevelConfig.totalCumulativeCoins);
	const coinsRemaining = Math.max(0, requiredCoins - estimatedUserCoins);
	return {
		currentVipTier,
		nextVipTier,
		targetLevel,
		requiredCoins,
		levelsRemaining: Math.max(0, targetLevel - currentLevel),
		coinsRemaining,
		isMaxVip: false
	};
};
/**
* Resolve the official Level (0..100) from cumulative gifted coins spent.
* Uses the authoritative ALL_LEVELS_0_TO_100 cumulative threshold table.
*/
var getLevelForTotalCoinsSpent = (totalSpent) => {
	const safeSpent = Math.max(0, Math.floor(Number(totalSpent) || 0));
	let resolvedLevel = 0;
	for (let i = ALL_LEVELS_0_TO_100.length - 1; i >= 0; i--) if (safeSpent >= ALL_LEVELS_0_TO_100[i].totalCumulativeCoins) {
		resolvedLevel = ALL_LEVELS_0_TO_100[i].level;
		break;
	}
	return resolvedLevel;
};
/**
* Resolve the official VIP tier (0..12) unlocked at a given level (every 8 levels up to Lv.96).
*/
var getVipTierForLevel = (level) => {
	const safeLevel = Math.max(0, Math.min(100, Math.floor(Number(level) || 0)));
	return Math.min(12, Math.floor(safeLevel / 8));
};
/**
* Compute authoritative cumulative coins spent without losing legacy level/xp progress.
*/
var getEffectiveCoinsSpent = (params) => {
	const safeSpent = Math.max(0, Math.floor(Number(params.totalCoinsSpent ?? 0) || 0));
	const safeXp = Math.max(0, Math.floor(Number(params.xp ?? 0) || 0));
	const levelBaseCoins = getLevelConfig(params.level ?? 0).totalCumulativeCoins;
	return Math.max(safeSpent, safeXp, levelBaseCoins);
};
var getLevelProgressStats = (params) => {
	const effectiveCoinsSpent = getEffectiveCoinsSpent(params);
	const derivedLevel = getLevelForTotalCoinsSpent(effectiveCoinsSpent);
	const level = Math.max(Math.max(0, Math.min(100, Math.floor(Number(params.level ?? 0) || 0))), derivedLevel);
	const currentCfg = getLevelConfig(level);
	const nextCfg = getNextLevelConfig(level);
	if (!nextCfg) return {
		level: 100,
		vipTierFromLevel: 12,
		effectiveCoinsSpent,
		currentLevelBaseCoins: currentCfg.totalCumulativeCoins,
		nextLevelTargetCoins: currentCfg.totalCumulativeCoins,
		coinsIntoCurrentLevel: 0,
		additionalCoinsForNextLevel: 0,
		coinsRemainingForNextLevel: 0,
		progressPercent: 100,
		isMaxLevel: true
	};
	const span = Math.max(1, nextCfg.totalCumulativeCoins - currentCfg.totalCumulativeCoins);
	const into = Math.max(0, Math.min(span, effectiveCoinsSpent - currentCfg.totalCumulativeCoins));
	const remaining = Math.max(0, nextCfg.totalCumulativeCoins - effectiveCoinsSpent);
	const progressPercent = Math.min(100, Math.max(0, Math.round(into / span * 100)));
	return {
		level,
		vipTierFromLevel: getVipTierForLevel(level),
		effectiveCoinsSpent,
		currentLevelBaseCoins: currentCfg.totalCumulativeCoins,
		nextLevelTargetCoins: nextCfg.totalCumulativeCoins,
		coinsIntoCurrentLevel: into,
		additionalCoinsForNextLevel: span,
		coinsRemainingForNextLevel: remaining,
		progressPercent,
		isMaxLevel: false
	};
};
/**
* Pure deterministic calculator invoked on every gift sent anywhere in Alpha Mate
* (Party Rooms, Live Streams, Moments, PK Battles, Demo) so coins spent always advance
* Level (0-100) and VIP (0-12) consistently across client UI and Firestore transactions.
*/
var calculateGiftProgression = (params) => {
	const safeCurrentLevel = Math.max(0, Math.min(100, Math.floor(Number(params.currentLevel ?? 0) || 0)));
	const safeCurrentVip = Math.max(0, Math.min(12, Math.floor(Number(params.currentVipTier ?? 0) || 0)));
	const safeCoinsAdded = Math.max(0, Math.floor(Number(params.coinsAdded) || 0));
	const previousTotalCoinsSpent = getEffectiveCoinsSpent({
		totalCoinsSpent: params.currentTotalCoinsSpent,
		xp: params.currentXp,
		level: safeCurrentLevel
	});
	const nextTotalCoinsSpent = previousTotalCoinsSpent + safeCoinsAdded;
	const computedLevel = getLevelForTotalCoinsSpent(nextTotalCoinsSpent);
	const nextLevel = Math.max(safeCurrentLevel, computedLevel);
	const computedVipTier = getVipTierForLevel(nextLevel);
	const nextVipTier = Math.max(safeCurrentVip, computedVipTier);
	const stats = getLevelProgressStats({
		totalCoinsSpent: nextTotalCoinsSpent,
		xp: nextTotalCoinsSpent,
		level: nextLevel
	});
	return {
		previousLevel: safeCurrentLevel,
		previousVipTier: safeCurrentVip,
		previousTotalCoinsSpent,
		nextTotalCoinsSpent,
		nextXp: nextTotalCoinsSpent,
		nextLevel,
		nextVipTier,
		nextLevelXp: stats.nextLevelTargetCoins,
		leveledUp: nextLevel > safeCurrentLevel,
		vipUnlocked: nextVipTier > safeCurrentVip,
		progressPercent: stats.progressPercent,
		coinsRemainingForNextLevel: stats.coinsRemainingForNextLevel
	};
};
// src/services/firebase.ts
var NativeGoogleAuth = registerPlugin("NativeGoogleAuth");
var app = !getApps().length ? initializeApp(firebase_applet_config_default) : getApp();
var FIRESTORE_PROJECT_ID = firebase_applet_config_default.projectId;
var FIRESTORE_DATABASE_ID = firebase_applet_config_default.firestoreDatabaseId;
function isEmbeddedIframeContext() {
	if (typeof window === "undefined") return false;
	try {
		return window.self !== window.top;
	} catch {
		return true;
	}
}
function createFirestoreInstance() {
	const isIframe = isEmbeddedIframeContext();
	const baseSettings = isIframe ? {
		experimentalForceLongPolling: true,
		ignoreUndefinedProperties: true
	} : {
		experimentalAutoDetectLongPolling: true,
		ignoreUndefinedProperties: true
	};
	if (!isIframe && typeof window !== "undefined" && typeof window.indexedDB !== "undefined") try {
		const isNativeApp = Capacitor.isNativePlatform();
		return initializeFirestore(app, {
			...baseSettings,
			localCache: persistentLocalCache({
				cacheSizeBytes: 52428800,
				tabManager: isNativeApp ? persistentSingleTabManager({}) : persistentMultipleTabManager()
			})
		}, firebase_applet_config_default.firestoreDatabaseId);
	} catch {}
	try {
		return initializeFirestore(app, {
			...baseSettings,
			localCache: memoryLocalCache()
		}, firebase_applet_config_default.firestoreDatabaseId);
	} catch {
		return getFirestore(app, firebase_applet_config_default.firestoreDatabaseId);
	}
}
function createFirebaseAuth() {
	if (Capacitor.isNativePlatform()) try {
		return initializeAuth(app, { persistence: indexedDBLocalPersistence });
	} catch (error) {
		console.warn("Firebase Auth already initialized; using existing instance.", error);
		return getAuth(app);
	}
	return getAuth(app);
}
var auth = createFirebaseAuth();
var db = createFirestoreInstance();
var functions = getFunctions(app, "us-central1");
var googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });
async function withFirestoreTimeout(promise, timeoutMs = 9e3, label = "Firestore operation") {
	let timer;
	const timeoutPromise = new Promise((_, reject) => {
		timer = setTimeout(() => {
			reject(/* @__PURE__ */ new Error(`${label} timed out after ${Math.round(timeoutMs / 1e3)}s. Please check your internet connection.`));
		}, timeoutMs);
	});
	try {
		return await Promise.race([promise, timeoutPromise]);
	} finally {
		if (timer) clearTimeout(timer);
	}
}
var OperationType = /* @__PURE__ */ function(OperationType) {
	OperationType["CREATE"] = "create";
	OperationType["UPDATE"] = "update";
	OperationType["DELETE"] = "delete";
	OperationType["LIST"] = "list";
	OperationType["GET"] = "get";
	OperationType["WRITE"] = "write";
	return OperationType;
}({});
function isFirestoreQuotaExceededError(error) {
	if (!error) return false;
	const code = String(error?.code || "").toLowerCase();
	const message = String(error instanceof Error ? error.message : error).toLowerCase();
	return code === "resource-exhausted" || code === "firestore/resource-exhausted" || message.includes("quota exceeded") || message.includes("resource-exhausted") || message.includes("resource exhausted");
}
function isTransientFirestoreNetworkError(error) {
	if (!error) return false;
	const code = String(error?.code || "").toLowerCase();
	const message = String(error instanceof Error ? error.message : error).toLowerCase();
	return code === "unavailable" || code === "deadline-exceeded" || code === "aborted" || code === "cancelled" || message.includes("timed out") || message.includes("deadline-exceeded") || message.includes("the client is offline") || message.includes("unavailable") || message.includes("network error") || message.includes("failed to get document because the client is offline");
}
var firestoreQuotaExceededState = false;
var firestoreQuotaListeners = /* @__PURE__ */ new Set();
function isFirestoreQuotaExceeded() {
	return firestoreQuotaExceededState;
}
function notifyFirestoreQuotaExceeded() {
	if (firestoreQuotaExceededState) return;
	firestoreQuotaExceededState = true;
	firestoreQuotaListeners.forEach((cb) => {
		try {
			cb(true);
		} catch {}
	});
}
function clearFirestoreQuotaExceeded() {
	if (!firestoreQuotaExceededState) return;
	firestoreQuotaExceededState = false;
	firestoreQuotaListeners.forEach((cb) => {
		try {
			cb(false);
		} catch {}
	});
}
function subscribeToFirestoreQuotaExceeded(callback) {
	firestoreQuotaListeners.add(callback);
	try {
		callback(firestoreQuotaExceededState);
	} catch {}
	return () => {
		firestoreQuotaListeners.delete(callback);
	};
}
function handleFirestoreError(error, operationType, path) {
	if (isFirestoreQuotaExceededError(error)) notifyFirestoreQuotaExceeded();
	const errInfo = {
		error: error instanceof Error ? error.message : String(error),
		authInfo: {
			userId: auth.currentUser?.uid,
			email: auth.currentUser?.email,
			emailVerified: auth.currentUser?.emailVerified,
			isAnonymous: auth.currentUser?.isAnonymous,
			tenantId: auth.currentUser?.tenantId,
			providerInfo: auth.currentUser?.providerData?.map((provider) => ({
				providerId: provider.providerId,
				email: provider.email
			})) || []
		},
		operationType,
		path
	};
	console.error("Firestore Error: ", JSON.stringify(errInfo));
	throw new Error(JSON.stringify(errInfo));
}
function isPermissionDeniedError(error) {
	const code = String(error?.code || "").toLowerCase();
	const msg = String(error?.message || error || "").toLowerCase();
	return code === "permission-denied" || code === "firestore/permission-denied" || msg.includes("missing or insufficient permissions") || msg.includes("permission-denied");
}
function handleSnapshotListenerError(error, operationType, path) {
	if (isFirestoreQuotaExceededError(error)) {
		notifyFirestoreQuotaExceeded();
		console.warn(`Firestore Quota Exceeded on listener (${path || "unknown"}); keeping cached data active.`);
		return;
	}
	if (isTransientFirestoreNetworkError(error)) {
		const msg = error instanceof Error ? error.message : String(error);
		console.warn(`Transient Firestore listener delay (${path || "unknown"}): ${msg}`);
		return;
	}
	if (!auth.currentUser && isPermissionDeniedError(error)) {
		console.warn(`Firestore listener detached after sign-out (${path || "unknown"}).`);
		return;
	}
	handleFirestoreError(error, operationType, path);
}
function handleBackgroundWriteError(error, operationType, path) {
	if (isFirestoreQuotaExceededError(error)) {
		notifyFirestoreQuotaExceeded();
		console.warn(`Firestore Quota Exceeded on background write (${path || "unknown"}); pausing non-essential syncs.`);
		return;
	}
	if (isTransientFirestoreNetworkError(error)) {
		const msg = error instanceof Error ? error.message : String(error);
		console.warn(`Transient Firestore background write delay (${path || "unknown"}): ${msg}`);
		return;
	}
	if (!auth.currentUser && isPermissionDeniedError(error)) {
		console.warn(`Firestore background write skipped after sign-out (${path || "unknown"}).`);
		return;
	}
	handleFirestoreError(error, operationType, path);
}
async function testConnection() {
	if (typeof navigator !== "undefined" && navigator.onLine === false) return false;
	for (let attempt = 1; attempt <= 2; attempt += 1) try {
		await withFirestoreTimeout(getDocFromServer(doc(db, "test", "connection")), 15e3, "Firestore connection check");
		clearFirestoreQuotaExceeded();
		console.log("Firebase Firestore connection verified.");
		return true;
	} catch (error) {
		if (isFirestoreQuotaExceededError(error)) {
			notifyFirestoreQuotaExceeded();
			console.warn("Firestore daily quota currently reached:", error?.message || error);
			return false;
		}
		const message = error instanceof Error ? error.message : String(error || "");
		if ((message.includes("the client is offline") || message.includes("timed out") || message.includes("unavailable")) && attempt === 1) {
			await new Promise((resolve) => setTimeout(resolve, 1500));
			continue;
		}
		if (message.includes("the client is offline")) console.error("Please check your Firebase configuration: client is offline.");
		else console.log("Firestore initialized:", message);
		return false;
	}
	return false;
}
if (typeof window !== "undefined") {
	(typeof auth?.authStateReady === "function" ? Promise.race([auth.authStateReady().catch(() => {}), new Promise((resolve) => setTimeout(resolve, 2500))]) : new Promise((resolve) => setTimeout(resolve, 400))).then(() => {
		testConnection().catch(() => {});
	});
	window.addEventListener("online", () => {
		enableNetwork(db).catch(() => {});
	});
} else testConnection().catch(() => {});
function isFirebaseUserVerified(fbUser) {
	if (!fbUser) return false;
	const isGoogle = fbUser.providerData?.some((p) => p.providerId === "google.com");
	return Boolean(fbUser.emailVerified || isGoogle);
}
function hasFirebasePasswordProvider(fbUser) {
	if (!fbUser) return false;
	return Boolean(fbUser.providerData?.some((p) => p.providerId === "password"));
}
/**
* Sign In with Google Popup (with automatic Redirect fallback if popups are blocked)
*/
function isGoogleSignInCancelledError(error) {
	const msg = String(error?.message || "").toLowerCase();
	const code = String(error?.code || "").toLowerCase();
	return msg.includes("cancel") || code.includes("cancel") || code === "16" || code === "12501";
}
function isPluginNotImplementedError(error) {
	const msg = String(error?.message || "").toLowerCase();
	return String(error?.code || "").toLowerCase() === "unimplemented" || msg.includes("not implemented") || msg.includes("not loaded") || msg.includes("unable to find plugin");
}
async function withAuthTimeout(promise, timeoutMs, errorMessage) {
	let timer;
	const timeoutPromise = new Promise((_, reject) => {
		timer = setTimeout(() => {
			reject(new Error(errorMessage));
		}, timeoutMs);
	});
	try {
		return await Promise.race([promise, timeoutPromise]);
	} finally {
		if (timer) clearTimeout(timer);
	}
}
async function signInWithGoogle(options) {
	try {
		if (Capacitor.isNativePlatform()) {
			let idToken;
			let lastNativeError = null;
			const forceAccountPicker = options?.forceAccountPicker !== false;
			if (Capacitor.isPluginAvailable("NativeGoogleAuth")) {
				try {
					idToken = (await withAuthTimeout(NativeGoogleAuth.signIn({
						serverClientId: firebase_applet_config_default.oAuthClientId,
						forceAccountPicker,
						useCredentialManager: false
					}), 65e3, "Google account picker timed out. Please try again."))?.idToken;
				} catch (nativeAuthErr) {
					if (isGoogleSignInCancelledError(nativeAuthErr)) throw nativeAuthErr;
					lastNativeError = nativeAuthErr;
				}
				if (!idToken) try {
					idToken = (await withAuthTimeout(NativeGoogleAuth.signIn({
						serverClientId: firebase_applet_config_default.oAuthClientId,
						forceAccountPicker,
						useCredentialManager: true
					}), 45e3, "Google Sign-In timed out. Please try again."))?.idToken;
				} catch (cmBuiltInErr) {
					if (isGoogleSignInCancelledError(cmBuiltInErr)) throw cmBuiltInErr;
					lastNativeError = cmBuiltInErr;
				}
			}
			if (!idToken && Capacitor.isPluginAvailable("FirebaseAuthentication")) try {
				if (forceAccountPicker) await withAuthTimeout(FirebaseAuthentication.signOut(), 2500, "Native Google sign-out timed out").catch(() => {});
				let nativeResult;
				try {
					nativeResult = await withAuthTimeout(FirebaseAuthentication.signInWithGoogle({ useCredentialManager: false }), 45e3, "Google Sign-In timed out. Please try again.");
				} catch (legacyPluginErr) {
					if (isGoogleSignInCancelledError(legacyPluginErr)) throw legacyPluginErr;
					nativeResult = await withAuthTimeout(FirebaseAuthentication.signInWithGoogle({ useCredentialManager: true }), 35e3, "Google Sign-In timed out. Please try again.");
				}
				idToken = nativeResult.credential?.idToken;
			} catch (fbPluginErr) {
				if (isGoogleSignInCancelledError(fbPluginErr)) throw fbPluginErr;
				lastNativeError = fbPluginErr;
			}
			else if (!idToken && !Capacitor.isPluginAvailable("NativeGoogleAuth")) throw new Error("Native Google Sign-In plugin is not loaded in this Android APK build. Rebuild and sync Android (npx cap sync android && ./gradlew assembleRelease).");
			if (!idToken) {
				if (lastNativeError && !isPluginNotImplementedError(lastNativeError)) throw lastNativeError;
				throw new Error("Google Sign-In did not return an ID token. Verify the APK signing SHA-1/SHA-256 and Firebase Google provider configuration.");
			}
			const credential = GoogleAuthProvider.credential(idToken);
			return (await withAuthTimeout(signInWithCredential(auth, credential), 15e3, "Firebase Google authentication timed out. Please check your internet connection and retry.")).user;
		}
		return (await signInWithPopup(auth, googleProvider)).user;
	} catch (error) {
		const code = error?.code || "";
		if (!Capacitor.isNativePlatform() && (code === "auth/popup-blocked" || code === "auth/operation-not-supported-in-this-environment")) {
			try {
				sessionStorage.setItem("alphamate_google_redirect_pending", "1");
			} catch {}
			await signInWithRedirect(auth, googleProvider);
			return null;
		}
		console.error("Google Sign-In Error:", {
			code: error?.code,
			message: error?.message
		});
		throw error;
	}
}
/**
* Resolve any pending Google redirect sign-in on boot
*/
async function consumeGoogleRedirectResult() {
	if (Capacitor.isNativePlatform()) return null;
	try {
		const result = await getRedirectResult(auth);
		try {
			sessionStorage.removeItem("alphamate_google_redirect_pending");
		} catch {}
		return result?.user || null;
	} catch (error) {
		try {
			sessionStorage.removeItem("alphamate_google_redirect_pending");
		} catch {}
		console.warn("Google Redirect Result Error:", error);
		return null;
	}
}
/**
* Sign In with Email & Password
*/
async function signInWithEmail(email, pass) {
	try {
		return (await signInWithEmailAndPassword(auth, email, pass)).user;
	} catch (error) {
		console.error("Email Sign-In Error:", error);
		throw error;
	}
}
/**
* Register with Email & Password (optionally skip Firebase verification link when using Resend Email OTP)
*/
async function registerWithEmail(email, pass, options) {
	try {
		const result = await createUserWithEmailAndPassword(auth, email, pass);
		if (!options?.skipVerificationEmail && result.user && !result.user.emailVerified) await sendEmailVerification(result.user).catch((err) => {
			console.warn("Could not send verification email:", err);
		});
		return result.user;
	} catch (error) {
		console.error("Email Registration Error:", error);
		throw error;
	}
}
async function resendVerificationEmail() {
	if (!auth.currentUser) throw new Error("No active account found to verify.");
	await sendEmailVerification(auth.currentUser);
}
async function reloadCurrentFirebaseUser() {
	if (!auth.currentUser) return null;
	await reload(auth.currentUser);
	return auth.currentUser;
}
async function sendPasswordReset(email) {
	await sendPasswordResetEmail(auth, email.trim());
}
/**
* Sign in with a server-minted Firebase Custom Token (used after server-side Email OTP login validation)
*/
async function signInWithFirebaseCustomToken(customToken) {
	return (await signInWithCustomToken(auth, customToken)).user;
}
/**
* Attach or update an Email/Password credential on the currently signed-in Firebase user
* (e.g., when a Google user sets their password during in-app registration so both Google and
* Email+Password open the exact same UID).
*/
async function linkOrSetUserPassword(email, password) {
	const activeUser = auth.currentUser;
	if (!activeUser) throw new Error("No active authenticated session found to attach password.");
	const cleanEmail = (email || activeUser.email || "").trim().toLowerCase();
	if (!cleanEmail) throw new Error("No email address is associated with this account.");
	if (hasFirebasePasswordProvider(activeUser)) {
		await updatePassword(activeUser, password);
		await reload(activeUser).catch(() => {});
		return auth.currentUser || activeUser;
	}
	try {
		const cred = EmailAuthProvider.credential(cleanEmail, password);
		return (await linkWithCredential(activeUser, cred)).user;
	} catch (err) {
		if (err?.code === "auth/provider-already-linked") {
			await updatePassword(activeUser, password);
			await reload(activeUser).catch(() => {});
			return auth.currentUser || activeUser;
		}
		throw err;
	}
}
/**
* Serialize a FirebaseUser (including stsTokenManager refresh token) for instant multi-account switching on this device.
*/
function serializeFirebaseUserBlob(fbUser) {
	if (!fbUser || typeof fbUser.toJSON !== "function") return null;
	try {
		const raw = fbUser.toJSON();
		if (!raw || typeof raw !== "object" || !raw.uid || !raw.stsTokenManager?.refreshToken) return null;
		return JSON.parse(JSON.stringify(raw));
	} catch {
		return null;
	}
}
/**
* Reconstruct and activate a previously authenticated FirebaseUser on the default Auth instance
* without prompting for password or OTP.
*/
async function hydrateFirebaseUserOnDefaultAuth(persistedBlob) {
	if (!persistedBlob?.uid || !persistedBlob?.stsTokenManager?.refreshToken) return null;
	const existingUser = auth.currentUser;
	if (existingUser && existingUser.uid === persistedBlob.uid) {
		await existingUser.getIdToken().catch(() => {});
		return existingUser;
	}
	const normalizedBlob = {
		...persistedBlob,
		apiKey: firebase_applet_config_default.apiKey,
		appName: auth.name
	};
	let userCtor = auth.currentUser?.constructor;
	let tempApp = null;
	const tempName = `alphamate_hydrator_${Date.now()}`;
	const storageKey = `firebase:authUser:${firebase_applet_config_default.apiKey}:${tempName}`;
	try {
		if (!userCtor || typeof userCtor._fromJSON !== "function") {
			localStorage.setItem(storageKey, JSON.stringify({
				...normalizedBlob,
				appName: tempName
			}));
			tempApp = initializeApp(firebase_applet_config_default, tempName);
			const tempAuth = initializeAuth(tempApp, { persistence: browserLocalPersistence });
			if (typeof tempAuth.authStateReady === "function") await tempAuth.authStateReady();
			userCtor = tempAuth.currentUser?.constructor;
		}
		if (!userCtor || typeof userCtor._fromJSON !== "function") return null;
		const hydratedUser = userCtor._fromJSON(auth, normalizedBlob);
		await updateCurrentUser(auth, hydratedUser);
		await hydratedUser.getIdToken(true);
		return auth.currentUser || hydratedUser;
	} catch (err) {
		console.warn("Multi-account local token hydration warning:", err);
		return null;
	} finally {
		try {
			localStorage.removeItem(storageKey);
		} catch {}
		if (tempApp) await deleteApp(tempApp).catch(() => {});
	}
}
/**
* Detach the active user from default Auth without revoking saved refresh tokens on other slots
* (used when starting the "Add New Account" flow).
*/
async function clearDefaultAuthCurrentUser() {
	detachAllSharedUserDocListeners();
	try {
		await updateCurrentUser(auth, null);
	} catch {
		await signOut(auth).catch(() => {});
	}
}
/**
* Check if a username is available across Firestore users (excluding the caller's own UID).
*/
async function checkUsernameAvailabilityFirestore(username, excludeUid) {
	const clean = String(username || "").trim().toLowerCase().replace(/[^a-z0-9_]/g, "");
	if (clean.length < 3) return false;
	if (isFirestoreQuotaExceeded()) return true;
	try {
		const snap = await getDocs(query(collection(db, "users"), where("usernameLower", "==", clean), limit(5)));
		for (const d of snap.docs) if (!excludeUid || d.id !== excludeUid) return false;
		return true;
	} catch (err) {
		if (isFirestoreQuotaExceededError(err)) notifyFirestoreQuotaExceeded();
		return true;
	}
}
/**
* Log Out
*/
async function logoutUser() {
	try {
		detachAllSharedUserDocListeners();
		invalidateUserProfileCache();
		if (Capacitor.isNativePlatform()) {
			if (Capacitor.isPluginAvailable("FirebaseAuthentication")) await withAuthTimeout(FirebaseAuthentication.signOut(), 2500, "Sign out timeout").catch(() => {});
			if (Capacitor.isPluginAvailable("NativeGoogleAuth")) await withAuthTimeout(NativeGoogleAuth.signOut(), 2500, "Sign out timeout").catch(() => {});
		}
		await signOut(auth);
	} catch (error) {
		console.error("Sign-Out Error:", error);
		throw error;
	}
}
function stripUndefinedFields(value) {
	if (Array.isArray(value)) return value.filter((item) => item !== void 0).map((item) => stripUndefinedFields(item));
	if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype) {
		const out = {};
		for (const [k, v] of Object.entries(value)) if (v !== void 0) out[k] = stripUndefinedFields(v);
		return out;
	}
	return value;
}
/**
* Save / Update User Profile in Firestore
*/
async function syncUserProfileToFirestore(userData, options) {
	if (!userData?.id) return;
	if (options?.background && isFirestoreQuotaExceeded()) return;
	const path = `users/${userData.id}`;
	try {
		const { password: _omitPassword, coverImage, coins, diamonds, heldDiamonds, lastAgencyCreditTxId: _omitAgencyTx, lastGiftCreditTxId: _omitGiftTx, ...restUser } = userData;
		const rawProfile = {
			...restUser,
			usernameLower: String(userData.username || "").trim().toLowerCase(),
			displayNameLower: String(userData.displayName || "").trim().toLowerCase(),
			uniqueIdLower: String(userData.uniqueId || "").trim().toLowerCase(),
			avatar: sanitizeAvatarString(userData.avatar),
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		if (options?.isNewUserDoc === true || options?.allowWalletWrite === true) {
			if (coins !== void 0) rawProfile.coins = coins;
			if (diamonds !== void 0) rawProfile.diamonds = diamonds;
			if (heldDiamonds !== void 0) rawProfile.heldDiamonds = heldDiamonds;
		}
		if (typeof coverImage === "string" && coverImage.length > 0 && coverImage.length <= 8e4) rawProfile.coverImage = coverImage;
		const sanitizedProfile = stripUndefinedFields(stripAdminProtectedUserFields(rawProfile, { isNewUserDoc: options?.isNewUserDoc }));
		await withFirestoreTimeout(setDoc(doc(db, "users", userData.id), sanitizedProfile, { merge: true }), 9e3, "User profile sync");
	} catch (error) {
		if (options?.background) {
			handleBackgroundWriteError(error, "write", path);
			return;
		}
		handleFirestoreError(error, "write", path);
	}
}
var USER_PROFILE_CACHE_TTL_MS = 6e4;
var USER_PROFILE_CACHE_MAX = 250;
var userProfileMemoryCache = /* @__PURE__ */ new Map();
var inflightUserProfileFetches = /* @__PURE__ */ new Map();
var sharedUserDocListeners = /* @__PURE__ */ new Map();
var firestoreReadStats = {
	userProfileCacheHits: 0,
	userProfileNetworkReads: 0,
	dedupedListenerSubscriptions: 0
};
function cacheUserProfile(userId, data) {
	if (!userId || !data) return;
	if (userProfileMemoryCache.size >= USER_PROFILE_CACHE_MAX && !userProfileMemoryCache.has(userId)) {
		const oldest = userProfileMemoryCache.keys().next().value;
		if (oldest !== void 0) userProfileMemoryCache.delete(oldest);
	}
	userProfileMemoryCache.set(userId, {
		data,
		expiresAt: Date.now() + USER_PROFILE_CACHE_TTL_MS
	});
}
function invalidateUserProfileCache(userId) {
	if (!userId) {
		userProfileMemoryCache.clear();
		return;
	}
	userProfileMemoryCache.delete(userId);
}
function detachAllSharedUserDocListeners() {
	sharedUserDocListeners.forEach((entry) => {
		try {
			entry.unsub();
		} catch {}
	});
	sharedUserDocListeners.clear();
}
/**
* Fetch User Profile from Firestore (with 60s TTL cache + in-flight deduplication).
*/
async function getUserProfileFromFirestore(userId, options) {
	const cleanId = String(userId || "").trim();
	if (!cleanId) return null;
	const path = `users/${cleanId}`;
	if (!auth.currentUser) {
		const cached = userProfileMemoryCache.get(cleanId);
		return cached ? cached.data : null;
	}
	if (!options?.forceRefresh) {
		const cached = userProfileMemoryCache.get(cleanId);
		if (cached && Date.now() < cached.expiresAt) {
			firestoreReadStats.userProfileCacheHits += 1;
			return cached.data;
		}
		const inflight = inflightUserProfileFetches.get(cleanId);
		if (inflight) {
			firestoreReadStats.userProfileCacheHits += 1;
			return inflight;
		}
	}
	const userRef = doc(db, "users", cleanId);
	const fetchTask = (async () => {
		try {
			firestoreReadStats.userProfileNetworkReads += 1;
			const snap = await withFirestoreTimeout(getDoc(userRef), 15e3, "Loading user profile");
			const data = snap.exists() ? snap.data() : null;
			if (data) cacheUserProfile(userId, data);
			return data;
		} catch (error) {
			if (isFirestoreQuotaExceededError(error)) {
				notifyFirestoreQuotaExceeded();
				console.warn(`Firestore quota reached loading profile (${path}); falling back to local cache.`);
				throw error;
			}
			if (isTransientFirestoreNetworkError(error)) {
				try {
					const cachedSnap = await getDocFromCache(userRef);
					if (cachedSnap.exists()) {
						const cachedData = cachedSnap.data();
						cacheUserProfile(userId, cachedData);
						return cachedData;
					}
				} catch {}
				const msg = error instanceof Error ? error.message : String(error);
				console.warn(`Transient network delay loading profile (${path}): ${msg}; falling back to local cache.`);
				throw error;
			}
			if (!auth.currentUser && isPermissionDeniedError(error)) return null;
			handleFirestoreError(error, "get", path);
		} finally {
			inflightUserProfileFetches.delete(cleanId);
		}
	})();
	inflightUserProfileFetches.set(cleanId, fetchTask);
	return fetchTask;
}
function attachSharedUserDocListener(userId, onUpdate, onError) {
	let entry = sharedUserDocListeners.get(userId);
	if (entry) {
		firestoreReadStats.dedupedListenerSubscriptions += 1;
		entry.subscribers.add(onUpdate);
		if (entry.hasSnapshot) try {
			onUpdate(entry.lastSnapshot ?? null);
		} catch {}
	} else {
		entry = {
			subscribers: /* @__PURE__ */ new Set([onUpdate]),
			hasSnapshot: false,
			lastSnapshot: null,
			unsub: () => {}
		};
		const currentEntry = entry;
		currentEntry.unsub = onSnapshot(doc(db, "users", userId), (snap) => {
			const payload = snap.exists() ? {
				id: snap.id,
				...snap.data()
			} : null;
			if (payload) cacheUserProfile(userId, payload);
			currentEntry.lastSnapshot = payload;
			currentEntry.hasSnapshot = true;
			currentEntry.subscribers.forEach((cb) => {
				try {
					cb(payload);
				} catch {}
			});
		}, (error) => {
			if (sharedUserDocListeners.get(userId) === currentEntry) sharedUserDocListeners.delete(userId);
			onError(error);
		});
		sharedUserDocListeners.set(userId, currentEntry);
	}
	let unsubscribed = false;
	return () => {
		if (unsubscribed) return;
		unsubscribed = true;
		const active = sharedUserDocListeners.get(userId);
		if (!active) return;
		active.subscribers.delete(onUpdate);
		if (active.subscribers.size === 0) {
			sharedUserDocListeners.delete(userId);
			try {
				active.unsub();
			} catch {}
		}
	};
}
/**
* Real-time Listener for User Profile (deduplicated per UID via ref-counted registry).
*/
function subscribeToUserProfile(userId, onUpdate) {
	const cleanId = String(userId || "").trim();
	if (!cleanId || !auth.currentUser) return () => {};
	const path = `users/${cleanId}`;
	return attachSharedUserDocListener(cleanId, (data) => {
		if (data) onUpdate(data);
	}, (error) => {
		handleSnapshotListenerError(error, "get", path);
	});
}
/**
* Safe real-time Listener for viewing another user's public Firestore profile (deduplicated per UID).
*/
function subscribeToPublicUserProfile(userId, onUpdate) {
	const cleanId = String(userId || "").trim();
	if (!cleanId || !auth.currentUser || !FIRESTORE_VALID_ID_RE.test(cleanId) || cleanId.startsWith("user_") || isFirestoreQuotaExceeded()) return () => {};
	return attachSharedUserDocListener(cleanId, onUpdate, (error) => {
		if (isFirestoreQuotaExceededError(error)) notifyFirestoreQuotaExceeded();
		if (!auth.currentUser && isPermissionDeniedError(error)) return;
		console.warn("Public user profile listener warning:", error);
	});
}
function getCanonicalPartyRoomId(hostUid) {
	return `party_host_${String(hostUid || "").trim()}`;
}
function getCanonicalLiveStreamId(hostUid) {
	return `live_host_${String(hostUid || "").trim()}`;
}
function isLegacyErrorCardId(id) {
	return /^party_\d+$/.test(id) || /^live_my_\d+$/.test(id);
}
/**
* Purge legacy, duplicate, or stuck Party Room & Solo Live cards owned by the signed-in host.
*/
async function purgeStaleHostCardsInFirestore(hostUid, options) {
	if (!hostUid || auth.currentUser?.uid !== hostUid || isFirestoreQuotaExceeded()) return;
	try {
		const myRoomsSnap = await getDocs(query(collection(db, "partyRooms"), where("host.id", "==", hostUid), limit(25)));
		const canonicalPartyId = getCanonicalPartyRoomId(hostUid);
		const keepPartyId = options?.keepPartyId ?? canonicalPartyId;
		await Promise.all(myRoomsSnap.docs.map(async (d) => {
			const data = d.data();
			if (isLegacyErrorCardId(d.id) || data?.isActive === false || data?.roomStatus === "ended" || !Array.isArray(data?.seats) || (keepPartyId ? d.id !== keepPartyId : true)) await deletePartyRoomFromFirestore(d.id, typeof data?.sessionId === "string" ? data.sessionId : void 0).catch(() => {});
		}));
	} catch (err) {
		if (isFirestoreQuotaExceededError(err)) {
			notifyFirestoreQuotaExceeded();
			return;
		}
	}
	try {
		const myStreamsSnap = await getDocs(query(collection(db, "liveStreams"), where("host.id", "==", hostUid), limit(25)));
		const keepLiveId = options?.keepLiveId || null;
		await Promise.all(myStreamsSnap.docs.map(async (d) => {
			if (!keepLiveId || d.id !== keepLiveId || isLegacyErrorCardId(d.id)) await deleteDoc(doc(db, "liveStreams", d.id)).catch(() => {});
		}));
	} catch (err) {
		if (isFirestoreQuotaExceededError(err)) notifyFirestoreQuotaExceeded();
	}
}
/**
* Save Party Room to Firestore with Payload Sanitization
* Strips unbounded sub-objects, large base64 photos, and cover images to stay well below 1MB.
*/
async function syncPartyRoomToFirestore(room, options) {
	if (!room?.id || isLegacyErrorCardId(room.id) || isFirestoreQuotaExceeded() || !auth.currentUser?.uid) return;
	const path = `partyRooms/${room.id}`;
	try {
		const parsedViewers = typeof room.activeViewers === "number" && Number.isFinite(room.activeViewers) ? Math.max(0, Math.floor(room.activeViewers)) : 0;
		const sanitizedPayload = stripUndefinedFields({
			id: room.id,
			sessionId: typeof room.sessionId === "string" ? room.sessionId.slice(0, 128) : "",
			title: (room.title || "").slice(0, 100),
			category: room.category || "Chat",
			announcement: (room.announcement || "").slice(0, 200),
			activeViewers: parsedViewers,
			isHostPresent: room.isHostPresent !== false,
			level: Number(room.level) || 1,
			totalGiftCoins: Number(room.totalGiftCoins) || 0,
			isActive: room.isActive !== false,
			roomStatus: room.isActive !== false ? "ready" : "ended",
			coverImageUrl: typeof room.coverImageUrl === "string" && room.coverImageUrl.startsWith("https://") ? room.coverImageUrl : "",
			backgroundTheme: room.backgroundTheme || "moon_express",
			customBackgroundUrl: typeof room.customBackgroundUrl === "string" && room.customBackgroundUrl.startsWith("https://") ? room.customBackgroundUrl.slice(0, 2048) : "",
			seatTheme: room.seatTheme || "royal_gold_diya",
			nowPlaying: room.nowPlaying || "",
			isMusicPlaying: typeof room.isMusicPlaying === "boolean" ? room.isMusicPlaying : false,
			musicTrackIndex: typeof room.musicTrackIndex === "number" && Number.isFinite(room.musicTrackIndex) ? Math.max(0, Math.floor(room.musicTrackIndex)) : 0,
			...room.musicTrack !== void 0 ? { musicTrack: room.musicTrack } : {},
			...typeof room.musicStartedAtMs === "number" ? { musicStartedAtMs: room.musicStartedAtMs } : {},
			...typeof room.musicPositionSec === "number" ? { musicPositionSec: room.musicPositionSec } : {},
			...Array.isArray(room.musicQueue) ? { musicQueue: room.musicQueue.slice(0, 15) } : {},
			...typeof room.musicLoop === "boolean" ? { musicLoop: room.musicLoop } : {},
			...typeof room.musicUpdatedBy === "string" ? { musicUpdatedBy: room.musicUpdatedBy.slice(0, 64) } : {},
			moderatorIds: (room.moderatorIds || []).slice(0, 10),
			kickedUserIds: (room.kickedUserIds || []).slice(0, 100),
			blockedUserIds: (room.blockedUserIds || []).slice(0, 100),
			host: {
				id: room.host?.id || "",
				uniqueId: room.host?.uniqueId || room.host?.id || "",
				displayName: room.host?.displayName || "Host",
				username: room.host?.username || "",
				avatar: sanitizeAvatarString(room.host?.avatar),
				level: Number(room.host?.level ?? 0),
				vipTier: Number(room.host?.vipTier ?? 0),
				isVerified: !!room.host?.isVerified
			},
			seats: (Array.isArray(room.seats) ? room.seats : []).map((s) => ({
				seatIndex: Number(s.seatIndex),
				isMuted: !!s.isMuted,
				isHostMuted: !!s.isHostMuted,
				isLocked: !!s.isLocked,
				isSpeaking: !!s.isSpeaking,
				receivedCoins: Number(s.receivedCoins) || 0,
				user: s.user ? {
					id: s.user.id,
					uniqueId: s.user.uniqueId || s.user.id,
					displayName: s.user.displayName,
					avatar: sanitizeAvatarString(s.user.avatar),
					level: Number(s.user.level ?? 0),
					vipTier: Number(s.user.vipTier ?? 0),
					isVerified: !!s.user.isVerified
				} : null
			})),
			hostLeftAtMs: null,
			autoCloseAtMs: null,
			lastHeartbeat: serverTimestamp(),
			lastHeartbeatMs: Date.now(),
			lastSeenAt: serverTimestamp(),
			lastSeenAtMs: Date.now(),
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		});
		const executeWrite = () => options?.overwrite ? setDoc(doc(db, "partyRooms", room.id), sanitizedPayload) : setDoc(doc(db, "partyRooms", room.id), sanitizedPayload, { merge: true });
		let writePromise = executeWrite();
		try {
			await withFirestoreTimeout(writePromise, 1e4, "Party Room sync");
		} catch (err) {
			if (err?.code === "permission-denied" && auth.currentUser) try {
				await auth.currentUser.getIdToken(true);
				writePromise = executeWrite();
				await withFirestoreTimeout(writePromise, 1e4, "Party Room sync retry");
				return;
			} catch (retryErr) {
				err = retryErr;
			}
			if (isTransientFirestoreNetworkError(err)) {
				writePromise.catch((delayedErr) => {
					if (isFirestoreQuotaExceededError(delayedErr)) {
						notifyFirestoreQuotaExceeded();
						return;
					}
					if (!isTransientFirestoreNetworkError(delayedErr)) console.warn(`Delayed Party Room Firestore write error (${path}):`, delayedErr);
				});
				console.warn(`Transient Firestore delay syncing ${path}; continuing launch while queued write commits in background.`);
				return;
			}
			throw err;
		}
	} catch (error) {
		if (isFirestoreQuotaExceededError(error)) {
			notifyFirestoreQuotaExceeded();
			return;
		}
		if (isTransientFirestoreNetworkError(error)) {
			console.warn(`Transient Firestore network delay on ${path}; queued write will sync automatically.`);
			return;
		}
		handleFirestoreError(error, "write", path);
		throw error;
	}
}
/**
* Update specific Party Room fields (moderation, seat mute/lock, metadata)
*/
async function updatePartyRoomFields(roomId, fields) {
	if (!roomId || isFirestoreQuotaExceeded() || !auth.currentUser?.uid) return;
	const path = `partyRooms/${roomId}`;
	try {
		await updateDoc(doc(db, "partyRooms", roomId), stripUndefinedFields({
			...fields,
			...Object.prototype.hasOwnProperty.call(fields, "seats") ? { lastSeenAtMs: Date.now() } : {},
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		}));
	} catch (error) {
		if (error?.code === "not-found") return;
		handleBackgroundWriteError(error, "write", path);
	}
}
/**
* Host heartbeat for Party Rooms so crashed/disconnected hosts never leave stuck ghost cards
*/
async function updatePartyRoomHeartbeat(roomId, activeViewers) {
	if (!roomId || isFirestoreQuotaExceeded() || !auth.currentUser?.uid) return;
	try {
		const nowMs = Date.now();
		await updateDoc(doc(db, "partyRooms", roomId), {
			isHostPresent: true,
			hostLeftAtMs: null,
			autoCloseAtMs: null,
			lastHeartbeat: serverTimestamp(),
			lastHeartbeatMs: nowMs,
			lastSeenAt: serverTimestamp(),
			lastSeenAtMs: nowMs,
			...typeof activeViewers === "number" && Number.isFinite(activeViewers) ? { activeViewers: Math.max(1, Math.floor(activeViewers)) } : {},
			updatedAt: new Date(nowMs).toISOString()
		});
	} catch (error) {
		if (error?.code === "not-found") return;
		if (isFirestoreQuotaExceededError(error)) {
			notifyFirestoreQuotaExceeded();
			return;
		}
	}
}
async function deleteCollectionDocsInBatches(colRef) {
	try {
		while (true) {
			const snap = await getDocs(query(colRef, limit(200)));
			if (snap.empty) break;
			const batch = writeBatch(db);
			snap.docs.forEach((d) => batch.delete(d.ref));
			await batch.commit();
			if (snap.size < 200) break;
		}
	} catch (err) {
		if (isFirestoreQuotaExceededError(err)) notifyFirestoreQuotaExceeded();
	}
}
/**
* Permanently delete Party Room and its session/legacy subcollections from Firestore when host closes room
*/
async function deletePartyRoomFromFirestore(roomId, sessionId) {
	if (!roomId || !auth.currentUser?.uid) return;
	try {
		let resolvedSessionId = typeof sessionId === "string" && FIRESTORE_VALID_ID_RE.test(sessionId) ? sessionId : "";
		if (!resolvedSessionId && !isFirestoreQuotaExceeded()) {
			const existingSnap = await getDoc(doc(db, "partyRooms", roomId)).catch(() => null);
			const rawSession = existingSnap?.exists() ? existingSnap.data()?.sessionId : "";
			if (typeof rawSession === "string" && FIRESTORE_VALID_ID_RE.test(rawSession)) resolvedSessionId = rawSession;
		}
		if (!isFirestoreQuotaExceeded()) {
			const cleanupTasks = [
				deleteCollectionDocsInBatches(collection(db, "partyRooms", roomId, "voiceParticipants")),
				deleteCollectionDocsInBatches(collection(db, "partyRooms", roomId, "messages")),
				deleteCollectionDocsInBatches(collection(db, "partyRooms", roomId, "stats")),
				deleteCollectionDocsInBatches(collection(db, "partyRooms", roomId, "heartEvents"))
			];
			if (resolvedSessionId) cleanupTasks.push(deleteCollectionDocsInBatches(collection(db, "partyRooms", roomId, "sessions", resolvedSessionId, "messages")), deleteCollectionDocsInBatches(collection(db, "partyRooms", roomId, "sessions", resolvedSessionId, "stats")), deleteCollectionDocsInBatches(collection(db, "partyRooms", roomId, "sessions", resolvedSessionId, "heartEvents")));
			await Promise.all(cleanupTasks);
		}
		await deleteDoc(doc(db, "partyRooms", roomId));
	} catch (error) {
		if (isFirestoreQuotaExceededError(error)) {
			notifyFirestoreQuotaExceeded();
			return;
		}
		console.warn("Error deleting party room from Firestore:", error);
	}
}
var HOST_LEFT_AUTO_CLOSE_MS = 5e3;
var PARTY_ROOM_STALE_MS = 28e3;
function getCardServerHeartbeatMs(raw) {
	if (!raw) return null;
	if (typeof raw._serverHeartbeatMs === "number" && Number.isFinite(raw._serverHeartbeatMs)) return raw._serverHeartbeatMs;
	if (typeof raw.lastHeartbeat?.toMillis === "function") return raw.lastHeartbeat.toMillis();
	if (typeof raw.lastSeenAt?.toMillis === "function") return raw.lastSeenAt.toMillis();
	return null;
}
function isDiscoveryCardExpired(raw, staleMs, now = Date.now()) {
	if (!raw || raw.isActive === false || raw.roomStatus === "ended") return true;
	const autoCloseAtMs = typeof raw.autoCloseAtMs === "number" && Number.isFinite(raw.autoCloseAtMs) && raw.autoCloseAtMs > 0 ? raw.autoCloseAtMs : null;
	if (autoCloseAtMs !== null && now >= autoCloseAtMs) return true;
	const hostLeftAtMs = typeof raw.hostLeftAtMs === "number" && Number.isFinite(raw.hostLeftAtMs) && raw.hostLeftAtMs > 0 ? raw.hostLeftAtMs : null;
	if (raw.isHostPresent === false) {
		if (hostLeftAtMs !== null) {
			if (now - hostLeftAtMs >= 5e3) return true;
		} else if (autoCloseAtMs === null) return true;
	}
	const serverHeartbeatMs = getCardServerHeartbeatMs(raw);
	if (serverHeartbeatMs !== null) {
		if (now - serverHeartbeatMs > staleMs) return true;
		return false;
	}
	const clientTs = Number(raw.lastHeartbeatMs || raw.lastSeenAtMs || 0);
	if (!clientTs || !Number.isFinite(clientTs)) return true;
	if (now - clientTs > staleMs + 15e3) return true;
	return false;
}
/**
* Real-time Listener for Party Rooms (strictly 1 valid active card per host, ghost/expired cards excluded)
*/
function subscribeToPartyRooms(onUpdate) {
	const path = "partyRooms";
	const activeRoomsQuery = query(collection(db, "partyRooms"), where("isActive", "==", true));
	return onSnapshot(activeRoomsQuery, (snapshot) => {
		const now = Date.now();
		const byHostId = /* @__PURE__ */ new Map();
		const myUid = auth.currentUser?.uid || "";
		snapshot.docs.forEach((docSnap) => {
			const raw = docSnap.data();
			const id = docSnap.id;
			const hostId = String(raw?.host?.id || "").trim();
			if (!id || isLegacyErrorCardId(id) || !hostId || raw?.isActive !== true || raw?.roomStatus === "ended" || isDiscoveryCardExpired(raw, 28e3, now)) {
				if (myUid && hostId === myUid && !isFirestoreQuotaExceeded()) deleteDoc(doc(db, "partyRooms", id)).catch(() => {});
				return;
			}
			const serverHeartbeatMs = getCardServerHeartbeatMs(raw);
			const normalized = {
				...raw,
				id,
				seats: Array.isArray(raw.seats) ? raw.seats : [],
				activeViewers: typeof raw.activeViewers === "number" && Number.isFinite(raw.activeViewers) ? Math.max(0, Math.floor(raw.activeViewers)) : 0,
				isHostPresent: raw.isHostPresent !== false,
				hostLeftAtMs: typeof raw.hostLeftAtMs === "number" && Number.isFinite(raw.hostLeftAtMs) ? raw.hostLeftAtMs : null,
				autoCloseAtMs: typeof raw.autoCloseAtMs === "number" && Number.isFinite(raw.autoCloseAtMs) ? raw.autoCloseAtMs : null,
				_serverHeartbeatMs: serverHeartbeatMs
			};
			const existing = byHostId.get(hostId);
			if (!existing) {
				byHostId.set(hostId, normalized);
				return;
			}
			const canonicalId = getCanonicalPartyRoomId(hostId);
			if (id === canonicalId || existing.id !== canonicalId && Number(normalized.lastSeenAtMs || 0) >= Number(existing.lastSeenAtMs || 0)) {
				if (myUid && hostId === myUid && existing.id !== id && !isFirestoreQuotaExceeded()) deleteDoc(doc(db, "partyRooms", existing.id)).catch(() => {});
				byHostId.set(hostId, normalized);
			} else if (myUid && hostId === myUid && !isFirestoreQuotaExceeded()) deleteDoc(doc(db, "partyRooms", id)).catch(() => {});
		});
		onUpdate(Array.from(byHostId.values()));
	}, (error) => {
		handleSnapshotListenerError(error, "list", path);
	});
}
/**
* Atomically claim or release a party seat.
* A user may occupy only one guest seat in a room. The host seat is never claimable.
* Firestore transaction prevents two clients from successfully claiming the same seat.
*/
async function updatePartyRoomSeat(roomId, seatIndex, user, currentUserId, initialMuted = false) {
	if (!roomId || !auth.currentUser?.uid) return {
		success: false,
		reason: "AUTH_REQUIRED"
	};
	const roomRef = doc(db, "partyRooms", roomId);
	const effectiveUserId = user?.id || currentUserId || auth.currentUser.uid;
	try {
		return await runTransaction(db, async (transaction) => {
			const snapshot = await transaction.get(roomRef);
			if (!snapshot.exists()) return {
				success: false,
				reason: "ROOM_NOT_FOUND"
			};
			const room = snapshot.data();
			if (room.isActive === false) return {
				success: false,
				reason: "ROOM_CLOSED"
			};
			const kickedIds = Array.isArray(room.kickedUserIds) ? room.kickedUserIds : [];
			const blockedIds = Array.isArray(room.blockedUserIds) ? room.blockedUserIds : [];
			if (user && (kickedIds.includes(effectiveUserId) || blockedIds.includes(effectiveUserId))) return {
				success: false,
				reason: "USER_RESTRICTED"
			};
			const totalCapacity = room.level === 4 ? 16 : room.level === 3 ? 12 : room.level === 1 ? 4 : 8;
			let seats = Array.isArray(room.seats) ? room.seats.map((seat) => ({ ...seat })) : [];
			for (let idx = 0; idx < totalCapacity; idx++) if (!seats.some((s) => Number(s.seatIndex) === idx)) seats.push({
				seatIndex: idx,
				user: null,
				isMuted: false,
				isHostMuted: false,
				isLocked: false,
				isSpeaking: false,
				receivedCoins: 0
			});
			let target = seats.findIndex((seat) => Number(seat.seatIndex) === seatIndex);
			if (target < 0) {
				const isVipSeat = seatIndex === 100;
				seats.push({
					seatIndex,
					user: null,
					isMuted: false,
					isHostMuted: false,
					isLocked: isVipSeat,
					isVipGuest: isVipSeat,
					isSpeaking: false,
					receivedCoins: 0
				});
				target = seats.length - 1;
			}
			const targetSeat = seats[target];
			if (!user) seats = seats.map((s) => {
				if (Number(s.seatIndex) === seatIndex || s.user && s.user.id === effectiveUserId) return {
					...s,
					user: null,
					isSpeaking: false,
					isMuted: false,
					isHostMuted: false
				};
				return s;
			});
			else {
				if (targetSeat.isLocked) return {
					success: false,
					reason: "SEAT_LOCKED"
				};
				if (targetSeat.user && targetSeat.user.id !== user.id) return {
					success: false,
					reason: "SEAT_OCCUPIED"
				};
				seats = seats.map((s) => {
					if (s.user && s.user.id === user.id && Number(s.seatIndex) !== seatIndex) return {
						...s,
						user: null,
						isSpeaking: false,
						isMuted: false,
						isHostMuted: false
					};
					return s;
				});
				seats[target] = {
					...targetSeat,
					seatIndex,
					user: {
						id: user.id,
						uniqueId: user.uniqueId || user.id,
						displayName: user.displayName || user.username || "User",
						avatar: sanitizeAvatarString(user.avatar),
						level: Number(user.level ?? 0),
						vipTier: Number(user.vipTier ?? 0),
						isVerified: !!user.isVerified
					},
					isSpeaking: false,
					isMuted: Boolean(initialMuted || targetSeat.isHostMuted)
				};
			}
			transaction.update(roomRef, {
				seats,
				lastSeenAtMs: Date.now(),
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			});
			return {
				success: true,
				seats
			};
		});
	} catch (error) {
		handleFirestoreError(error, "write", `partyRooms/${roomId}/seats`);
		return {
			success: false,
			reason: "FIRESTORE_ERROR"
		};
	}
}
/**
* Toggle lock state on a specific guest seat (Host / Moderator action)
*/
async function togglePartySeatLockInFirestore(roomId, seatIndex, isLocked) {
	const roomRef = doc(db, "partyRooms", roomId);
	try {
		return await runTransaction(db, async (transaction) => {
			const snapshot = await transaction.get(roomRef);
			if (!snapshot.exists()) return { success: false };
			const room = snapshot.data();
			const seats = Array.isArray(room.seats) ? room.seats.map((s) => ({ ...s })) : [];
			const target = seats.findIndex((s) => Number(s.seatIndex) === seatIndex);
			if (target < 0) seats.push({
				seatIndex,
				user: null,
				isMuted: false,
				isHostMuted: false,
				isLocked,
				isSpeaking: false,
				receivedCoins: 0,
				...seatIndex === 100 ? { isVipGuest: true } : {}
			});
			else seats[target] = {
				...seats[target],
				isLocked,
				...seatIndex === 100 ? { isVipGuest: true } : {},
				...isLocked ? {
					user: null,
					isSpeaking: false,
					isMuted: false,
					isHostMuted: false
				} : {}
			};
			transaction.update(roomRef, {
				seats,
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			});
			return {
				success: true,
				seats
			};
		});
	} catch (error) {
		console.warn("Failed to toggle seat lock:", error);
		return { success: false };
	}
}
var LIVE_STREAM_STALE_MS = 28e3;
/**
* Sync active Live Stream to Firestore ONLY with verified SFU session metadata
*/
async function syncLiveStreamToFirestore(stream) {
	if (!stream?.id || isLegacyErrorCardId(stream.id) || isFirestoreQuotaExceeded()) return;
	const path = `liveStreams/${stream.id}`;
	try {
		const nowMs = Date.now();
		const sanitizedPayload = stripUndefinedFields({
			id: stream.id,
			title: (stream.title || "Live Stream").slice(0, 100),
			category: stream.category || "Live",
			tag: stream.tag || "Live",
			viewerCount: Math.max(1, Number(stream.viewerCount) || 1),
			thumbnail: sanitizeAvatarString(stream.thumbnail || stream.host?.avatar),
			coverImageUrl: typeof stream.coverImageUrl === "string" && stream.coverImageUrl.startsWith("https://") ? stream.coverImageUrl : "",
			isPK: !!stream.isPK,
			isActive: stream.isActive !== false && Boolean(stream.sfuSessionId),
			sfuSessionId: typeof stream.sfuSessionId === "string" ? stream.sfuSessionId : "",
			publishedTracks: Array.isArray(stream.publishedTracks) ? stream.publishedTracks.map((t) => ({
				trackName: String(t.trackName || ""),
				mid: t.mid ? String(t.mid) : "",
				kind: t.kind === "audio" ? "audio" : "video"
			})) : [],
			isVideoOn: stream.isVideoOn !== false,
			isMicOn: stream.isMicOn !== false,
			durationMinutes: Number(stream.durationMinutes) || 0,
			moderatorIds: Array.isArray(stream.moderatorIds) ? stream.moderatorIds.slice(0, 10) : [],
			kickedUserIds: Array.isArray(stream.kickedUserIds) ? stream.kickedUserIds.slice(0, 100) : [],
			blockedUserIds: Array.isArray(stream.blockedUserIds) ? stream.blockedUserIds.slice(0, 100) : [],
			host: {
				id: stream.host?.id || "",
				uniqueId: stream.host?.uniqueId || stream.host?.id || "",
				displayName: stream.host?.displayName || "Host",
				username: stream.host?.username || "",
				avatar: sanitizeAvatarString(stream.host?.avatar),
				level: Number(stream.host?.level ?? 0),
				vipTier: Number(stream.host?.vipTier ?? 0),
				isVerified: !!stream.host?.isVerified
			},
			isHostPresent: stream.isHostPresent !== false,
			hostLeftAtMs: null,
			autoCloseAtMs: null,
			lastHeartbeat: serverTimestamp(),
			lastHeartbeatMs: stream.lastHeartbeatMs || nowMs,
			lastSeenAt: serverTimestamp(),
			lastSeenAtMs: stream.lastSeenAtMs || nowMs,
			updatedAt: new Date(nowMs).toISOString(),
			createdAt: stream.createdAt || new Date(nowMs).toISOString()
		});
		const writePromise = setDoc(doc(db, "liveStreams", stream.id), sanitizedPayload, { merge: true });
		try {
			await withFirestoreTimeout(writePromise, 1e4, "Live Stream sync");
		} catch (err) {
			if (isTransientFirestoreNetworkError(err)) {
				writePromise.catch((delayedErr) => {
					if (isFirestoreQuotaExceededError(delayedErr)) notifyFirestoreQuotaExceeded();
				});
				console.warn(`Transient Firestore delay syncing ${path}; queued live stream write will commit in background.`);
				return;
			}
			throw err;
		}
	} catch (error) {
		if (isFirestoreQuotaExceededError(error)) {
			notifyFirestoreQuotaExceeded();
			return;
		}
		handleBackgroundWriteError(error, "write", path);
	}
}
/**
* Update Live Stream fields (camera/mic state, moderation, viewerCount)
*/
async function updateLiveStreamFields(streamId, fields) {
	if (!streamId || isFirestoreQuotaExceeded()) return;
	const path = `liveStreams/${streamId}`;
	try {
		await updateDoc(doc(db, "liveStreams", streamId), stripUndefinedFields({
			...fields,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		}));
	} catch (error) {
		if (error?.code === "not-found") return;
		handleBackgroundWriteError(error, "update", path);
	}
}
/**
* Remove Live Stream from Firestore when host finishes broadcast
*/
async function deleteLiveStreamFromFirestore(streamId) {
	if (!streamId) return;
	try {
		if (!isFirestoreQuotaExceeded()) await updateDoc(doc(db, "liveStreams", streamId), {
			isActive: false,
			endedAt: (/* @__PURE__ */ new Date()).toISOString()
		}).catch(() => {});
		await deleteDoc(doc(db, "liveStreams", streamId));
	} catch (error) {
		if (isFirestoreQuotaExceededError(error)) {
			notifyFirestoreQuotaExceeded();
			return;
		}
		console.warn("Error deleting live stream from Firestore:", error);
	}
}
/**
* Subscribe to real-time Live Streams list across all users/devices.
* Strictly exposes 1 active broadcast card per host with a published SFU session,
* using Firestore server timestamps so client clock skew never hides a fresh card.
*/
function subscribeToLiveStreams(onUpdate) {
	const path = "liveStreams";
	const activeStreamsQuery = query(collection(db, "liveStreams"), where("isActive", "==", true));
	return onSnapshot(activeStreamsQuery, (snapshot) => {
		const now = Date.now();
		const myUid = auth.currentUser?.uid || "";
		const byHostId = /* @__PURE__ */ new Map();
		snapshot.docs.forEach((docSnap) => {
			const s = {
				id: docSnap.id,
				...docSnap.data()
			};
			const hostId = String(s.host?.id || "").trim();
			if (!s.id || isLegacyErrorCardId(s.id) || !hostId || s.isActive !== true || !s.sfuSessionId || typeof s.sfuSessionId !== "string" || isDiscoveryCardExpired(s, 28e3, now)) {
				if (myUid && hostId === myUid && !isFirestoreQuotaExceeded()) deleteDoc(doc(db, "liveStreams", s.id)).catch(() => {});
				return;
			}
			const serverHeartbeatMs = getCardServerHeartbeatMs(s);
			const normalizedStream = {
				...s,
				isHostPresent: s.isHostPresent !== false,
				hostLeftAtMs: typeof s.hostLeftAtMs === "number" && Number.isFinite(s.hostLeftAtMs) ? s.hostLeftAtMs : null,
				autoCloseAtMs: typeof s.autoCloseAtMs === "number" && Number.isFinite(s.autoCloseAtMs) ? s.autoCloseAtMs : null,
				_serverHeartbeatMs: serverHeartbeatMs
			};
			const existing = byHostId.get(hostId);
			if (!existing) {
				byHostId.set(hostId, normalizedStream);
				return;
			}
			const canonicalId = getCanonicalLiveStreamId(hostId);
			if (s.id === canonicalId || existing.id !== canonicalId && Number(s.lastSeenAtMs || 0) >= Number(existing.lastSeenAtMs || 0)) {
				if (myUid && hostId === myUid && existing.id !== s.id && !isFirestoreQuotaExceeded()) deleteDoc(doc(db, "liveStreams", existing.id)).catch(() => {});
				byHostId.set(hostId, normalizedStream);
			} else if (myUid && hostId === myUid && !isFirestoreQuotaExceeded()) deleteDoc(doc(db, "liveStreams", s.id)).catch(() => {});
		});
		onUpdate(Array.from(byHostId.values()));
	}, (error) => {
		handleSnapshotListenerError(error, "list", path);
	});
}
/**
* Live Stream Comments Real-time Subscription
*/
function subscribeToLiveStreamMessages(streamId, onUpdate) {
	if (!streamId) {
		onUpdate([]);
		return () => {};
	}
	const path = `liveStreams/${streamId}/messages`;
	const messagesQuery = query(collection(db, "liveStreams", streamId, "messages"), orderBy("createdAt", "asc"), limit(100));
	return onSnapshot(messagesQuery, (snapshot) => {
		onUpdate(snapshot.docs.map((item) => ({
			id: item.id,
			...item.data()
		})));
	}, (error) => {
		if (isFirestoreQuotaExceededError(error)) {
			notifyFirestoreQuotaExceeded();
			return;
		}
		if (error?.code === "permission-denied") {
			handleSnapshotListenerError(error, "list", path);
			return;
		}
		console.warn("Live stream comments listener error:", error);
	});
}
/**
* Send comment to real-time Live Stream
*/
async function sendLiveStreamMessage(streamId, message) {
	const uid = auth.currentUser?.uid;
	if (!streamId || !uid || isFirestoreQuotaExceeded()) return;
	const path = `liveStreams/${streamId}/messages`;
	try {
		await addDoc(collection(db, "liveStreams", streamId, "messages"), stripUndefinedFields({
			...message,
			senderId: uid,
			createdAt: serverTimestamp()
		}));
	} catch (error) {
		handleBackgroundWriteError(error, "create", path);
	}
}
async function joinLiveStreamViewer(streamId, viewer) {
	if (!streamId || !auth.currentUser?.uid || isFirestoreQuotaExceeded()) return;
	const uid = auth.currentUser.uid;
	const path = `liveStreams/${streamId}/viewers/${uid}`;
	try {
		const nowMs = Date.now();
		await setDoc(doc(db, "liveStreams", streamId, "viewers", uid), stripUndefinedFields({
			id: uid,
			uniqueId: viewer?.uniqueId || uid,
			username: viewer?.username || viewer?.displayName || "viewer",
			displayName: viewer?.displayName || "Viewer",
			avatar: sanitizeAvatarString(viewer?.avatar),
			level: Number(viewer?.level ?? 0),
			vipTier: Number(viewer?.vipTier ?? 0),
			countryFlag: viewer?.countryFlag,
			isVerified: !!viewer?.isVerified,
			isHost: !!viewer?.isHost,
			joinedAtMs: viewer?.joinedAtMs || nowMs,
			lastSeenAt: serverTimestamp(),
			lastSeenAtMs: nowMs
		}), { merge: true });
	} catch (error) {
		if (isFirestoreQuotaExceededError(error)) {
			notifyFirestoreQuotaExceeded();
			return;
		}
		if (error?.code === "permission-denied") handleFirestoreError(error, "write", path);
	}
}
async function leaveLiveStreamViewer(streamId, userId) {
	const uid = userId || auth.currentUser?.uid;
	if (!streamId || !uid || isFirestoreQuotaExceeded()) return;
	try {
		await deleteDoc(doc(db, "liveStreams", streamId, "viewers", uid));
	} catch (error) {
		if (isFirestoreQuotaExceededError(error)) notifyFirestoreQuotaExceeded();
	}
}
function subscribeToLiveStreamViewers(streamId, onUpdate) {
	if (!streamId) return () => {};
	const viewersRef = collection(db, "liveStreams", streamId, "viewers");
	return onSnapshot(viewersRef, (snapshot) => {
		const now = Date.now();
		onUpdate(snapshot.docs.map((d) => ({
			id: d.id,
			...d.data()
		})).filter((v) => {
			const seenMs = typeof v.lastSeenAt?.toMillis === "function" ? v.lastSeenAt.toMillis() : typeof v.lastSeenAtMs === "number" ? v.lastSeenAtMs : now;
			return now - seenMs <= 75e3;
		}));
	}, (error) => {
		console.warn("Live viewers subscription warning:", error);
	});
}
var FIFTEEN_DAYS_MS = 1296e6;
function sanitizeDeletionReason(reason) {
	return String(reason || "").trim().slice(0, 500);
}
/**
* Temporarily deactivate user account (never deleted, unlimited recovery window).
*/
async function submitAccountDeactivationFirestore(user, reason) {
	const uid = auth.currentUser?.uid || user.id;
	if (!uid) throw new Error("Authenticated user required to deactivate account.");
	const nowIso = (/* @__PURE__ */ new Date()).toISOString();
	const cleanReason = sanitizeDeletionReason(reason);
	const userPath = `users/${uid}`;
	const reqPath = `accountDeletionRequests/${uid}`;
	try {
		await setDoc(doc(db, "users", uid), stripUndefinedFields({
			accountStatus: "deactivated",
			deactivatedAt: nowIso,
			deletionRequestedAt: null,
			scheduledPermanentDeletionAt: null,
			deletionOtpVerifiedAt: null,
			deletionReason: cleanReason,
			updatedAt: nowIso
		}), { merge: true });
	} catch (error) {
		handleFirestoreError(error, "write", userPath);
	}
	try {
		const reqDoc = stripUndefinedFields({
			uid,
			uniqueId: String(user.uniqueId || uid).slice(0, 64),
			username: String(user.username || "user").slice(0, 64),
			displayName: String(user.displayName || "Alpha Mate User").slice(0, 128),
			email: String(auth.currentUser?.email || user.email || "").toLowerCase().slice(0, 128),
			avatar: sanitizeAvatarString(user.avatar),
			type: "deactivation",
			status: "deactivated",
			otpVerified: false,
			requestedAt: nowIso,
			reason: cleanReason,
			updatedAt: nowIso
		});
		await setDoc(doc(db, "accountDeletionRequests", uid), reqDoc);
	} catch (error) {
		handleFirestoreError(error, "write", reqPath);
	}
	return { deactivatedAt: nowIso };
}
/**
* Submit OTP-verified Permanent Account Deletion request into Official 15-Day Pending Queue.
*/
async function submitPermanentDeletionRequestFirestore(user, otpVerifiedAt, reason) {
	const uid = auth.currentUser?.uid || user.id;
	if (!uid) throw new Error("Authenticated user required to request permanent account deletion.");
	if (!otpVerifiedAt) throw new Error("Email OTP verification is required before requesting permanent deletion.");
	const nowMs = Date.now();
	const nowIso = new Date(nowMs).toISOString();
	const scheduledIso = new Date(nowMs + FIFTEEN_DAYS_MS).toISOString();
	const cleanReason = sanitizeDeletionReason(reason);
	const userPath = `users/${uid}`;
	const reqPath = `accountDeletionRequests/${uid}`;
	try {
		await setDoc(doc(db, "users", uid), stripUndefinedFields({
			accountStatus: "pending_deletion",
			deletionRequestedAt: nowIso,
			scheduledPermanentDeletionAt: scheduledIso,
			deletionOtpVerifiedAt: otpVerifiedAt,
			deletionReason: cleanReason,
			updatedAt: nowIso
		}), { merge: true });
	} catch (error) {
		handleFirestoreError(error, "write", userPath);
	}
	try {
		const reqDoc = stripUndefinedFields({
			uid,
			uniqueId: String(user.uniqueId || uid).slice(0, 64),
			username: String(user.username || "user").slice(0, 64),
			displayName: String(user.displayName || "Alpha Mate User").slice(0, 128),
			email: String(auth.currentUser?.email || user.email || "").toLowerCase().slice(0, 128),
			avatar: sanitizeAvatarString(user.avatar),
			type: "permanent_delete",
			status: "pending_official_deletion",
			otpVerified: true,
			otpVerifiedAt,
			requestedAt: nowIso,
			scheduledPermanentDeletionAt: scheduledIso,
			reason: cleanReason,
			updatedAt: nowIso
		});
		await setDoc(doc(db, "accountDeletionRequests", uid), reqDoc);
	} catch (error) {
		handleFirestoreError(error, "write", reqPath);
	}
	return {
		requestedAt: nowIso,
		scheduledPermanentDeletionAt: scheduledIso
	};
}
/**
* Fetch a user's current deactivation/deletion request document.
*/
async function getAccountDeletionRequestFirestore(uid) {
	if (!uid) return null;
	const path = `accountDeletionRequests/${uid}`;
	try {
		const snap = await getDoc(doc(db, "accountDeletionRequests", uid));
		return snap.exists() ? snap.data() : null;
	} catch (error) {
		handleFirestoreError(error, "get", path);
	}
}
/**
* Recover a deactivated account (any time) or a pending permanent deletion account (within 15 days).
*/
async function recoverAccountLifecycleFirestore(user) {
	const uid = auth.currentUser?.uid || user.id;
	if (!uid) throw new Error("Authenticated user required to recover account.");
	const existingReq = await getAccountDeletionRequestFirestore(uid).catch(() => null);
	const scheduledIso = existingReq?.scheduledPermanentDeletionAt || user.scheduledPermanentDeletionAt;
	const effectiveStatus = existingReq?.status || user.accountStatus;
	if (effectiveStatus === "permanently_deleted") throw new Error("This account has already been permanently deleted and can no longer be recovered.");
	if ((effectiveStatus === "pending_official_deletion" || user.accountStatus === "pending_deletion") && scheduledIso) {
		const deadlineMs = Date.parse(scheduledIso);
		if (Number.isFinite(deadlineMs) && Date.now() >= deadlineMs) throw new Error("The 15-day recovery window has expired. This account is queued for final permanent removal and cannot be recovered.");
	}
	const nowIso = (/* @__PURE__ */ new Date()).toISOString();
	const userPath = `users/${uid}`;
	const reqPath = `accountDeletionRequests/${uid}`;
	try {
		await setDoc(doc(db, "users", uid), stripUndefinedFields({
			accountStatus: "active",
			reactivatedAt: nowIso,
			deactivatedAt: null,
			deletionRequestedAt: null,
			scheduledPermanentDeletionAt: null,
			deletionOtpVerifiedAt: null,
			updatedAt: nowIso
		}), { merge: true });
	} catch (error) {
		handleFirestoreError(error, "write", userPath);
	}
	try {
		const reqDoc = stripUndefinedFields({
			uid,
			uniqueId: String(existingReq?.uniqueId || user.uniqueId || uid).slice(0, 64),
			username: String(existingReq?.username || user.username || "user").slice(0, 64),
			displayName: String(existingReq?.displayName || user.displayName || "Alpha Mate User").slice(0, 128),
			email: String(existingReq?.email || auth.currentUser?.email || user.email || "").toLowerCase().slice(0, 128),
			avatar: sanitizeAvatarString(existingReq?.avatar || user.avatar),
			type: existingReq?.type === "permanent_delete" ? "permanent_delete" : "deactivation",
			status: "recovered",
			otpVerified: Boolean(existingReq?.otpVerified),
			...existingReq?.otpVerifiedAt ? { otpVerifiedAt: existingReq.otpVerifiedAt } : {},
			requestedAt: existingReq?.requestedAt || user.deletionRequestedAt || nowIso,
			recoveredAt: nowIso,
			processedBy: "user_self_recovery",
			updatedAt: nowIso
		});
		await setDoc(doc(db, "accountDeletionRequests", uid), reqDoc);
	} catch (error) {
		handleFirestoreError(error, "write", reqPath);
	}
	return { reactivatedAt: nowIso };
}
/**
* Real-time subscription for Official Admin Dashboard deletion queue.
*/
function subscribeToAccountDeletionRequests(onUpdate) {
	const path = "accountDeletionRequests";
	const q = query(collection(db, "accountDeletionRequests"), orderBy("updatedAt", "desc"), limit(200));
	return onSnapshot(q, (snapshot) => {
		onUpdate(snapshot.docs.map((d) => ({
			id: d.id,
			...d.data()
		})));
	}, (error) => {
		handleSnapshotListenerError(error, "list", path);
	});
}
/**
* Official Admin action: restore a user account or mark an expired request as permanently deleted.
*/
async function adminProcessAccountDeletionRequest(reqItem, action) {
	const uid = reqItem.uid;
	const nowIso = (/* @__PURE__ */ new Date()).toISOString();
	const adminEmail = auth.currentUser?.email || "official_admin";
	if (action === "restore") {
		await setDoc(doc(db, "users", uid), stripUndefinedFields({
			accountStatus: "active",
			reactivatedAt: nowIso,
			deactivatedAt: null,
			deletionRequestedAt: null,
			scheduledPermanentDeletionAt: null,
			deletionOtpVerifiedAt: null,
			updatedAt: nowIso
		}), { merge: true });
		await setDoc(doc(db, "accountDeletionRequests", uid), stripUndefinedFields({
			uid,
			uniqueId: reqItem.uniqueId || uid,
			username: reqItem.username || "user",
			displayName: String(reqItem.displayName || "Alpha Mate User").slice(0, 128),
			email: String(reqItem.email || "").toLowerCase().slice(0, 128),
			avatar: sanitizeAvatarString(reqItem.avatar || void 0),
			type: reqItem.type,
			status: "recovered",
			otpVerified: Boolean(reqItem.otpVerified),
			...reqItem.otpVerifiedAt ? { otpVerifiedAt: reqItem.otpVerifiedAt } : {},
			requestedAt: reqItem.requestedAt || nowIso,
			recoveredAt: nowIso,
			processedBy: adminEmail,
			updatedAt: nowIso
		}));
		return;
	}
	await setDoc(doc(db, "users", uid), stripUndefinedFields({
		accountStatus: "permanently_deleted",
		updatedAt: nowIso
	}), { merge: true });
	await setDoc(doc(db, "accountDeletionRequests", uid), stripUndefinedFields({
		uid,
		uniqueId: reqItem.uniqueId || uid,
		username: reqItem.username || "user",
		displayName: String(reqItem.displayName || "Alpha Mate User").slice(0, 128),
		email: String(reqItem.email || "").toLowerCase().slice(0, 128),
		avatar: sanitizeAvatarString(reqItem.avatar || void 0),
		type: "permanent_delete",
		status: "permanently_deleted",
		otpVerified: Boolean(reqItem.otpVerified),
		...reqItem.otpVerifiedAt ? { otpVerifiedAt: reqItem.otpVerifiedAt } : {},
		requestedAt: reqItem.requestedAt || nowIso,
		...reqItem.scheduledPermanentDeletionAt ? { scheduledPermanentDeletionAt: reqItem.scheduledPermanentDeletionAt } : {},
		permanentlyDeletedAt: nowIso,
		processedBy: adminEmail,
		updatedAt: nowIso
	}));
}
var FIRESTORE_VALID_ID_RE = /^[a-zA-Z0-9_-]{1,128}$/;
async function updateUserNotificationPreferencesFirestore(userId, preferences) {
	if (!userId || !FIRESTORE_VALID_ID_RE.test(userId)) return;
	const path = `users/${userId}`;
	try {
		await setDoc(doc(db, "users", userId), {
			notificationPreferences: {
				enabled: Boolean(preferences.enabled),
				categories: { ...preferences.categories },
				updatedAt: preferences.updatedAt || (/* @__PURE__ */ new Date()).toISOString()
			},
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		}, { merge: true });
	} catch (error) {
		handleFirestoreError(error, "write", path);
	}
}
var VALID_NOTIFICATION_TYPES = /* @__PURE__ */ new Set([
	"live_on",
	"live_invite",
	"party_invite",
	"friend_request",
	"follow",
	"gift",
	"comment",
	"message",
	"like",
	"pk_invite",
	"wallet",
	"agency",
	"system",
	"admin_action",
	"admin_warning",
	"moderation",
	"verification",
	"account_blocked",
	"account_suspended",
	"live_restricted",
	"party_restricted",
	"access_restored"
]);
async function sendFirestoreNotification(params) {
	if (isFirestoreQuotaExceeded()) return null;
	const senderUid = String(auth.currentUser?.uid || "").trim();
	const recipientId = String(params.recipientId || "").trim();
	if (!senderUid || !recipientId || !FIRESTORE_VALID_ID_RE.test(senderUid) || !FIRESTORE_VALID_ID_RE.test(recipientId)) return null;
	const nowMs = Date.now();
	const nowIso = new Date(nowMs).toISOString();
	const notifId = `n_${nowMs}_${Math.random().toString(36).slice(2, 8)}`;
	const path = `users/${recipientId}/notifications/${notifId}`;
	const safeType = VALID_NOTIFICATION_TYPES.has(params.type) ? params.type : "system";
	const safeSenderName = String(params.senderName || auth.currentUser?.displayName || "Alpha Mate User").trim().slice(0, 128) || "Alpha Mate User";
	const rawAvatar = sanitizeAvatarString(params.senderAvatar || auth.currentUser?.photoURL || void 0);
	const safeAvatar = rawAvatar.length <= 65e3 ? rawAvatar : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80";
	const safeTitle = String(params.title || "").trim().slice(0, 160) || "Alpha Mate";
	const safeMessage = String(params.message || "").trim().slice(0, 600) || "New activity on Alpha Mate.";
	const trimOpt = (val, maxLen) => {
		const trimmed = typeof val === "string" ? val.trim() : "";
		return trimmed ? trimmed.slice(0, maxLen) : void 0;
	};
	const payload = stripUndefinedFields({
		recipientId,
		senderId: senderUid,
		senderName: safeSenderName,
		senderAvatar: safeAvatar,
		type: safeType,
		category: trimOpt(params.category, 64),
		title: safeTitle,
		message: safeMessage,
		screen: trimOpt(params.screen, 64),
		tab: trimOpt(params.tab, 64),
		roomId: trimOpt(params.roomId, 128),
		streamId: trimOpt(params.streamId, 128),
		reelId: trimOpt(params.reelId, 128),
		chatId: trimOpt(params.chatId, 128),
		isRead: false,
		createdAt: nowIso,
		createdAtMs: nowMs
	});
	try {
		await setDoc(doc(db, "users", recipientId, "notifications", notifId), payload);
		return notifId;
	} catch (error) {
		handleBackgroundWriteError(error, "create", path);
		return null;
	}
}
function subscribeToUserNotifications(userId, onUpdate) {
	const activeUser = auth.currentUser;
	const isOfficialAdminUser = Boolean(activeUser?.emailVerified) && String(activeUser?.email || "").trim().toLowerCase() === "alphamateapp@gmail.com";
	if (!userId || !activeUser?.uid || activeUser.uid !== userId && !isOfficialAdminUser) {
		onUpdate([]);
		return () => {};
	}
	const path = `users/${userId}/notifications`;
	const q = query(collection(db, "users", userId, "notifications"), limit(150));
	let disposed = false;
	let retriedAfterTokenRefresh = false;
	let activeUnsub = null;
	const attach = () => {
		if (disposed) return;
		activeUnsub = onSnapshot(q, (snapshot) => {
			onUpdate(snapshot.docs.map((docSnap) => normalizeNotificationDocument(docSnap.id, docSnap.data(), "notifications")).sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0)));
		}, (error) => {
			if (disposed) return;
			const currentAuthUser = auth.currentUser;
			if (isPermissionDeniedError(error) && currentAuthUser && !retriedAfterTokenRefresh) {
				retriedAfterTokenRefresh = true;
				currentAuthUser.getIdToken(true).then(() => {
					if (!disposed && auth.currentUser?.uid === currentAuthUser.uid) attach();
				}).catch(() => {
					if (!disposed) handleSnapshotListenerError(error, "list", path);
				});
				return;
			}
			handleSnapshotListenerError(error, "list", path);
		});
	};
	attach();
	return () => {
		disposed = true;
		try {
			activeUnsub?.();
		} catch {}
		activeUnsub = null;
	};
}
async function markFirestoreNotificationRead(userId, notificationId) {
	if (!userId || !notificationId || isFirestoreQuotaExceeded()) return;
	const path = `users/${userId}/notifications/${notificationId}`;
	try {
		await updateDoc(doc(db, "users", userId, "notifications", notificationId), {
			isRead: true,
			readAt: (/* @__PURE__ */ new Date()).toISOString()
		});
	} catch (error) {
		if (error?.code === "not-found") return;
		handleBackgroundWriteError(error, "update", path);
	}
}
async function markAllFirestoreNotificationsRead(userId, notificationIds) {
	if (!userId || notificationIds.length === 0 || isFirestoreQuotaExceeded()) return;
	const readAt = (/* @__PURE__ */ new Date()).toISOString();
	const batch = writeBatch(db);
	notificationIds.slice(0, 100).forEach((id) => {
		if (FIRESTORE_VALID_ID_RE.test(id)) batch.update(doc(db, "users", userId, "notifications", id), {
			isRead: true,
			readAt
		});
	});
	try {
		await batch.commit();
	} catch (error) {
		handleBackgroundWriteError(error, "write", `users/${userId}/notifications`);
	}
}
async function fetchBroadcastRecipientIds(excludeUid, maxUsers = 30) {
	if (!auth.currentUser?.uid) return [];
	try {
		return (await getDocs(query(collection(db, "users"), limit(maxUsers + 5)))).docs.map((d) => d.id).filter((id) => id !== excludeUid && FIRESTORE_VALID_ID_RE.test(id)).slice(0, maxUsers);
	} catch (err) {
		console.warn("Could not query broadcast notification recipients:", err);
		return [];
	}
}
async function executeSixtyFortyGiftTransaction(input) {
	const { unitCoins, quantity: qty, totalCoins, recipientEarnings: hostDiamonds, platformShare: appShareCoins } = calculateSixtyFortyGiftSplit(input.unitCoins, input.quantity);
	const nowMs = Date.now();
	const nowIso = new Date(nowMs).toISOString();
	const txId = input.txId ? buildIdempotentTxId("gift", input.txId) : buildIdempotentTxId("gift", input.idempotencyKey);
	const authUid = auth.currentUser?.uid;
	if (!authUid) throw new Error("You must be signed in to send gifts.");
	if (isFirestoreQuotaExceeded()) throw new Error("Service temporarily busy (database quota). Please try again shortly.");
	let recipientId = String(input.recipientId || "").trim();
	if (recipientId && recipientId !== authUid && /^AM_/i.test(recipientId)) try {
		const q = query(collection(db, "users"), where("uniqueId", "==", recipientId), limit(1));
		const snap = await getDocs(q);
		if (!snap.empty) recipientId = snap.docs[0].id;
	} catch {}
	const hasValidRecipientDocId = Boolean(recipientId) && FIRESTORE_VALID_ID_RE.test(recipientId);
	const isSelfRecipient = hasValidRecipientDocId && recipientId === authUid;
	let creditedHostFirestore = false;
	let idempotentReplay = false;
	let senderNextCoins;
	let senderNextDiamonds;
	let recipientNextDiamonds;
	let senderNextXp;
	let senderNextTotalCoinsSpent;
	let senderNextLevel;
	let senderNextVipTier;
	let senderNextNextLevelXp;
	let leveledUp = false;
	let vipUnlocked = false;
	const senderRef = doc(db, "users", authUid);
	const recipientRef = hasValidRecipientDocId ? doc(db, "users", recipientId) : null;
	const giftTxRef = doc(db, "giftTransactions", txId);
	const recipientWalletTxRef = hasValidRecipientDocId ? doc(db, "users", recipientId, "walletTransactions", txId) : null;
	const senderWalletTxId = `${txId}_sent`.slice(0, 128);
	const senderWalletTxRef = doc(db, "users", authUid, "walletTransactions", senderWalletTxId);
	try {
		await runTransaction(db, async (transaction) => {
			if ((await transaction.get(senderWalletTxRef)).exists()) {
				idempotentReplay = true;
				return;
			}
			if (hasValidRecipientDocId) {
				if ((await transaction.get(giftTxRef)).exists()) {
					idempotentReplay = true;
					creditedHostFirestore = true;
					return;
				}
			}
			const senderSnap = await transaction.get(senderRef);
			if (!senderSnap.exists()) throw new Error("Sender wallet account was not found in Firestore.");
			const recipientSnap = isSelfRecipient ? senderSnap : recipientRef ? await transaction.get(recipientRef) : null;
			const senderData = senderSnap.data();
			const currentSenderCoins = Math.max(0, Math.floor(Number(senderData.coins ?? 0) || 0));
			const rawSenderDiamonds = typeof senderData.diamonds === "number" && Number.isFinite(senderData.diamonds) ? senderData.diamonds : 0;
			if (currentSenderCoins < totalCoins) throw new Error(`Insufficient Gifting Wallet coins. Required: ${totalCoins.toLocaleString()}, Available: ${currentSenderCoins.toLocaleString()}.`);
			senderNextCoins = currentSenderCoins - totalCoins;
			const progression = calculateGiftProgression({
				currentTotalCoinsSpent: senderData.totalCoinsSpent,
				currentXp: senderData.xp,
				currentLevel: senderData.level,
				currentVipTier: senderData.vipTier,
				coinsAdded: totalCoins
			});
			senderNextXp = progression.nextXp;
			senderNextTotalCoinsSpent = progression.nextTotalCoinsSpent;
			senderNextLevel = progression.nextLevel;
			senderNextVipTier = progression.nextVipTier;
			senderNextNextLevelXp = progression.nextLevelXp;
			leveledUp = progression.leveledUp;
			vipUnlocked = progression.vipUnlocked;
			const cleanGiftIcon = String(input.giftIcon || "🎁").slice(0, 512);
			const cleanGiftName = String(input.giftName || "Gift").slice(0, 128);
			const cleanGiftId = String(input.giftId || "gift").slice(0, 128);
			const cleanSenderName = String(input.senderName || senderData.displayName || "Alpha Mate User").slice(0, 128);
			const recipientExists = Boolean(recipientSnap && recipientSnap.exists());
			const recipientData = recipientExists ? recipientSnap.data() : null;
			const cleanRecipientName = String(input.recipientName || recipientData?.displayName || "Creator").slice(0, 128);
			const safeRecipientIdForLog = (recipientId || "host").slice(0, 128);
			const senderProgressionUpdate = {
				coins: senderNextCoins,
				xp: progression.nextXp,
				totalCoinsSpent: progression.nextTotalCoinsSpent,
				level: progression.nextLevel,
				vipTier: progression.nextVipTier,
				nextLevelXp: progression.nextLevelXp,
				updatedAt: nowIso
			};
			if (recipientExists && recipientData && recipientRef && recipientWalletTxRef) {
				const rawRecipientDiamonds = typeof recipientData.diamonds === "number" && Number.isFinite(recipientData.diamonds) ? recipientData.diamonds : 0;
				recipientNextDiamonds = rawRecipientDiamonds + hostDiamonds;
				const ledgerPayload = stripUndefinedFields({
					id: txId,
					senderId: authUid,
					senderName: cleanSenderName,
					recipientId,
					recipientName: cleanRecipientName,
					giftId: cleanGiftId,
					giftName: cleanGiftName,
					giftIcon: cleanGiftIcon,
					unitCoins,
					quantity: qty,
					totalCoins,
					hostDiamonds,
					appShareCoins,
					context: input.context,
					roomId: input.roomId ? String(input.roomId).slice(0, 128) : void 0,
					streamId: input.streamId ? String(input.streamId).slice(0, 128) : void 0,
					reelId: input.reelId ? String(input.reelId).slice(0, 128) : void 0,
					status: "completed",
					createdAt: nowIso,
					createdAtMs: nowMs
				});
				transaction.set(giftTxRef, ledgerPayload);
				if (isSelfRecipient) {
					senderNextDiamonds = recipientNextDiamonds;
					transaction.update(senderRef, {
						...senderProgressionUpdate,
						diamonds: recipientNextDiamonds,
						lastGiftCreditTxId: txId
					});
				} else {
					senderNextDiamonds = rawSenderDiamonds;
					transaction.update(senderRef, senderProgressionUpdate);
					transaction.update(recipientRef, {
						diamonds: recipientNextDiamonds,
						lastGiftCreditTxId: txId,
						updatedAt: nowIso
					});
				}
				const recipientTxTitle = `60% Gift Earnings: ${qty > 1 ? `${qty}x ` : ""}${cleanGiftName} from ${cleanSenderName}`.slice(0, 240);
				transaction.set(recipientWalletTxRef, stripUndefinedFields({
					id: txId,
					userId: recipientId,
					type: "gift_received",
					direction: "credit",
					currency: "diamonds",
					walletType: "earnings",
					amount: hostDiamonds,
					balanceBefore: Math.max(0, rawRecipientDiamonds),
					balanceAfter: Math.max(0, recipientNextDiamonds),
					grossGiftCoins: totalCoins,
					platformShareCoins: appShareCoins,
					source: `gift_${input.context}`.slice(0, 64),
					senderId: authUid,
					senderUid: authUid,
					senderName: cleanSenderName,
					recipientId,
					recipientName: cleanRecipientName,
					giftId: cleanGiftId,
					giftName: cleanGiftName,
					giftIcon: cleanGiftIcon,
					quantity: qty,
					referenceId: txId,
					title: recipientTxTitle,
					status: "completed",
					createdAt: nowIso,
					createdAtMs: nowMs
				}));
				creditedHostFirestore = true;
			} else {
				senderNextDiamonds = rawSenderDiamonds;
				transaction.update(senderRef, senderProgressionUpdate);
				creditedHostFirestore = false;
			}
			const senderTxTitle = `Sent ${qty > 1 ? `${qty}x ` : ""}${cleanGiftName} to ${cleanRecipientName}`.slice(0, 240);
			transaction.set(senderWalletTxRef, stripUndefinedFields({
				id: senderWalletTxId,
				userId: authUid,
				type: "gift_sent",
				direction: "debit",
				currency: "coins",
				walletType: "gifting",
				amount: totalCoins,
				balanceBefore: currentSenderCoins,
				balanceAfter: senderNextCoins,
				grossGiftCoins: totalCoins,
				platformShareCoins: appShareCoins,
				source: `gift_${input.context}`.slice(0, 64),
				senderId: authUid,
				senderUid: authUid,
				senderName: cleanSenderName,
				recipientId: safeRecipientIdForLog,
				recipientName: cleanRecipientName,
				giftId: cleanGiftId,
				giftName: cleanGiftName,
				giftIcon: cleanGiftIcon,
				quantity: qty,
				referenceId: txId,
				title: senderTxTitle,
				status: "completed",
				createdAt: nowIso,
				createdAtMs: nowMs
			}));
		});
	} catch (error) {
		if (isFirestoreQuotaExceededError(error)) {
			notifyFirestoreQuotaExceeded();
			throw new Error("Database quota reached while processing gift. Please try again shortly.");
		}
		if (error instanceof Error && (error.message.includes("Insufficient Gifting Wallet") || error.message.includes("was not found in Firestore"))) throw error;
		handleFirestoreError(error, "write", `giftTransactions/${txId}`);
	}
	invalidateUserProfileCache(authUid);
	if (creditedHostFirestore && hasValidRecipientDocId && !isSelfRecipient) invalidateUserProfileCache(recipientId);
	if (!idempotentReplay && !isFirestoreQuotaExceeded()) {
		if (input.context === "live" && input.streamId) updateDoc(doc(db, "liveStreams", input.streamId), {
			totalGiftCoins: increment(totalCoins),
			updatedAt: nowIso
		}).catch((err) => {
			if (isFirestoreQuotaExceededError(err)) notifyFirestoreQuotaExceeded();
		});
		else if (input.context === "party" && input.roomId) updateDoc(doc(db, "partyRooms", input.roomId), {
			totalGiftCoins: increment(totalCoins),
			updatedAt: nowIso
		}).catch((err) => {
			if (isFirestoreQuotaExceededError(err)) notifyFirestoreQuotaExceeded();
		});
		if (creditedHostFirestore && hasValidRecipientDocId) {
			sendFirestoreNotification({
				recipientId,
				type: "gift",
				category: "gifts",
				title: `${String(input.giftIcon || "🎁").slice(0, 8)} Gift Received (+${hostDiamonds.toLocaleString()} 💎)`,
				message: `${input.senderName} sent ${qty > 1 ? `${qty}x ` : ""}${input.giftName} (${totalCoins.toLocaleString()} Coins). Your 60% earnings share (+${hostDiamonds.toLocaleString()} Diamonds) has been credited to your Earnings Wallet!`,
				senderName: input.senderName,
				senderAvatar: input.senderAvatar,
				screen: "wallet",
				roomId: input.roomId,
				streamId: input.streamId,
				reelId: input.reelId
			}).catch((err) => console.warn("Gift notification dispatch warning:", err));
			__vitePreload(() => Promise.resolve().then(() => leaderboardService_exports).then((m) => m.recordLeaderboardGiftReceived({
				recipientId,
				recipientName: input.recipientName,
				giftCoins: totalCoins,
				hostDiamonds
			})), void 0).catch((err) => console.warn("Leaderboard gift update warning:", err));
		}
		__vitePreload(() => Promise.resolve().then(() => leaderboardService_exports).then((m) => m.recordLeaderboardGiftSent({
			senderId: authUid,
			senderName: input.senderName,
			senderAvatar: input.senderAvatar,
			giftCoins: totalCoins
		})), void 0).catch((err) => console.warn("Leaderboard gifter update warning:", err));
	}
	return {
		txId,
		totalCoins,
		hostDiamonds,
		appShareCoins,
		creditedHostFirestore,
		idempotentReplay,
		senderNextCoins,
		senderNextDiamonds,
		recipientNextDiamonds,
		senderNextXp,
		senderNextTotalCoinsSpent,
		senderNextLevel,
		senderNextVipTier,
		senderNextNextLevelXp,
		leveledUp,
		vipUnlocked
	};
}
function subscribeToGiftTransactions(options, onUpdate) {
	const path = "giftTransactions";
	if (options.isAdmin) {
		const q = query(collection(db, "giftTransactions"), orderBy("createdAtMs", "desc"), limit(200));
		return onSnapshot(q, (snap) => onUpdate(snap.docs.map((d) => ({
			id: d.id,
			...d.data()
		}))), (err) => handleSnapshotListenerError(err, "list", path));
	}
	const uid = options.userId;
	if (!uid) return () => {};
	let sentDocs = [];
	let receivedDocs = [];
	const mergeAndEmit = () => {
		const byId = /* @__PURE__ */ new Map();
		[...sentDocs, ...receivedDocs].forEach((item) => byId.set(item.id, item));
		onUpdate(Array.from(byId.values()).sort((a, b) => (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0)));
	};
	const qSent = query(collection(db, "giftTransactions"), where("senderId", "==", uid), limit(100));
	const qReceived = query(collection(db, "giftTransactions"), where("recipientId", "==", uid), limit(100));
	const unsubSent = onSnapshot(qSent, (snap) => {
		sentDocs = snap.docs.map((d) => ({
			id: d.id,
			...d.data()
		}));
		mergeAndEmit();
	}, (err) => handleSnapshotListenerError(err, "list", path));
	const unsubReceived = onSnapshot(qReceived, (snap) => {
		receivedDocs = snap.docs.map((d) => ({
			id: d.id,
			...d.data()
		}));
		mergeAndEmit();
	}, (err) => handleSnapshotListenerError(err, "list", path));
	return () => {
		unsubSent();
		unsubReceived();
	};
}
async function recoverFirestoreNetwork() {
	if (typeof navigator !== "undefined" && navigator.onLine === false) return {
		online: false,
		error: "You appear to be offline. Please check your internet connection."
	};
	try {
		await withFirestoreTimeout(getDocFromServer(doc(db, "test", "connection")), 5500, "Network connection check");
		clearFirestoreQuotaExceeded();
		return { online: true };
	} catch (err) {
		if (isFirestoreQuotaExceededError(err)) {
			notifyFirestoreQuotaExceeded();
			return {
				online: true,
				error: "Firestore daily Spark quota has been reached. Cached data remains active until daily reset or plan upgrade."
			};
		}
		const msg = String(err?.message || err || "").toLowerCase();
		if (msg.includes("permission") || msg.includes("missing or insufficient")) return { online: true };
		if (msg.includes("offline") || msg.includes("timed out") || msg.includes("network") || msg.includes("unavailable")) return {
			online: false,
			error: "Network unavailable. Please check your connection and pull again."
		};
		return { online: true };
	}
}
async function fetchLiveStreamFromServer(streamId) {
	if (!streamId) return null;
	try {
		const snap = await withFirestoreTimeout(getDocFromServer(doc(db, "liveStreams", streamId)), 6e3, "Refresh live broadcast");
		if (!snap.exists()) return null;
		return {
			id: snap.id,
			...snap.data()
		};
	} catch {
		return null;
	}
}
async function fetchPartyRoomFromServer(roomId) {
	if (!roomId) return null;
	try {
		const snap = await withFirestoreTimeout(getDocFromServer(doc(db, "partyRooms", roomId)), 6e3, "Refresh party room");
		if (!snap.exists()) return null;
		return {
			id: snap.id,
			...snap.data()
		};
	} catch {
		return null;
	}
}
async function submitAgencyApplicationToFirestore(appData) {
	const uid = auth.currentUser?.uid;
	if (!uid) throw new Error("Please sign in with a verified account to submit an agency application.");
	const path = `agencyApplications/${appData.id}`;
	const payload = stripUndefinedFields({
		id: String(appData.id).slice(0, 128),
		type: appData.type,
		applicantUserId: uid,
		applicantName: String(appData.applicantName || "Alpha Mate Creator").slice(0, 128),
		applicantUniqueId: String(appData.applicantUniqueId || uid).slice(0, 64),
		agencyName: String(appData.agencyName).trim().slice(0, 128),
		agencyTag: appData.agencyTag ? String(appData.agencyTag).trim().slice(0, 16) : void 0,
		whatsapp: String(appData.whatsapp).trim().slice(0, 64),
		phoneNumber: String(appData.phoneNumber).trim().slice(0, 64),
		idCardNumber: appData.idCardNumber ? String(appData.idCardNumber).trim().slice(0, 64) : void 0,
		experience: String(appData.experience || "Agency applicant").trim().slice(0, 1e3),
		status: "pending",
		submittedAt: String(appData.submittedAt || (/* @__PURE__ */ new Date()).toISOString()).slice(0, 64),
		createdAtMs: Number(appData.createdAtMs) || Date.now()
	});
	try {
		await setDoc(doc(db, "agencyApplications", appData.id), payload);
	} catch (error) {
		handleFirestoreError(error, "create", path);
	}
}
function subscribeToMyAgencyApplications(uid, onUpdate) {
	if (!uid) return () => {};
	const path = "agencyApplications";
	const q = query(collection(db, "agencyApplications"), where("applicantUserId", "==", uid), limit(50));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => ({
			id: d.id,
			...d.data()
		})).sort((a, b) => (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0)));
	}, (err) => handleSnapshotListenerError(err, "list", path));
}
function subscribeToAllAgencyApplications(onUpdate) {
	const path = "agencyApplications";
	const q = query(collection(db, "agencyApplications"), orderBy("createdAtMs", "desc"), limit(150));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => ({
			id: d.id,
			...d.data()
		})));
	}, (err) => handleSnapshotListenerError(err, "list", path));
}
function subscribeToApprovedAgencies(onUpdate) {
	if (!auth.currentUser) return () => {};
	const path = "agencies";
	const q = query(collection(db, "agencies"), where("status", "in", [
		"active",
		"Active",
		"ACTIVE"
	]), limit(150));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => {
			const data = d.data() || {};
			return {
				...data,
				id: d.id,
				agencyId: String(data.agencyId || d.id)
			};
		}).sort((a, b) => (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0)));
	}, (err) => handleSnapshotListenerError(err, "list", path));
}
async function adminReviewAgencyApplicationInFirestore(app, action) {
	const adminEmail = auth.currentUser?.email || "alphamateapp@gmail.com";
	const nowMs = Date.now();
	const nowIso = new Date(nowMs).toISOString();
	const appId = String(app.id);
	const nextStatus = action === "approve" ? "approved" : "rejected";
	try {
		await updateDoc(doc(db, "agencyApplications", appId), {
			status: nextStatus,
			reviewedAt: nowIso,
			reviewedBy: adminEmail
		});
	} catch (error) {
		handleFirestoreError(error, "update", `agencyApplications/${appId}`);
	}
	if (action !== "approve") return {};
	const agencyId = `agency_${app.type}_${nowMs}_${Math.random().toString(36).slice(2, 6)}`;
	const codeSuffix = String(Math.floor(100 + Math.random() * 900));
	const agencyCode = app.type === "coin_seller" ? `AM-EX-${codeSuffix}` : `AM-HT-${codeSuffix}`;
	const cleanTag = app.type === "host_agency" ? String(app.agencyTag || "VIP").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6) || "VIP" : void 0;
	const agencyPayload = stripUndefinedFields({
		agencyId,
		type: app.type,
		agencyName: String(app.agencyName || "Official Agency").slice(0, 128),
		agencyCode,
		agencyTag: cleanTag,
		tagColor: app.type === "host_agency" ? "#F59E0B" : void 0,
		badge: app.type === "coin_seller" ? "Diamond Certified Official" : "Diamond Certified Host Agency",
		ownerUserId: String(app.applicantUserId).slice(0, 128),
		ownerName: String(app.applicantName || "Agency Owner").slice(0, 128),
		agencyBalance: 0,
		coinBalance: 0,
		isPinSet: false,
		whatsappNumber: String(app.whatsapp || "").replace(/[^0-9+]/g, "").slice(0, 64) || String(app.whatsapp || "").slice(0, 64),
		whatsappDisplay: String(app.whatsapp || "").slice(0, 64),
		defaultCommissionRate: app.type === "host_agency" ? 15 : void 0,
		minWeeklyHours: app.type === "host_agency" ? 15 : void 0,
		slogan: app.type === "coin_seller" ? "Verified official coin seller agency." : "Official live talent and party host agency.",
		isOfficial: true,
		activeHostsCount: app.type === "host_agency" ? 0 : void 0,
		status: "active",
		createdAt: nowIso,
		createdAtMs: nowMs,
		updatedAt: nowIso
	});
	try {
		await setDoc(doc(db, "agencies", agencyId), agencyPayload);
	} catch (error) {
		handleFirestoreError(error, "create", `agencies/${agencyId}`);
	}
	return { agencyId };
}
async function adminAllocateAgencyCoinsInFirestore(agencyId, coinsToAdd) {
	const safeAdd = Math.floor(Number(coinsToAdd) || 0);
	if (safeAdd <= 0) throw new Error("Coin allocation amount must be greater than zero.");
	const agencyRef = doc(db, "agencies", agencyId);
	let nextBalance = 0;
	try {
		await runTransaction(db, async (tx) => {
			const snap = await tx.get(agencyRef);
			if (!snap.exists()) throw new Error("Agency record not found.");
			const data = snap.data();
			const normalizedType = String(data.type ?? data.agencyType ?? "").trim().toLowerCase();
			if (![
				"coin_seller",
				"coin seller agency",
				"coin seller",
				"coin-seller",
				"coin_agency"
			].includes(normalizedType)) throw new Error("Only Coin Seller agencies can hold coin stock.");
			nextBalance = resolveCanonicalAgencyBalance(data) + safeAdd;
			tx.update(agencyRef, buildSynchronizedAgencyBalanceUpdate(data, nextBalance, { updatedAt: (/* @__PURE__ */ new Date()).toISOString() }));
		});
	} catch (error) {
		handleFirestoreError(error, "update", `agencies/${agencyId}`);
	}
	return nextBalance;
}
async function updateApprovedAgencySettingsInFirestore(agencyId, updates) {
	if (!agencyId || !auth.currentUser) return;
	const allowed = stripUndefinedFields({
		whatsappNumber: updates.whatsappNumber,
		whatsappDisplay: updates.whatsappDisplay,
		slogan: updates.slogan,
		defaultCommissionRate: updates.defaultCommissionRate,
		minWeeklyHours: updates.minWeeklyHours,
		isPinSet: updates.isPinSet,
		updatedAt: (/* @__PURE__ */ new Date()).toISOString()
	});
	try {
		await updateDoc(doc(db, "agencies", agencyId), allowed);
	} catch (error) {
		handleFirestoreError(error, "update", `agencies/${agencyId}`);
	}
}
/**
* Looks up any real user document in Firestore by UID, uniqueId, uniqueIdLower,
* username, usernameLower, or email — never limited to the in-memory user slice.
*/
async function findRealUserInFirestore(rawQuery) {
	const trimmed = String(rawQuery || "").trim();
	if (!trimmed || !auth.currentUser) return null;
	const clean = trimmed.replace(/^@/, "").trim();
	const lower = clean.toLowerCase();
	const numericOnly = clean.replace(/^AM[-_]?/i, "").trim();
	if (FIRESTORE_VALID_ID_RE.test(clean)) try {
		const directSnap = await getDoc(doc(db, "users", clean));
		if (directSnap.exists()) return {
			id: directSnap.id,
			...directSnap.data()
		};
	} catch {}
	const queriesToTry = [
		["uniqueIdLower", lower],
		["uniqueId", clean],
		["uniqueId", clean.toUpperCase()],
		["usernameLower", lower],
		["username", clean],
		["email", lower]
	];
	if (numericOnly && numericOnly !== clean) {
		queriesToTry.push(["uniqueIdLower", numericOnly.toLowerCase()]);
		queriesToTry.push(["uniqueId", numericOnly]);
	}
	for (const [field, value] of queriesToTry) {
		if (!value) continue;
		try {
			const snap = await getDocs(query(collection(db, "users"), where(field, "==", value), limit(1)));
			if (!snap.empty) {
				const d = snap.docs[0];
				return {
					id: d.id,
					...d.data()
				};
			}
		} catch {}
	}
	return null;
}
/**
* Atomically transfers coins from an Official Coin Seller Agency to a recipient's
* Gifting Wallet (`users/{recipientId}.coins`) in a single ACID Firestore transaction:
*   1. Verifies idempotency (`agencyTransactions/{txId}` not already processed)
*   2. Validates agency ownership, Coin Seller type, active status, recipient existence & stock
*   3. Deducts exact `amount` from `agencies/{agencyId}` (syncing canonical `agencyBalance` + legacy aliases)
*   4. Credits exact `amount` to `users/{recipientId}.coins` + `lastAgencyCreditTxId`
*   5. Creates immutable `agencyTransactions/{txId}` ledger record
*   6. Creates immutable `users/{recipientId}/walletTransactions/{txId}` Gifting Wallet ledger record
*/
async function transferAgencyCoinsAtomicInFirestore(input) {
	const callerUid = auth.currentUser?.uid;
	if (!callerUid) throw new Error("Please sign in with your Agency Owner account to transfer coins.");
	if (isFirestoreQuotaExceeded()) throw new Error("Database quota temporarily reached. Please try again in a moment.");
	const agencyId = String(input.agencyId || "").trim();
	const recipientId = String(input.recipientId || "").trim();
	if (!agencyId || !FIRESTORE_VALID_ID_RE.test(agencyId)) throw new Error("Invalid official agency ID.");
	if (!recipientId || !FIRESTORE_VALID_ID_RE.test(recipientId)) throw new Error("Invalid recipient user ID.");
	const txId = buildIdempotentTxId("agtx", input.idempotencyKey);
	const nowMs = Date.now();
	const nowIso = new Date(nowMs).toISOString();
	const referenceId = `AM-AG-${txId.slice(-8).toUpperCase()}`;
	const agencyRef = doc(db, "agencies", agencyId);
	const recipientRef = doc(db, "users", recipientId);
	const agencyTxRef = doc(db, "agencyTransactions", txId);
	const recipientWalletTxRef = doc(db, "users", recipientId, "walletTransactions", txId);
	let committedResult = null;
	try {
		await runTransaction(db, async (tx) => {
			const existingTxSnap = await tx.get(agencyTxRef);
			if (existingTxSnap.exists()) {
				const existing = existingTxSnap.data();
				committedResult = {
					txId: existing.id || txId,
					referenceId: existing.referenceId || referenceId,
					agencyId: existing.agencyId || agencyId,
					agencyName: existing.agencyName || "Official Coin Seller Agency",
					agencyCode: existing.agencyCode,
					senderUid: existing.senderUid || callerUid,
					recipientId: existing.recipientId || recipientId,
					recipientUniqueId: existing.recipientUniqueId || "",
					recipientName: existing.recipientName || "Alpha Mate User",
					recipientAvatar: existing.recipientAvatar || "",
					coins: Number(existing.coins) || 0,
					previousAgencyBalance: Number(existing.previousAgencyBalance) || 0,
					remainingBalance: Number(existing.remainingBalance) || 0,
					previousRecipientCoins: Number(existing.previousRecipientCoins) || 0,
					nextRecipientCoins: Number(existing.nextRecipientCoins) || 0,
					type: existing.type === "order_delivery" ? "order_delivery" : "direct_send",
					orderId: existing.orderId,
					status: "completed",
					createdAt: existing.createdAt || nowIso,
					createdAtMs: Number(existing.createdAtMs) || nowMs,
					idempotentReplay: true
				};
				return;
			}
			const [agencySnap, recipientSnap] = await Promise.all([tx.get(agencyRef), tx.get(recipientRef)]);
			const agencyData = agencySnap.exists() ? agencySnap.data() : null;
			const recipientData = recipientSnap.exists() ? recipientSnap.data() : null;
			const validation = validateAgencyTransfer({
				agencyId,
				agencyDoc: agencyData,
				callerUid,
				recipientUid: recipientId,
				recipientExists: Boolean(recipientData),
				amount: input.amount
			});
			if (!validation.valid) throw new Error(validation.error || "Agency coin transfer validation failed.");
			const safeAmount = validation.safeAmount;
			const previousAgencyBalance = validation.currentAgencyBalance;
			const remainingBalance = validation.nextAgencyBalance;
			const previousRecipientCoins = Math.max(0, Math.floor(Number(recipientData.coins ?? 0) || 0));
			const nextRecipientCoins = previousRecipientCoins + safeAmount;
			const agencyName = String(agencyData.agencyName || agencyData.name || "Official Coin Seller Agency").slice(0, 128);
			const agencyCode = String(agencyData.agencyCode || agencyData.code || "").slice(0, 64) || void 0;
			const recipientName = String(recipientData.displayName || recipientData.username || "Alpha Mate User").slice(0, 128);
			const recipientUniqueId = String(recipientData.uniqueId || recipientId).slice(0, 64);
			const recipientAvatar = String(recipientData.avatar || "").slice(0, 2048);
			tx.update(agencyRef, buildSynchronizedAgencyBalanceUpdate(agencyData, remainingBalance, {
				lastTransferTxId: txId,
				updatedAt: nowIso
			}));
			tx.update(recipientRef, {
				coins: nextRecipientCoins,
				lastAgencyCreditTxId: txId,
				updatedAt: nowIso
			});
			const agencyTxPayload = stripUndefinedFields({
				id: txId,
				type: input.type,
				agencyId,
				agencyName,
				agencyCode,
				senderUid: callerUid,
				recipientId,
				recipientUniqueId,
				recipientName,
				recipientAvatar,
				coins: safeAmount,
				previousAgencyBalance,
				remainingBalance,
				previousRecipientCoins,
				nextRecipientCoins,
				referenceId,
				orderId: input.orderId ? String(input.orderId).slice(0, 128) : void 0,
				status: "completed",
				createdAt: nowIso,
				createdAtMs: nowMs
			});
			tx.set(agencyTxRef, agencyTxPayload);
			const walletTxPayload = stripUndefinedFields({
				id: txId,
				userId: recipientId,
				type: "agency_transfer",
				direction: "credit",
				currency: "coins",
				walletType: "gifting",
				amount: safeAmount,
				balanceBefore: previousRecipientCoins,
				balanceAfter: nextRecipientCoins,
				source: input.type === "order_delivery" ? "agency_order_delivery" : "agency_direct_transfer",
				agencyId,
				agencyName,
				senderUid: callerUid,
				senderName: String(input.senderName || agencyName).slice(0, 128),
				recipientId,
				recipientName,
				referenceId,
				title: `Received ${safeAmount.toLocaleString()} Coins from ${agencyName}`,
				status: "completed",
				createdAt: nowIso,
				createdAtMs: nowMs
			});
			tx.set(recipientWalletTxRef, walletTxPayload);
			committedResult = {
				txId,
				referenceId,
				agencyId,
				agencyName,
				agencyCode,
				senderUid: callerUid,
				recipientId,
				recipientUniqueId,
				recipientName,
				recipientAvatar,
				coins: safeAmount,
				previousAgencyBalance,
				remainingBalance,
				previousRecipientCoins,
				nextRecipientCoins,
				type: input.type,
				orderId: input.orderId,
				status: "completed",
				createdAt: nowIso,
				createdAtMs: nowMs,
				idempotentReplay: false
			};
		});
	} catch (error) {
		if (isFirestoreQuotaExceededError(error)) {
			notifyFirestoreQuotaExceeded();
			throw new Error("Database quota reached while transferring coins. Please retry shortly.");
		}
		const msg = error instanceof Error ? error.message : String(error || "");
		if (msg.includes("Insufficient agency stock") || msg.includes("not found in Firestore") || msg.includes("Unauthorized") || msg.includes("Transfer amount") || msg.includes("currently inactive") || msg.includes("Only Coin Seller Agencies") || msg.includes("cannot become negative")) throw error;
		handleFirestoreError(error, "write", `agencyTransactions/${txId}`);
	}
	if (!committedResult) throw new Error("Agency coin transfer did not complete. Please verify balances and try again.");
	const finalResult = committedResult;
	if (!finalResult.idempotentReplay && !isFirestoreQuotaExceeded()) sendFirestoreNotification({
		recipientId: finalResult.recipientId,
		type: "wallet",
		category: "wallet",
		title: `+${finalResult.coins.toLocaleString()} Coins Credited 🪙`,
		message: `${finalResult.agencyName} transferred ${finalResult.coins.toLocaleString()} Coins to your Gifting Wallet (Ref: ${finalResult.referenceId}).`,
		senderName: finalResult.agencyName,
		screen: "wallet"
	}).catch((err) => console.warn("Agency transfer notification warning:", err));
	return finalResult;
}
/**
* Real-time listener for Official Agency Coin Transfers (`agencyTransactions`).
* - Official Admin sees all recent transfers across agencies.
* - Agency Owners see transfers sent by their UID.
*/
function subscribeToAgencyTransactions(options, onUpdate) {
	const path = "agencyTransactions";
	if (!auth.currentUser) return () => {};
	if (options.isAdmin) {
		const q = query(collection(db, "agencyTransactions"), orderBy("createdAtMs", "desc"), limit(200));
		return onSnapshot(q, (snap) => onUpdate(snap.docs.map((d) => ({
			id: d.id,
			...d.data()
		}))), (err) => handleSnapshotListenerError(err, "list", path));
	}
	const uid = options.senderUid;
	if (!uid) return () => {};
	const q = query(collection(db, "agencyTransactions"), where("senderUid", "==", uid), limit(150));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => ({
			id: d.id,
			...d.data()
		})).sort((a, b) => (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0)));
	}, (err) => handleSnapshotListenerError(err, "list", path));
}
/**
* Real-time listener for the signed-in user's immutable per-user Wallet Ledger
* (`users/{userId}/walletTransactions`).
*/
function subscribeToUserWalletTransactions(userId, onUpdate) {
	if (!userId || !auth.currentUser) return () => {};
	const path = `users/${userId}/walletTransactions`;
	const q = query(collection(db, "users", userId, "walletTransactions"), orderBy("createdAtMs", "desc"), limit(150));
	return onSnapshot(q, (snap) => onUpdate(snap.docs.map((d) => ({
		id: d.id,
		...d.data()
	}))), (err) => handleSnapshotListenerError(err, "list", path));
}
/**
* Submits a Host Agency join request to the shared Firestore `agency_requests` collection.
* Always writes status='Pending'; membership only activates after Super Admin approval.
*/
async function submitHostAgencyRequestToFirestore(input) {
	const uid = auth.currentUser?.uid;
	if (!uid) throw new Error("Please sign in with a verified account to request joining a Host Agency.");
	try {
		if ((await getDocs(query(collection(db, "agency_requests"), where("applicantUid", "==", uid), limit(30)))).docs.some((d) => {
			return String(d.data()?.status || "").trim().toLowerCase() === "pending";
		})) throw new Error("You already have a Pending Host Agency application awaiting Super Admin approval.");
	} catch (err) {
		if (err?.message?.includes("Pending Host Agency application")) throw err;
	}
	const nowMs = Number(input.createdAtMs) || Date.now();
	const nowIso = String(input.createdAt || new Date(nowMs).toISOString()).slice(0, 64);
	const requestId = String(input.id).slice(0, 128);
	const path = `agency_requests/${requestId}`;
	const payload = stripUndefinedFields({
		id: requestId,
		applicantUid: uid,
		userId: uid,
		userDocId: String(input.userDocId || uid).slice(0, 128),
		uniqueId: String(input.uniqueId || uid).slice(0, 64),
		displayName: String(input.displayName || "Alpha Mate Creator").slice(0, 128),
		applicantName: String(input.displayName || "Alpha Mate Creator").slice(0, 128),
		username: String(input.username || "creator").slice(0, 64),
		avatar: sanitizeAvatarString(input.avatar || "").slice(0, 2048),
		level: Math.max(0, Number(input.level) || 1),
		agencyId: String(input.agencyId).trim().slice(0, 128),
		agencyName: String(input.agencyName || "Official Host Agency").trim().slice(0, 128),
		agencyCode: input.agencyCode ? String(input.agencyCode).trim().slice(0, 64) : void 0,
		agencyTag: input.agencyTag ? String(input.agencyTag).trim().slice(0, 16) : void 0,
		agencyOwnerId: input.agencyOwnerId ? String(input.agencyOwnerId).trim().slice(0, 128) : void 0,
		agencyType: "Host Agency",
		requestedAgencyType: "Host Agency",
		whatsapp: String(input.whatsapp || "").trim().slice(0, 64),
		experience: String(input.experience || "Creator applying to join Host Agency").trim().slice(0, 1e3),
		expectedHours: Math.max(0, Math.min(168, Number(input.expectedHours) || 15)),
		status: "Pending",
		createdAt: nowIso,
		appliedAt: nowIso,
		createdAtMs: nowMs
	});
	try {
		await setDoc(doc(db, "agency_requests", requestId), payload);
	} catch (error) {
		handleFirestoreError(error, "create", path);
	}
}
/**
* Real-time listener for the signed-in user's Host Agency join requests in `agency_requests`.
* Queries both `applicantUid` and `userId` and merges/deduplicates by document ID for full Super Admin compatibility.
*/
function subscribeToMyHostAgencyRequests(uid, onUpdate) {
	if (!uid || !auth.currentUser) return () => {};
	const path = "agency_requests";
	const byApplicant = /* @__PURE__ */ new Map();
	const byUserId = /* @__PURE__ */ new Map();
	const emit = () => {
		const merged = /* @__PURE__ */ new Map();
		byApplicant.forEach((v, k) => merged.set(k, v));
		byUserId.forEach((v, k) => merged.set(k, v));
		onUpdate(Array.from(merged.values()).sort((a, b) => (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0)));
	};
	const unsub1 = onSnapshot(query(collection(db, "agency_requests"), where("applicantUid", "==", uid), limit(50)), (snap) => {
		byApplicant.clear();
		snap.docs.forEach((d) => byApplicant.set(d.id, {
			id: d.id,
			...d.data()
		}));
		emit();
	}, (err) => handleSnapshotListenerError(err, "list", path));
	const unsub2 = onSnapshot(query(collection(db, "agency_requests"), where("userId", "==", uid), limit(50)), (snap) => {
		byUserId.clear();
		snap.docs.forEach((d) => byUserId.set(d.id, {
			id: d.id,
			...d.data()
		}));
		emit();
	}, (err) => handleSnapshotListenerError(err, "list", path));
	return () => {
		try {
			unsub1();
		} catch {}
		try {
			unsub2();
		} catch {}
	};
}
/**
* Real-time listener for Host Agency owners to see incoming join requests for their agency.
*/
function subscribeToAgencyOwnerHostRequests(ownerUid, agencyId, onUpdate) {
	if (!ownerUid || !agencyId || !auth.currentUser) return () => {};
	const path = "agency_requests";
	const q = query(collection(db, "agency_requests"), where("agencyOwnerId", "==", ownerUid), limit(100));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => ({
			id: d.id,
			...d.data()
		})).filter((item) => !agencyId || String(item.agencyId || "") === agencyId).sort((a, b) => (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0)));
	}, (err) => handleSnapshotListenerError(err, "list", path));
}
/**
* Real-time listener for Official Admin to see all Host Agency join requests across `agency_requests`.
*/
function subscribeToAllHostAgencyRequests(onUpdate) {
	if (!auth.currentUser) return () => {};
	const path = "agency_requests";
	const q = query(collection(db, "agency_requests"), limit(200));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => ({
			id: d.id,
			...d.data()
		})).sort((a, b) => (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0)));
	}, (err) => handleSnapshotListenerError(err, "list", path));
}
/**
* Reviews a Host Agency join request in Firestore (`agency_requests`) and, when approved by Official Admin,
* updates the user's Firestore profile with canonical `agencyId`, `agencyName`, `agencyCode`, `hostAgencyStatus`.
*/
async function reviewHostAgencyRequestInFirestore(req, action, options) {
	const reviewer = auth.currentUser?.email || auth.currentUser?.uid || "Admin";
	const nowIso = (/* @__PURE__ */ new Date()).toISOString();
	const nextStatus = action === "approve" ? "Approved" : "Rejected";
	const reqRef = doc(db, "agency_requests", req.id);
	try {
		await updateDoc(reqRef, stripUndefinedFields({
			status: nextStatus,
			reviewedAt: nowIso,
			reviewedBy: reviewer,
			rejectionReason: action === "reject" ? String(options?.rejectionReason || "Request declined during review.").slice(0, 500) : void 0
		}));
	} catch (error) {
		handleFirestoreError(error, "update", `agency_requests/${req.id}`);
	}
	const targetUid = req.applicantUid || req.userId;
	if (options?.syncUserDoc && targetUid) try {
		if (action === "approve") await updateDoc(doc(db, "users", targetUid), stripUndefinedFields({
			agencyId: req.agencyId,
			agencyName: req.agencyName || "Official Host Agency",
			agencyCode: req.agencyCode,
			agencyTag: req.agencyTag,
			agencyOwnerId: req.agencyOwnerId,
			agencyOwnerName: options.ownerName,
			hostAgencyStatus: "Active",
			isAgencyHost: true,
			agencyJoinedAt: nowIso,
			updatedAt: nowIso
		}));
		else await updateDoc(doc(db, "users", targetUid), stripUndefinedFields({
			hostAgencyStatus: "Rejected",
			updatedAt: nowIso
		}));
	} catch (error) {
		handleFirestoreError(error, "update", `users/${targetUid}`);
	}
}
/**
* Real-time listener for approved hosts belonging to a specific Host Agency (`users` where `agencyId == agencyId`).
*/
function subscribeToAgencyHostMembers(agencyId, onUpdate) {
	if (!agencyId || !auth.currentUser) return () => {};
	const path = "users";
	const q = query(collection(db, "users"), where("agencyId", "==", agencyId), limit(150));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => ({
			id: d.id,
			...d.data()
		})).filter((u) => {
			const st = String(u.hostAgencyStatus || "").trim().toLowerCase();
			return st !== "rejected" && st !== "pending" && st !== "removed" && st !== "inactive";
		}));
	}, (err) => handleSnapshotListenerError(err, "list", path));
}
/**
* Atomic Firestore transaction converting earned Diamonds (Earnings Wallet) into Gifting Coins (1:1).
* Persists both updated balances on `users/{uid}` and an immutable `walletTransactions` ledger entry.
*/
async function exchangeDiamondsToCoinsFirestore(diamondsAmount) {
	const uid = auth.currentUser?.uid;
	if (!uid) throw new Error("Please sign in to exchange diamonds.");
	const amount = Math.floor(Number(diamondsAmount) || 0);
	if (amount <= 0) throw new Error("Enter a valid diamond amount greater than 0.");
	const txId = `ex_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
	const nowIso = (/* @__PURE__ */ new Date()).toISOString();
	const nowMs = Date.now();
	const userRef = doc(db, "users", uid);
	const walletTxRef = doc(db, "users", uid, "walletTransactions", txId);
	let nextCoins = 0;
	let nextDiamonds = 0;
	try {
		await runTransaction(db, async (tx) => {
			const snap = await tx.get(userRef);
			if (!snap.exists()) throw new Error("User wallet not found.");
			const data = snap.data();
			const curDiamonds = Math.max(0, Math.floor(Number(data.diamonds ?? 0) || 0));
			const curCoins = Math.max(0, Math.floor(Number(data.coins ?? 0) || 0));
			if (curDiamonds < amount) throw new Error(`Insufficient diamonds. Available: ${curDiamonds.toLocaleString()} 💎.`);
			nextDiamonds = curDiamonds - amount;
			nextCoins = curCoins + amount;
			tx.update(userRef, {
				diamonds: nextDiamonds,
				coins: nextCoins,
				updatedAt: nowIso
			});
			tx.set(walletTxRef, {
				id: txId,
				userId: uid,
				type: "diamond_exchange",
				direction: "credit",
				currency: "coins",
				walletType: "gifting",
				amount,
				balanceBefore: curCoins,
				balanceAfter: nextCoins,
				referenceId: txId,
				title: `Converted ${amount.toLocaleString()} Diamonds → ${amount.toLocaleString()} Coins`,
				status: "completed",
				createdAt: nowIso,
				createdAtMs: nowMs
			});
		});
	} catch (error) {
		handleFirestoreError(error, "write", `users/${uid}/walletTransactions/${txId}`);
	}
	return {
		nextCoins,
		nextDiamonds,
		txId
	};
}
/**
* Submit a PKR Coin Purchase Order (EasyPaisa / JazzCash / Bank Transfer at Rs. 2.50/coin).
*/
async function submitCoinPurchaseOrderFirestore(input) {
	const uid = auth.currentUser?.uid;
	if (!uid) throw new Error("Please sign in to submit a coin purchase order.");
	const orderId = `cpo_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
	const nowIso = (/* @__PURE__ */ new Date()).toISOString();
	const nowMs = Date.now();
	const record = stripUndefinedFields({
		id: orderId,
		userId: uid,
		userDisplayName: String(input.userDisplayName || "Alpha Mate User").slice(0, 128),
		userUniqueId: String(input.userUniqueId || uid).slice(0, 64),
		coins: Math.max(1, Math.floor(Number(input.coins) || 0)),
		bonusCoins: Math.max(0, Math.floor(Number(input.bonusCoins || 0))),
		ratePerCoinPkr: Number(input.ratePerCoinPkr) || 2.5,
		totalPkr: Number(input.totalPkr) || Math.round((Number(input.coins) || 0) * 2.5 * 100) / 100,
		paymentMethod: input.paymentMethod,
		paymentNumber: String(input.paymentNumber || "").trim().slice(0, 64),
		accountHolderName: String(input.accountHolderName || "").trim().slice(0, 128),
		bankName: input.bankName ? String(input.bankName).trim().slice(0, 128) : void 0,
		transactionReference: input.transactionReference ? String(input.transactionReference).trim().slice(0, 128) : void 0,
		status: "pending",
		createdAt: nowIso,
		createdAtMs: nowMs
	});
	try {
		await setDoc(doc(db, "coinPurchaseOrders", orderId), record);
	} catch (error) {
		handleFirestoreError(error, "create", `coinPurchaseOrders/${orderId}`);
	}
	return record;
}
/**
* Subscribe to the signed-in user's submitted PKR Coin Purchase Orders.
*/
function subscribeToMyCoinPurchaseOrders(onUpdate) {
	const uid = auth.currentUser?.uid;
	if (!uid) return () => {};
	const path = "coinPurchaseOrders";
	const q = query(collection(db, path), where("userId", "==", uid), limit(50));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => ({
			id: d.id,
			...d.data()
		})).sort((a, b) => (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0)));
	}, (err) => handleSnapshotListenerError(err, "list", path));
}
// src/services/leaderboardService.ts
var leaderboardService_exports = /* @__PURE__ */ __exportAll({
	recordLeaderboardGiftReceived: () => recordLeaderboardGiftReceived,
	recordLeaderboardGiftSent: () => recordLeaderboardGiftSent
});
var STORAGE_PREFIX = "alphamate_leaderboard_v1_";
var VALID_ID_RE = /^[a-zA-Z0-9_-]{1,128}$/;
function getCurrentMonthKey(date = /* @__PURE__ */ new Date()) {
	return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
}
function getPreviousMonthKey(date = /* @__PURE__ */ new Date()) {
	return getCurrentMonthKey(new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() - 1, 1)));
}
/**
* ISO 8601 week key in UTC, e.g. "2026-W46"
*/
function getCurrentWeekKey(date = /* @__PURE__ */ new Date()) {
	const tmp = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
	const dayNum = tmp.getUTCDay() || 7;
	tmp.setUTCDate(tmp.getUTCDate() + 4 - dayNum);
	const yearStart = new Date(Date.UTC(tmp.getUTCFullYear(), 0, 1));
	const weekNo = Math.ceil(((tmp.getTime() - yearStart.getTime()) / 864e5 + 1) / 7);
	return `${tmp.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}
function getCurrentHourKey(date = /* @__PURE__ */ new Date()) {
	return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}-H${String(date.getUTCHours()).padStart(2, "0")}`;
}
function formatHourLabel(hourKey) {
	const match = /^(\d{4})-(\d{2})-(\d{2})-H(\d{2})$/.exec(hourKey);
	if (!match) return "Current Hour";
	return `Hour ${match[4]}:00 UTC`;
}
function getCountdownUntilHourReset(now = /* @__PURE__ */ new Date()) {
	const nextHour = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), now.getUTCHours() + 1, 0, 0, 0);
	const diffMs = Math.max(0, nextHour - now.getTime());
	const totalSeconds = Math.floor(diffMs / 1e3);
	const minutes = Math.floor(totalSeconds / 60);
	const seconds = totalSeconds % 60;
	return {
		minutes,
		seconds,
		formatted: `${minutes}m ${String(seconds).padStart(2, "0")}s`
	};
}
function formatMonthLabel(monthKey) {
	const [yStr, mStr] = monthKey.split("-");
	const y = Number(yStr);
	const m = Number(mStr);
	if (!y || !m) return monthKey;
	return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-US", {
		month: "short",
		year: "numeric",
		timeZone: "UTC"
	});
}
function formatWeekLabel(weekKey) {
	const match = /^(\d{4})-W(\d{2})$/.exec(weekKey);
	if (!match) return weekKey;
	return `Week ${Number(match[2])} · ${match[1]}`;
}
function getCountdownUntilMonthReset(now = /* @__PURE__ */ new Date()) {
	const nextMonthStart = Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1, 0, 0, 0, 0);
	const diffMs = Math.max(0, nextMonthStart - now.getTime());
	const totalMinutes = Math.floor(diffMs / 6e4);
	const days = Math.floor(totalMinutes / 1440);
	const hours = Math.floor(totalMinutes % 1440 / 60);
	const minutes = totalMinutes % 60;
	return {
		days,
		hours,
		minutes,
		formatted: days > 0 ? `${days}d ${hours}h` : `${hours}h ${minutes}m`
	};
}
function getCountdownUntilWeekReset(now = /* @__PURE__ */ new Date()) {
	const day = now.getUTCDay();
	const daysUntilMonday = day === 0 ? 1 : 8 - day;
	const nextMonday = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + daysUntilMonday, 0, 0, 0, 0);
	const diffMs = Math.max(0, nextMonday - now.getTime());
	const totalMinutes = Math.floor(diffMs / 6e4);
	const days = Math.floor(totalMinutes / 1440);
	const hours = Math.floor(totalMinutes % 1440 / 60);
	const minutes = totalMinutes % 60;
	return {
		days,
		hours,
		minutes,
		formatted: days > 0 ? `${days}d ${hours}h` : `${hours}h ${minutes}m`
	};
}
function computeLeaderboardScore(giftCoins, timeSpentMinutes) {
	return Math.max(0, Math.round(Number(giftCoins) || 0)) + Math.max(0, Math.round(Number(timeSpentMinutes) || 0)) * 25;
}
function formatDurationMinutes(totalMinutes) {
	const mins = Math.max(0, Math.round(Number(totalMinutes) || 0));
	if (mins < 60) return `${mins}m`;
	const h = Math.floor(mins / 60);
	const m = mins % 60;
	return m > 0 ? `${h}h ${m}m` : `${h}h`;
}
function pruneExpiredLocalLeaderboardMonths(activeMonthKey, previousMonthKey) {
	if (typeof window === "undefined") return;
	try {
		const keepKeys = /* @__PURE__ */ new Set([`${STORAGE_PREFIX}${activeMonthKey}`, `${STORAGE_PREFIX}${previousMonthKey}`]);
		const keysToRemove = [];
		for (let i = 0; i < localStorage.length; i += 1) {
			const k = localStorage.key(i);
			if (k && k.startsWith(STORAGE_PREFIX) && !keepKeys.has(k)) keysToRemove.push(k);
		}
		keysToRemove.forEach((k) => localStorage.removeItem(k));
	} catch {}
}
function loadLocalLeaderboardOverrides(monthKey) {
	if (typeof window === "undefined") return {};
	try {
		const raw = localStorage.getItem(`${STORAGE_PREFIX}${monthKey}`);
		if (!raw) return {};
		const parsed = JSON.parse(raw);
		return parsed && typeof parsed === "object" ? parsed : {};
	} catch {
		return {};
	}
}
function saveLocalLeaderboardOverrides(monthKey, map) {
	if (typeof window === "undefined") return;
	try {
		localStorage.setItem(`${STORAGE_PREFIX}${monthKey}`, JSON.stringify(map));
	} catch {}
}
function applyLocalLeaderboardGift(params) {
	const monthKey = params.monthKey || getCurrentMonthKey();
	const weekKey = params.weekKey || getCurrentWeekKey();
	const hourKey = params.hourKey || getCurrentHourKey();
	const uid = String(params.recipientId || "").trim();
	const safeGiftCoins = Math.max(0, Math.round(params.giftCoins));
	const safeHostDiamonds = Math.max(0, Math.round(params.hostDiamonds));
	const nowIso = (/* @__PURE__ */ new Date()).toISOString();
	const nowMs = Date.now();
	const map = loadLocalLeaderboardOverrides(monthKey);
	if (uid) {
		const existing = map[uid];
		const isSameWeek = existing?.weekKey === weekKey;
		const isSameHour = existing?.hourKey === hourKey;
		const nextGiftCoins = (existing?.receivedGiftCoins || 0) + safeGiftCoins;
		const nextDiamonds = (existing?.receivedDiamonds || 0) + safeHostDiamonds;
		const nextGiftsCount = (existing?.giftsCount || 0) + 1;
		const nextMinutes = existing?.timeSpentMinutes || 0;
		const nextWeeklyCoins = (isSameWeek ? existing?.weeklyGiftCoins || 0 : 0) + safeGiftCoins;
		const nextWeeklyDiamonds = (isSameWeek ? existing?.weeklyDiamonds || 0 : 0) + safeHostDiamonds;
		const nextWeeklyCount = (isSameWeek ? existing?.weeklyGiftsCount || 0 : 0) + 1;
		const nextWeeklyMinutes = isSameWeek ? existing?.weeklyTimeSpentMinutes || 0 : 0;
		const nextHourlyCoins = (isSameHour ? existing?.hourlyGiftCoins || 0 : 0) + safeGiftCoins;
		const nextHourlyDiamonds = (isSameHour ? existing?.hourlyDiamonds || 0 : 0) + safeHostDiamonds;
		const nextHourlyCount = (isSameHour ? existing?.hourlyGiftsCount || 0 : 0) + 1;
		map[uid] = {
			...existing,
			uid,
			uniqueId: params.recipientUniqueId || existing?.uniqueId || `AM_${uid.slice(0, 6).toUpperCase()}`,
			displayName: params.recipientName || existing?.displayName || "Alpha Host",
			username: params.recipientUsername || existing?.username || "alpha_host",
			avatar: sanitizeAvatarString(params.recipientAvatar || existing?.avatar || ""),
			countryFlag: params.recipientCountryFlag || existing?.countryFlag || "🇵🇰",
			level: params.recipientLevel ?? existing?.level ?? 1,
			vipTier: params.recipientVipTier ?? existing?.vipTier ?? 0,
			monthKey,
			weekKey,
			hourKey,
			receivedGiftCoins: nextGiftCoins,
			receivedDiamonds: nextDiamonds,
			giftsCount: nextGiftsCount,
			timeSpentMinutes: nextMinutes,
			score: computeLeaderboardScore(nextGiftCoins, nextMinutes),
			weeklyGiftCoins: nextWeeklyCoins,
			weeklyDiamonds: nextWeeklyDiamonds,
			weeklyGiftsCount: nextWeeklyCount,
			weeklyTimeSpentMinutes: nextWeeklyMinutes,
			weeklyScore: computeLeaderboardScore(nextWeeklyCoins, nextWeeklyMinutes),
			hourlyGiftCoins: nextHourlyCoins,
			hourlyDiamonds: nextHourlyDiamonds,
			hourlyGiftsCount: nextHourlyCount,
			sentGiftCoins: existing?.sentGiftCoins || 0,
			sentGiftsCount: existing?.sentGiftsCount || 0,
			weeklySentGiftCoins: isSameWeek ? existing?.weeklySentGiftCoins || 0 : 0,
			weeklySentGiftsCount: isSameWeek ? existing?.weeklySentGiftsCount || 0 : 0,
			hourlySentGiftCoins: isSameHour ? existing?.hourlySentGiftCoins || 0 : 0,
			hourlySentGiftsCount: isSameHour ? existing?.hourlySentGiftsCount || 0 : 0,
			equippedBadgeIds: existing?.equippedBadgeIds,
			isRealUser: true,
			updatedAt: nowIso,
			updatedAtMs: nowMs
		};
	}
	const senderUid = String(params.senderId || "").trim();
	if (senderUid && safeGiftCoins > 0) {
		const existingSender = map[senderUid];
		const isSameWeek = existingSender?.weekKey === weekKey;
		const isSameHour = existingSender?.hourKey === hourKey;
		map[senderUid] = {
			...existingSender,
			uid: senderUid,
			uniqueId: params.senderUniqueId || existingSender?.uniqueId || `AM_${senderUid.slice(0, 6).toUpperCase()}`,
			displayName: params.senderName || existingSender?.displayName || "Alpha Gifter",
			username: params.senderUsername || existingSender?.username || "alpha_gifter",
			avatar: sanitizeAvatarString(params.senderAvatar || existingSender?.avatar || ""),
			countryFlag: params.senderCountryFlag || existingSender?.countryFlag || "🇵🇰",
			level: params.senderLevel ?? existingSender?.level ?? 1,
			vipTier: params.senderVipTier ?? existingSender?.vipTier ?? 0,
			monthKey,
			weekKey,
			hourKey,
			receivedGiftCoins: existingSender?.receivedGiftCoins || 0,
			receivedDiamonds: existingSender?.receivedDiamonds || 0,
			giftsCount: existingSender?.giftsCount || 0,
			timeSpentMinutes: existingSender?.timeSpentMinutes || 0,
			score: existingSender?.score || 0,
			weeklyGiftCoins: isSameWeek ? existingSender?.weeklyGiftCoins || 0 : 0,
			weeklyDiamonds: isSameWeek ? existingSender?.weeklyDiamonds || 0 : 0,
			weeklyGiftsCount: isSameWeek ? existingSender?.weeklyGiftsCount || 0 : 0,
			weeklyTimeSpentMinutes: isSameWeek ? existingSender?.weeklyTimeSpentMinutes || 0 : 0,
			weeklyScore: isSameWeek ? existingSender?.weeklyScore || 0 : 0,
			hourlyGiftCoins: isSameHour ? existingSender?.hourlyGiftCoins || 0 : 0,
			hourlyDiamonds: isSameHour ? existingSender?.hourlyDiamonds || 0 : 0,
			hourlyGiftsCount: isSameHour ? existingSender?.hourlyGiftsCount || 0 : 0,
			sentGiftCoins: (existingSender?.sentGiftCoins || 0) + safeGiftCoins,
			sentGiftsCount: (existingSender?.sentGiftsCount || 0) + 1,
			weeklySentGiftCoins: (isSameWeek ? existingSender?.weeklySentGiftCoins || 0 : 0) + safeGiftCoins,
			weeklySentGiftsCount: (isSameWeek ? existingSender?.weeklySentGiftsCount || 0 : 0) + 1,
			hourlySentGiftCoins: (isSameHour ? existingSender?.hourlySentGiftCoins || 0 : 0) + safeGiftCoins,
			hourlySentGiftsCount: (isSameHour ? existingSender?.hourlySentGiftsCount || 0 : 0) + 1,
			equippedBadgeIds: existingSender?.equippedBadgeIds,
			isRealUser: true,
			updatedAt: nowIso,
			updatedAtMs: nowMs
		};
	}
	saveLocalLeaderboardOverrides(monthKey, map);
	return map;
}
function applyLocalLeaderboardTime(user, deltaMinutes, monthKey = getCurrentMonthKey(), weekKey = getCurrentWeekKey()) {
	const uid = String(auth.currentUser?.uid || user.id || "").trim();
	if (!uid) return loadLocalLeaderboardOverrides(monthKey);
	const addMins = Math.max(0, Math.round(deltaMinutes));
	const nowIso = (/* @__PURE__ */ new Date()).toISOString();
	const nowMs = Date.now();
	const map = loadLocalLeaderboardOverrides(monthKey);
	const existing = map[uid];
	const isSameWeek = existing?.weekKey === weekKey;
	const giftCoins = existing?.receivedGiftCoins || 0;
	const diamonds = existing?.receivedDiamonds || 0;
	const giftsCount = existing?.giftsCount || 0;
	const nextMinutes = (existing?.timeSpentMinutes || 0) + addMins;
	const weeklyCoins = isSameWeek ? existing?.weeklyGiftCoins || 0 : 0;
	const weeklyDiamonds = isSameWeek ? existing?.weeklyDiamonds || 0 : 0;
	const weeklyCount = isSameWeek ? existing?.weeklyGiftsCount || 0 : 0;
	const nextWeeklyMinutes = (isSameWeek ? existing?.weeklyTimeSpentMinutes || 0 : 0) + addMins;
	map[uid] = {
		uid,
		uniqueId: user.uniqueId || existing?.uniqueId || "AM_000001",
		displayName: user.displayName || existing?.displayName || "Alpha Creator",
		username: user.username || existing?.username || "alpha_creator",
		avatar: sanitizeAvatarString(user.avatar || existing?.avatar || ""),
		countryFlag: user.countryFlag || existing?.countryFlag || "🇵🇰",
		level: Number(user.level || existing?.level || 1),
		vipTier: Number(user.vipTier || existing?.vipTier || 0),
		monthKey,
		weekKey,
		receivedGiftCoins: giftCoins,
		receivedDiamonds: diamonds,
		giftsCount,
		timeSpentMinutes: nextMinutes,
		score: computeLeaderboardScore(giftCoins, nextMinutes),
		weeklyGiftCoins: weeklyCoins,
		weeklyDiamonds,
		weeklyGiftsCount: weeklyCount,
		weeklyTimeSpentMinutes: nextWeeklyMinutes,
		weeklyScore: computeLeaderboardScore(weeklyCoins, nextWeeklyMinutes),
		equippedBadgeIds: Array.isArray(user.equippedBadgeIds) ? user.equippedBadgeIds.slice(0, 3) : existing?.equippedBadgeIds,
		isRealUser: true,
		updatedAt: nowIso,
		updatedAtMs: nowMs
	};
	saveLocalLeaderboardOverrides(monthKey, map);
	return map;
}
function subscribeToMonthlyLeaderboard(monthKey, onUpdate, limitCount = 200) {
	if (!auth.currentUser?.uid) {
		onUpdate([]);
		return () => {};
	}
	const path = `leaderboardMonths/${monthKey}/entries`;
	const q = query(collection(db, "leaderboardMonths", monthKey, "entries"), orderBy("score", "desc"), limit(limitCount));
	return onSnapshot(q, (snapshot) => {
		onUpdate(snapshot.docs.map((docSnap) => {
			const d = docSnap.data();
			return {
				uid: String(d.uid || docSnap.id),
				uniqueId: String(d.uniqueId || ""),
				displayName: String(d.displayName || "Alpha User"),
				username: String(d.username || "alpha"),
				avatar: String(d.avatar || ""),
				countryFlag: d.countryFlag ? String(d.countryFlag) : "🇵🇰",
				level: Number(d.level || 1),
				vipTier: Number(d.vipTier || 0),
				monthKey: String(d.monthKey || monthKey),
				weekKey: String(d.weekKey || getCurrentWeekKey()),
				hourKey: d.hourKey ? String(d.hourKey) : void 0,
				receivedGiftCoins: Number(d.receivedGiftCoins || 0),
				receivedDiamonds: Number(d.receivedDiamonds || 0),
				giftsCount: Number(d.giftsCount || 0),
				timeSpentMinutes: Number(d.timeSpentMinutes || 0),
				score: Number(d.score || 0),
				weeklyGiftCoins: Number(d.weeklyGiftCoins || 0),
				weeklyDiamonds: Number(d.weeklyDiamonds || 0),
				weeklyGiftsCount: Number(d.weeklyGiftsCount || 0),
				weeklyTimeSpentMinutes: Number(d.weeklyTimeSpentMinutes || 0),
				weeklyScore: Number(d.weeklyScore || 0),
				hourlyGiftCoins: Number(d.hourlyGiftCoins || 0),
				hourlyDiamonds: Number(d.hourlyDiamonds || 0),
				hourlyGiftsCount: Number(d.hourlyGiftsCount || 0),
				sentGiftCoins: Number(d.sentGiftCoins || 0),
				sentGiftsCount: Number(d.sentGiftsCount || 0),
				weeklySentGiftCoins: Number(d.weeklySentGiftCoins || 0),
				weeklySentGiftsCount: Number(d.weeklySentGiftsCount || 0),
				hourlySentGiftCoins: Number(d.hourlySentGiftCoins || 0),
				hourlySentGiftsCount: Number(d.hourlySentGiftsCount || 0),
				isLive: Boolean(d.isLive),
				equippedBadgeIds: Array.isArray(d.equippedBadgeIds) ? d.equippedBadgeIds : [],
				isRealUser: true,
				updatedAt: String(d.updatedAt || (/* @__PURE__ */ new Date()).toISOString()),
				updatedAtMs: Number(d.updatedAtMs || Date.now())
			};
		}));
	}, (error) => {
		handleSnapshotListenerError(error, OperationType.LIST, path);
	});
}
async function fetchMonthlyLeaderboardOnce(monthKey, limitCount = 200) {
	if (!auth.currentUser?.uid) return [];
	const path = `leaderboardMonths/${monthKey}/entries`;
	try {
		const q = query(collection(db, "leaderboardMonths", monthKey, "entries"), orderBy("score", "desc"), limit(limitCount));
		return (await getDocs(q)).docs.map((docSnap) => {
			const d = docSnap.data();
			return {
				uid: String(d.uid || docSnap.id),
				uniqueId: String(d.uniqueId || ""),
				displayName: String(d.displayName || "Alpha User"),
				username: String(d.username || "alpha"),
				avatar: String(d.avatar || ""),
				countryFlag: d.countryFlag ? String(d.countryFlag) : "🇵🇰",
				level: Number(d.level || 1),
				vipTier: Number(d.vipTier || 0),
				monthKey: String(d.monthKey || monthKey),
				weekKey: String(d.weekKey || getCurrentWeekKey()),
				receivedGiftCoins: Number(d.receivedGiftCoins || 0),
				receivedDiamonds: Number(d.receivedDiamonds || 0),
				giftsCount: Number(d.giftsCount || 0),
				timeSpentMinutes: Number(d.timeSpentMinutes || 0),
				score: Number(d.score || 0),
				weeklyGiftCoins: Number(d.weeklyGiftCoins || 0),
				weeklyDiamonds: Number(d.weeklyDiamonds || 0),
				weeklyGiftsCount: Number(d.weeklyGiftsCount || 0),
				weeklyTimeSpentMinutes: Number(d.weeklyTimeSpentMinutes || 0),
				weeklyScore: Number(d.weeklyScore || 0),
				isLive: Boolean(d.isLive),
				equippedBadgeIds: Array.isArray(d.equippedBadgeIds) ? d.equippedBadgeIds : [],
				isRealUser: true,
				updatedAt: String(d.updatedAt || (/* @__PURE__ */ new Date()).toISOString()),
				updatedAtMs: Number(d.updatedAtMs || Date.now())
			};
		});
	} catch (error) {
		console.warn(`Could not fetch leaderboard history for ${path}:`, error);
		return [];
	}
}
async function recordLeaderboardGiftReceived(params) {
	if (!auth.currentUser?.uid || isFirestoreQuotaExceeded()) return;
	const recipientId = String(params.recipientId || "").trim();
	if (!recipientId || !VALID_ID_RE.test(recipientId)) return;
	const giftCoins = Math.max(1, Math.round(Number(params.giftCoins) || 0));
	const hostDiamonds = Math.max(0, Math.round(Number(params.hostDiamonds) || 0));
	const monthKey = getCurrentMonthKey();
	const weekKey = getCurrentWeekKey();
	const hourKey = getCurrentHourKey();
	const nowMs = Date.now();
	const nowIso = new Date(nowMs).toISOString();
	const entryRef = doc(db, "leaderboardMonths", monthKey, "entries", recipientId);
	const path = `leaderboardMonths/${monthKey}/entries/${recipientId}`;
	try {
		await runTransaction(db, async (tx) => {
			const snap = await tx.get(entryRef);
			if (snap.exists()) {
				const d = snap.data();
				const isSameWeek = d.weekKey === weekKey;
				const isSameHour = d.hourKey === hourKey;
				const nextCoins = Number(d.receivedGiftCoins || 0) + giftCoins;
				const nextDiamonds = Number(d.receivedDiamonds || 0) + hostDiamonds;
				const nextCount = Number(d.giftsCount || 0) + 1;
				const existingMins = Number(d.timeSpentMinutes || 0);
				const nextWeeklyCoins = (isSameWeek ? Number(d.weeklyGiftCoins || 0) : 0) + giftCoins;
				const nextWeeklyDiamonds = (isSameWeek ? Number(d.weeklyDiamonds || 0) : 0) + hostDiamonds;
				const nextWeeklyCount = (isSameWeek ? Number(d.weeklyGiftsCount || 0) : 0) + 1;
				const existingWeeklyMins = isSameWeek ? Number(d.weeklyTimeSpentMinutes || 0) : 0;
				const nextHourlyCoins = (isSameHour ? Number(d.hourlyGiftCoins || 0) : 0) + giftCoins;
				const nextHourlyDiamonds = (isSameHour ? Number(d.hourlyDiamonds || 0) : 0) + hostDiamonds;
				const nextHourlyCount = (isSameHour ? Number(d.hourlyGiftsCount || 0) : 0) + 1;
				tx.update(entryRef, {
					displayName: String(params.recipientName || d.displayName || "Alpha Host").slice(0, 128),
					avatar: sanitizeAvatarString(params.recipientAvatar || d.avatar || "").slice(0, 2048),
					weekKey,
					hourKey,
					receivedGiftCoins: nextCoins,
					receivedDiamonds: nextDiamonds,
					giftsCount: nextCount,
					score: computeLeaderboardScore(nextCoins, existingMins),
					weeklyGiftCoins: nextWeeklyCoins,
					weeklyDiamonds: nextWeeklyDiamonds,
					weeklyGiftsCount: nextWeeklyCount,
					weeklyScore: computeLeaderboardScore(nextWeeklyCoins, existingWeeklyMins),
					hourlyGiftCoins: nextHourlyCoins,
					hourlyDiamonds: nextHourlyDiamonds,
					hourlyGiftsCount: nextHourlyCount,
					updatedAt: nowIso,
					updatedAtMs: nowMs
				});
			} else tx.set(entryRef, {
				uid: recipientId,
				uniqueId: `AM_${recipientId.slice(0, 6).toUpperCase()}`,
				displayName: String(params.recipientName || "Alpha Host").slice(0, 128),
				username: "alpha_host",
				avatar: sanitizeAvatarString(params.recipientAvatar || "").slice(0, 2048),
				countryFlag: "🇵🇰",
				level: 1,
				vipTier: 0,
				monthKey,
				weekKey,
				hourKey,
				receivedGiftCoins: giftCoins,
				receivedDiamonds: hostDiamonds,
				giftsCount: 1,
				timeSpentMinutes: 0,
				score: computeLeaderboardScore(giftCoins, 0),
				weeklyGiftCoins: giftCoins,
				weeklyDiamonds: hostDiamonds,
				weeklyGiftsCount: 1,
				weeklyTimeSpentMinutes: 0,
				weeklyScore: computeLeaderboardScore(giftCoins, 0),
				hourlyGiftCoins: giftCoins,
				hourlyDiamonds: hostDiamonds,
				hourlyGiftsCount: 1,
				sentGiftCoins: 0,
				sentGiftsCount: 0,
				weeklySentGiftCoins: 0,
				weeklySentGiftsCount: 0,
				hourlySentGiftCoins: 0,
				hourlySentGiftsCount: 0,
				isRealUser: true,
				updatedAt: nowIso,
				updatedAtMs: nowMs
			});
		});
	} catch (error) {
		handleBackgroundWriteError(error, OperationType.WRITE, path);
	}
}
async function recordLeaderboardGiftSent(params) {
	if (!auth.currentUser?.uid || isFirestoreQuotaExceeded()) return;
	const senderId = String(params.senderId || auth.currentUser.uid).trim();
	if (!senderId || !VALID_ID_RE.test(senderId)) return;
	const giftCoins = Math.max(1, Math.round(Number(params.giftCoins) || 0));
	const monthKey = getCurrentMonthKey();
	const weekKey = getCurrentWeekKey();
	const hourKey = getCurrentHourKey();
	const nowMs = Date.now();
	const nowIso = new Date(nowMs).toISOString();
	const entryRef = doc(db, "leaderboardMonths", monthKey, "entries", senderId);
	const path = `leaderboardMonths/${monthKey}/entries/${senderId}`;
	try {
		await runTransaction(db, async (tx) => {
			const snap = await tx.get(entryRef);
			if (snap.exists()) {
				const d = snap.data();
				const isSameWeek = d.weekKey === weekKey;
				const isSameHour = d.hourKey === hourKey;
				tx.update(entryRef, {
					displayName: String(params.senderName || d.displayName || "Alpha Gifter").slice(0, 128),
					avatar: sanitizeAvatarString(params.senderAvatar || d.avatar || "").slice(0, 2048),
					weekKey,
					hourKey,
					sentGiftCoins: Number(d.sentGiftCoins || 0) + giftCoins,
					sentGiftsCount: Number(d.sentGiftsCount || 0) + 1,
					weeklySentGiftCoins: (isSameWeek ? Number(d.weeklySentGiftCoins || 0) : 0) + giftCoins,
					weeklySentGiftsCount: (isSameWeek ? Number(d.weeklySentGiftsCount || 0) : 0) + 1,
					hourlySentGiftCoins: (isSameHour ? Number(d.hourlySentGiftCoins || 0) : 0) + giftCoins,
					hourlySentGiftsCount: (isSameHour ? Number(d.hourlySentGiftsCount || 0) : 0) + 1,
					updatedAt: nowIso,
					updatedAtMs: nowMs
				});
			} else tx.set(entryRef, {
				uid: senderId,
				uniqueId: `AM_${senderId.slice(0, 6).toUpperCase()}`,
				displayName: String(params.senderName || "Alpha Gifter").slice(0, 128),
				username: "alpha_gifter",
				avatar: sanitizeAvatarString(params.senderAvatar || "").slice(0, 2048),
				countryFlag: "🇵🇰",
				level: 1,
				vipTier: 0,
				monthKey,
				weekKey,
				hourKey,
				receivedGiftCoins: 0,
				receivedDiamonds: 0,
				giftsCount: 0,
				timeSpentMinutes: 0,
				score: 0,
				weeklyGiftCoins: 0,
				weeklyDiamonds: 0,
				weeklyGiftsCount: 0,
				weeklyTimeSpentMinutes: 0,
				weeklyScore: 0,
				hourlyGiftCoins: 0,
				hourlyDiamonds: 0,
				hourlyGiftsCount: 0,
				sentGiftCoins: giftCoins,
				sentGiftsCount: 1,
				weeklySentGiftCoins: giftCoins,
				weeklySentGiftsCount: 1,
				hourlySentGiftCoins: giftCoins,
				hourlySentGiftsCount: 1,
				isRealUser: true,
				updatedAt: nowIso,
				updatedAtMs: nowMs
			});
		});
	} catch (error) {
		handleBackgroundWriteError(error, OperationType.WRITE, path);
	}
}
async function syncUserTimeSpentToLeaderboard(user, deltaMinutes) {
	const uid = auth.currentUser?.uid;
	if (!uid || !VALID_ID_RE.test(uid) || isFirestoreQuotaExceeded()) return;
	const addMins = Math.max(0, Math.round(Number(deltaMinutes) || 0));
	const monthKey = getCurrentMonthKey();
	const weekKey = getCurrentWeekKey();
	const nowMs = Date.now();
	const nowIso = new Date(nowMs).toISOString();
	const entryRef = doc(db, "leaderboardMonths", monthKey, "entries", uid);
	const path = `leaderboardMonths/${monthKey}/entries/${uid}`;
	try {
		await runTransaction(db, async (tx) => {
			const snap = await tx.get(entryRef);
			if (snap.exists()) {
				const d = snap.data();
				const isSameWeek = d.weekKey === weekKey;
				const coins = Number(d.receivedGiftCoins || 0);
				const diamonds = Number(d.receivedDiamonds || 0);
				const giftsCount = Number(d.giftsCount || 0);
				const nextMins = Math.min(5e4, Number(d.timeSpentMinutes || 0) + addMins);
				const weeklyCoins = isSameWeek ? Number(d.weeklyGiftCoins || 0) : 0;
				const weeklyDiamonds = isSameWeek ? Number(d.weeklyDiamonds || 0) : 0;
				const weeklyCount = isSameWeek ? Number(d.weeklyGiftsCount || 0) : 0;
				const nextWeeklyMins = Math.min(11e3, (isSameWeek ? Number(d.weeklyTimeSpentMinutes || 0) : 0) + addMins);
				tx.update(entryRef, {
					uniqueId: String(user.uniqueId || d.uniqueId || "AM_000001").slice(0, 64),
					displayName: String(user.displayName || d.displayName || "Alpha User").slice(0, 128),
					username: String(user.username || d.username || "alpha").slice(0, 64),
					avatar: sanitizeAvatarString(user.avatar || d.avatar || "").slice(0, 2048),
					countryFlag: String(user.countryFlag || d.countryFlag || "🇵🇰").slice(0, 16),
					level: Math.max(1, Number(user.level || d.level || 1)),
					vipTier: Math.max(0, Number(user.vipTier || d.vipTier || 0)),
					weekKey,
					receivedGiftCoins: coins,
					receivedDiamonds: diamonds,
					giftsCount,
					timeSpentMinutes: nextMins,
					score: computeLeaderboardScore(coins, nextMins),
					weeklyGiftCoins: weeklyCoins,
					weeklyDiamonds,
					weeklyGiftsCount: weeklyCount,
					weeklyTimeSpentMinutes: nextWeeklyMins,
					weeklyScore: computeLeaderboardScore(weeklyCoins, nextWeeklyMins),
					equippedBadgeIds: Array.isArray(user.equippedBadgeIds) ? user.equippedBadgeIds.slice(0, 3) : Array.isArray(d.equippedBadgeIds) ? d.equippedBadgeIds.slice(0, 3) : [],
					isRealUser: true,
					updatedAt: nowIso,
					updatedAtMs: nowMs
				});
			} else {
				const clampedMins = Math.min(5e4, addMins);
				const clampedWeeklyMins = Math.min(11e3, addMins);
				tx.set(entryRef, {
					uid,
					uniqueId: String(user.uniqueId || "AM_000001").slice(0, 64),
					displayName: String(user.displayName || "Alpha User").slice(0, 128),
					username: String(user.username || "alpha").slice(0, 64),
					avatar: sanitizeAvatarString(user.avatar || "").slice(0, 2048),
					countryFlag: String(user.countryFlag || "🇵🇰").slice(0, 16),
					level: Math.max(1, Number(user.level || 1)),
					vipTier: Math.max(0, Number(user.vipTier || 0)),
					monthKey,
					weekKey,
					receivedGiftCoins: 0,
					receivedDiamonds: 0,
					giftsCount: 0,
					timeSpentMinutes: clampedMins,
					score: computeLeaderboardScore(0, clampedMins),
					weeklyGiftCoins: 0,
					weeklyDiamonds: 0,
					weeklyGiftsCount: 0,
					weeklyTimeSpentMinutes: clampedWeeklyMins,
					weeklyScore: computeLeaderboardScore(0, clampedWeeklyMins),
					equippedBadgeIds: Array.isArray(user.equippedBadgeIds) ? user.equippedBadgeIds.slice(0, 3) : [],
					isRealUser: true,
					updatedAt: nowIso,
					updatedAtMs: nowMs
				});
			}
		});
	} catch (error) {
		handleBackgroundWriteError(error, OperationType.WRITE, path);
	}
}
function buildMergedLeaderboardList(options) {
	const { firestoreEntries, localOverrides, currentUser, activeUid, allRealUsers = [], monthKey, currentWeekKey, currentHourKey = getCurrentHourKey(), scope, role = "hosts", metric, isCurrentMonth } = options;
	const byUid = /* @__PURE__ */ new Map();
	if (isCurrentMonth && Array.isArray(allRealUsers)) allRealUsers.forEach((u) => {
		if (!u?.id) return;
		byUid.set(u.id, {
			uid: u.id,
			uniqueId: u.uniqueId || `AM_${u.id.slice(0, 6).toUpperCase()}`,
			displayName: u.displayName || "Alpha User",
			username: u.username || "user",
			avatar: sanitizeAvatarString(u.avatar || ""),
			countryFlag: u.countryFlag || "🇵🇰",
			level: Number(u.level || 0),
			vipTier: Number(u.vipTier || 0),
			monthKey,
			weekKey: currentWeekKey,
			hourKey: currentHourKey,
			receivedGiftCoins: 0,
			receivedDiamonds: Number(u.diamonds || 0),
			giftsCount: 0,
			timeSpentMinutes: 0,
			score: 0,
			weeklyGiftCoins: 0,
			weeklyDiamonds: 0,
			weeklyGiftsCount: 0,
			weeklyTimeSpentMinutes: 0,
			weeklyScore: 0,
			hourlyGiftCoins: 0,
			hourlyDiamonds: 0,
			hourlyGiftsCount: 0,
			sentGiftCoins: Number(u.totalCoinsSpent || 0),
			sentGiftsCount: 0,
			weeklySentGiftCoins: 0,
			weeklySentGiftsCount: 0,
			hourlySentGiftCoins: 0,
			hourlySentGiftsCount: 0,
			equippedBadgeIds: Array.isArray(u.equippedBadgeIds) ? u.equippedBadgeIds.slice(0, 3) : [],
			isRealUser: true,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
			updatedAtMs: 0
		});
	});
	Object.values(localOverrides || {}).forEach((loc) => {
		if (!loc?.uid || loc.uid.startsWith("lb_member_")) return;
		const prev = byUid.get(loc.uid);
		if (!prev) byUid.set(loc.uid, loc);
		else byUid.set(loc.uid, {
			...prev,
			...loc,
			receivedGiftCoins: Math.max(prev.receivedGiftCoins || 0, loc.receivedGiftCoins || 0),
			sentGiftCoins: Math.max(prev.sentGiftCoins || 0, loc.sentGiftCoins || 0),
			timeSpentMinutes: Math.max(prev.timeSpentMinutes || 0, loc.timeSpentMinutes || 0)
		});
	});
	firestoreEntries.forEach((fsItem) => {
		if (!fsItem?.uid) return;
		const prev = byUid.get(fsItem.uid);
		if (!prev) byUid.set(fsItem.uid, {
			...fsItem,
			isRealUser: true
		});
		else {
			const useLocalHigher = (prev.updatedAtMs || 0) > (fsItem.updatedAtMs || 0);
			const giftCoins = useLocalHigher ? Math.max(fsItem.receivedGiftCoins || 0, prev.receivedGiftCoins || 0) : fsItem.receivedGiftCoins || 0;
			const mins = useLocalHigher ? Math.max(fsItem.timeSpentMinutes || 0, prev.timeSpentMinutes || 0) : fsItem.timeSpentMinutes || 0;
			const weeklyGiftCoins = fsItem.weekKey === currentWeekKey ? useLocalHigher ? Math.max(fsItem.weeklyGiftCoins || 0, prev.weeklyGiftCoins || 0) : fsItem.weeklyGiftCoins || 0 : 0;
			const weeklyMins = fsItem.weekKey === currentWeekKey ? useLocalHigher ? Math.max(fsItem.weeklyTimeSpentMinutes || 0, prev.weeklyTimeSpentMinutes || 0) : fsItem.weeklyTimeSpentMinutes || 0 : 0;
			const hourlyGiftCoins = fsItem.hourKey === currentHourKey ? useLocalHigher ? Math.max(fsItem.hourlyGiftCoins || 0, prev.hourlyGiftCoins || 0) : fsItem.hourlyGiftCoins || 0 : prev.hourKey === currentHourKey ? prev.hourlyGiftCoins || 0 : 0;
			const sentGiftCoins = Math.max(fsItem.sentGiftCoins || 0, prev.sentGiftCoins || 0);
			const weeklySentGiftCoins = fsItem.weekKey === currentWeekKey ? useLocalHigher ? Math.max(fsItem.weeklySentGiftCoins || 0, prev.weeklySentGiftCoins || 0) : fsItem.weeklySentGiftCoins || 0 : prev.weekKey === currentWeekKey ? prev.weeklySentGiftCoins || 0 : 0;
			const hourlySentGiftCoins = fsItem.hourKey === currentHourKey ? useLocalHigher ? Math.max(fsItem.hourlySentGiftCoins || 0, prev.hourlySentGiftCoins || 0) : fsItem.hourlySentGiftCoins || 0 : prev.hourKey === currentHourKey ? prev.hourlySentGiftCoins || 0 : 0;
			byUid.set(fsItem.uid, {
				...prev,
				...fsItem,
				receivedGiftCoins: giftCoins,
				timeSpentMinutes: mins,
				score: computeLeaderboardScore(giftCoins, mins),
				weeklyGiftCoins,
				weeklyTimeSpentMinutes: weeklyMins,
				weeklyScore: computeLeaderboardScore(weeklyGiftCoins, weeklyMins),
				hourlyGiftCoins,
				sentGiftCoins,
				weeklySentGiftCoins,
				hourlySentGiftCoins,
				isRealUser: true
			});
		}
	});
	const resolvedMyUid = String(activeUid || currentUser.id || "").trim();
	if (isCurrentMonth && resolvedMyUid) {
		const existingMe = byUid.get(resolvedMyUid);
		if (!existingMe) byUid.set(resolvedMyUid, {
			uid: resolvedMyUid,
			uniqueId: currentUser.uniqueId || "AM_000001",
			displayName: currentUser.displayName || "You",
			username: currentUser.username || "you",
			avatar: sanitizeAvatarString(currentUser.avatar || ""),
			countryFlag: currentUser.countryFlag || "🇵🇰",
			level: Number(currentUser.level || 0),
			vipTier: Number(currentUser.vipTier || 0),
			monthKey,
			weekKey: currentWeekKey,
			hourKey: currentHourKey,
			receivedGiftCoins: 0,
			receivedDiamonds: Number(currentUser.diamonds || 0),
			giftsCount: 0,
			timeSpentMinutes: 0,
			score: 0,
			weeklyGiftCoins: 0,
			weeklyDiamonds: 0,
			weeklyGiftsCount: 0,
			weeklyTimeSpentMinutes: 0,
			weeklyScore: 0,
			hourlyGiftCoins: 0,
			hourlyDiamonds: 0,
			hourlyGiftsCount: 0,
			sentGiftCoins: Number(currentUser.totalCoinsSpent || 0),
			sentGiftsCount: 0,
			weeklySentGiftCoins: 0,
			weeklySentGiftsCount: 0,
			hourlySentGiftCoins: 0,
			hourlySentGiftsCount: 0,
			equippedBadgeIds: Array.isArray(currentUser.equippedBadgeIds) ? currentUser.equippedBadgeIds.slice(0, 3) : [],
			isRealUser: true,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
			updatedAtMs: Date.now()
		});
		else byUid.set(resolvedMyUid, {
			...existingMe,
			displayName: currentUser.displayName || existingMe.displayName,
			avatar: sanitizeAvatarString(currentUser.avatar || existingMe.avatar || ""),
			level: Math.max(Number(currentUser.level || 0), Number(existingMe.level || 0)),
			vipTier: Math.max(Number(currentUser.vipTier || 0), Number(existingMe.vipTier || 0)),
			sentGiftCoins: Math.max(Number(existingMe.sentGiftCoins || 0), Number(currentUser.totalCoinsSpent || 0))
		});
	}
	const rawList = Array.from(byUid.values()).map((entry) => {
		const weeklyActive = !isCurrentMonth || entry.weekKey === currentWeekKey;
		const hourlyActive = !isCurrentMonth || entry.hourKey === currentHourKey;
		let displayGiftsCoins = 0;
		let displayDiamonds = 0;
		let displayTimeMinutes = 0;
		if (role === "gifters") {
			if (scope === "hourly") displayGiftsCoins = hourlyActive ? Number(entry.hourlySentGiftCoins || 0) : 0;
			else if (scope === "weekly") displayGiftsCoins = weeklyActive ? Number(entry.weeklySentGiftCoins || 0) : 0;
			else displayGiftsCoins = Number(entry.sentGiftCoins || 0);
			displayDiamonds = 0;
			displayTimeMinutes = scope === "weekly" ? weeklyActive ? entry.weeklyTimeSpentMinutes : 0 : scope === "hourly" ? 0 : entry.timeSpentMinutes;
		} else if (scope === "hourly") {
			displayGiftsCoins = hourlyActive ? Number(entry.hourlyGiftCoins || 0) : 0;
			displayDiamonds = hourlyActive ? Number(entry.hourlyDiamonds || 0) : 0;
			displayTimeMinutes = 0;
		} else if (scope === "weekly") {
			displayGiftsCoins = weeklyActive ? entry.weeklyGiftCoins : 0;
			displayDiamonds = weeklyActive ? entry.weeklyDiamonds : 0;
			displayTimeMinutes = weeklyActive ? entry.weeklyTimeSpentMinutes : 0;
		} else {
			displayGiftsCoins = entry.receivedGiftCoins;
			displayDiamonds = entry.receivedDiamonds;
			displayTimeMinutes = entry.timeSpentMinutes;
		}
		const displayScore = role === "gifters" || scope === "hourly" ? displayGiftsCoins : computeLeaderboardScore(displayGiftsCoins, displayTimeMinutes);
		return {
			...entry,
			rank: 0,
			displayGiftsCoins,
			displayDiamonds,
			displayTimeMinutes,
			displayScore
		};
	});
	rawList.sort((a, b) => {
		if (role === "gifters" || scope === "hourly" || metric === "gifts") {
			if (b.displayGiftsCoins !== a.displayGiftsCoins) return b.displayGiftsCoins - a.displayGiftsCoins;
		} else if (metric === "time") {
			if (b.displayTimeMinutes !== a.displayTimeMinutes) return b.displayTimeMinutes - a.displayTimeMinutes;
		}
		if (b.displayScore !== a.displayScore) return b.displayScore - a.displayScore;
		if (b.displayGiftsCoins !== a.displayGiftsCoins) return b.displayGiftsCoins - a.displayGiftsCoins;
		if (b.level !== a.level) return b.level - a.level;
		return a.displayName.localeCompare(b.displayName);
	});
	let myRank = null;
	let myEntry = null;
	const ranked = rawList.map((entry, idx) => {
		const withRank = {
			...entry,
			rank: idx + 1
		};
		if (resolvedMyUid && (entry.uid === resolvedMyUid || entry.uid === currentUser.id)) {
			myRank = idx + 1;
			myEntry = withRank;
		}
		return withRank;
	});
	return {
		ranked,
		totalUsers: ranked.length,
		myRank,
		myEntry
	};
}
export { isFirebaseUserVerified as $, transferAgencyCoinsAtomicInFirestore as $t, checkUsernameAvailabilityFirestore as A, sanitizeAvatarString as An, subscribeToAgencyHostMembers as At, fetchLiveStreamFromServer as B, subscribeToLiveStreams as Bt, LIVE_STREAM_STALE_MS as C, parseAdminModerationState as Cn, signInWithGoogle as Ct, adminProcessAccountDeletionRequest as D, resolveUserGreenTickVerified as Dn, submitHostAgencyRequestToFirestore as Dt, adminAllocateAgencyCoinsInFirestore as E, resolveUserBlueTickVerified as En, submitCoinPurchaseOrderFirestore as Et, deleteLiveStreamFromFirestore as F, subscribeToApprovedAgencies as Ft, getCanonicalPartyRoomId as G, subscribeToPublicUserProfile as Gt, findRealUserInFirestore as H, subscribeToMyCoinPurchaseOrders as Ht, deletePartyRoomFromFirestore as I, subscribeToFirestoreQuotaExceeded as It, handleFirestoreError as J, subscribeToUserWalletTransactions as Jt, getUserProfileFromFirestore as K, subscribeToUserNotifications as Kt, exchangeDiamondsToCoinsFirestore as L, subscribeToGiftTransactions as Lt, clearFirestoreQuotaExceeded as M, subscribeToAgencyTransactions as Mt, consumeGoogleRedirectResult as N, subscribeToAllAgencyApplications as Nt, adminReviewAgencyApplicationInFirestore as O, subscribeToUserAdminActionCollections as On, submitPermanentDeletionRequestFirestore as Ot, db as P, subscribeToAllHostAgencyRequests as Pt, isDiscoveryCardExpired as Q, togglePartySeatLockInFirestore as Qt, executeSixtyFortyGiftTransaction as R, subscribeToLiveStreamMessages as Rt, HOST_LEFT_AUTO_CLOSE_MS as S, mergeAndDeduplicateNotifications as Sn, signInWithFirebaseCustomToken as St, PARTY_ROOM_STALE_MS as T, recordAdminModerationAction as Tn, submitAgencyApplicationToFirestore as Tt, functions as U, subscribeToMyHostAgencyRequests as Ut, fetchPartyRoomFromServer as V, subscribeToMyAgencyApplications as Vt, getCanonicalLiveStreamId as W, subscribeToPartyRooms as Wt, hasFirebasePasswordProvider as X, syncPartyRoomToFirestore as Xt, handleSnapshotListenerError as Y, syncLiveStreamToFirestore as Yt, hydrateFirebaseUserOnDefaultAuth as Z, syncUserProfileToFirestore as Zt, pruneExpiredLocalLeaderboardMonths as _, resolveCanonicalAgencyBalance as _n, sendFirestoreNotification as _t, formatDurationMinutes as a, updateUserNotificationPreferencesFirestore as an, linkOrSetUserPassword as at, FIRESTORE_DATABASE_ID as b, formatRemainingTime as bn, serializeFirebaseUserBlob as bt, formatWeekLabel as c, calculateGiftProgression as cn, markFirestoreNotificationRead as ct, getCountdownUntilWeekReset as d, getLevelConfig as dn, recoverAccountLifecycleFirestore as dt, updateApprovedAgencySettingsInFirestore as en, isFirestoreQuotaExceeded as et, getCurrentHourKey as f, getLevelProgressStats as fn, recoverFirestoreNetwork as ft, loadLocalLeaderboardOverrides as g, buildIdempotentTxId as gn, reviewHostAgencyRequestInFirestore as gt, getPreviousMonthKey as h, getTierGroupForLevel as hn, resendVerificationEmail as ht, fetchMonthlyLeaderboardOnce as i, updatePartyRoomSeat as in, leaveLiveStreamViewer as it, clearDefaultAuthCurrentUser as j, subscribeToAgencyOwnerHostRequests as jt, auth as k, compressImage as kn, subscribeToAccountDeletionRequests as kt, getCountdownUntilHourReset as l, formatCoinsCompact as ln, notifyFirestoreQuotaExceeded as lt, getCurrentWeekKey as m, getNextVipUnlockInfo as mn, reloadCurrentFirebaseUser as mt, applyLocalLeaderboardTime as n, updatePartyRoomFields as nn, isLegacyErrorCardId as nt, formatHourLabel as o, ALL_LEVELS_1_TO_100 as on, logoutUser as ot, getCurrentMonthKey as p, getNextLevelConfig as pn, registerWithEmail as pt, handleBackgroundWriteError as q, subscribeToUserProfile as qt, buildMergedLeaderboardList as r, updatePartyRoomHeartbeat as rn, joinLiveStreamViewer as rt, formatMonthLabel as s, LEVEL_TIER_GROUPS as sn, markAllFirestoreNotificationsRead as st, applyLocalLeaderboardGift as t, updateLiveStreamFields as tn, isFirestoreQuotaExceededError as tt, getCountdownUntilMonthReset as u, getEffectiveCoinsSpent as un, purgeStaleHostCardsInFirestore as ut, subscribeToMonthlyLeaderboard as v, buildProfileTransitionNotifications as vn, sendLiveStreamMessage as vt, OperationType as w, parseFirestoreTimestampMs as wn, submitAccountDeactivationFirestore as wt, FIRESTORE_PROJECT_ID as x, markAdminActionItemRead as xn, signInWithEmail as xt, syncUserTimeSpentToLeaderboard as y, formatAdminDateTime as yn, sendPasswordReset as yt, fetchBroadcastRecipientIds as z, subscribeToLiveStreamViewers as zt };

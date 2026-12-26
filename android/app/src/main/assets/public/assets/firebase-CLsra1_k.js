const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/leaderboardService-CyyMmNuC.js","assets/rolldown-runtime-DQp2zzRu.js","assets/vendor-firebase-UUq_qwwi.js"])))=>i.map(i=>d[i]);
import { A as linkWithCredential, At as increment, Ct as writeBatch, D as indexedDBLocalPersistence, Dt as doc, Et as collection, Ft as getApps, G as signInWithEmailAndPassword, I as reload, It as initializeApp, J as signInWithPopup, Mt as serverTimestamp, Nt as deleteApp, O as initializeAuth, Pt as getApp, Q as updateCurrentUser, R as sendEmailVerification, St as where, T as getRedirectResult, U as signInWithCredential, W as signInWithCustomToken, X as signOut, Y as signInWithRedirect, _t as query, a as getFunctions, at as deleteDoc, b as createUserWithEmailAndPassword, ct as getDocFromServer, dt as memoryLocalCache, et as updatePassword, ft as onSnapshot, g as browserLocalPersistence, gt as persistentSingleTabManager, ht as persistentMultipleTabManager, it as addDoc, jt as initializeFirestore, kt as getFirestore, lt as getDocs, mt as persistentLocalCache, ot as getDoc, pt as orderBy, s as EmailAuthProvider, st as getDocFromCache, u as GoogleAuthProvider, ut as limit, vt as runTransaction, w as getAuth, xt as updateDoc, yt as setDoc, z as sendPasswordResetEmail } from "./vendor-firebase-UUq_qwwi.js";
import { a as FirebaseAuthentication, l as registerPlugin, o as __vitePreload, s as Capacitor } from "./vendor-capacitor-D47W6Yzz.js";
import { a as isValidAvatarUrl, s as sanitizeStoredAvatarUrl, t as DEFAULT_AVATAR_URL } from "./imageHd-D9_FUHqa.js";
import { i as calculateGiftProgression } from "./levelData-BFCis1NE.js";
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
* Validates and guards avatar URLs before Firestore writes.
* Rejects truncated/corrupt data URIs and oversized data URLs (> 60KB)
* without ever slicing a base64 payload in half.
*/
function sanitizeAvatarString(avatarStr, fallback = DEFAULT_AVATAR_URL) {
	if (!avatarStr || typeof avatarStr !== "string") return fallback;
	const trimmed = avatarStr.trim();
	if (!isValidAvatarUrl(trimmed)) return fallback;
	if (trimmed.startsWith("data:") && trimmed.length > 6e4) return fallback;
	return trimmed;
}
// src/services/adminModerationService.ts
var OFFICIAL_ADMIN_EMAIL = "alphamateapp@gmail.com";
var OFFICIAL_ADMIN_EMAILS = /* @__PURE__ */ new Set(["alphamateapp@gmail.com", "faiziromeo102@gmail.com"]);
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
	"greenTick",
	"isAccountVerified",
	"accountVerified",
	"verificationStatus",
	"verificationReason",
	"verificationUpdatedAt",
	"verificationUpdatedBy",
	"verifiedBy",
	"verifiedAt",
	"kycStatus",
	"kycVerified",
	"kycBadgeActive",
	"kycRequestId",
	"kycApprovedAt",
	"kycApprovedBy",
	"kycRejectionReason",
	"totalWithdrawnDiamonds",
	"totalWithdrawnPkr",
	"deviceId",
	"deviceFingerprint",
	"deviceModel",
	"deviceBrand",
	"androidVersion",
	"appVersion",
	"platform",
	"ipAddress",
	"lastIp",
	"lastSeenAt",
	"lastSeenAtMs",
	"lastLoginAt",
	"lastKnownLocation",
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
	return Boolean(email && OFFICIAL_ADMIN_EMAILS.has(email) && auth.currentUser?.emailVerified);
}
/**
* Strips Admin-controlled moderation and verification fields from non-admin client profile updates.
*/
function stripAdminProtectedUserFields(payload, options) {
	if (isOfficialAdminAuthUser()) return payload;
	const cleaned = {};
	for (const [key, value] of Object.entries(payload)) {
		if (ADMIN_PROTECTED_USER_FIELDS.has(key)) {
			if (options?.isNewUserDoc) {
				if ((key === "isVerified" || key === "greenTick" || key === "isAccountVerified") && value === false) cleaned[key] = false;
				else if (key === "kycStatus" && value === "not_verified") cleaned[key] = "not_verified";
			}
			continue;
		}
		if (key === "accountStatus") {
			const s = String(value || "").toLowerCase();
			if (s === "blocked" || s === "banned" || s === "suspended") continue;
			if (options?.isNewUserDoc && s === "active") {
				cleaned[key] = "active";
				continue;
			}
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
* Strict KYC-Only Official Verified Badge resolver.
* A user receives the official Alpha Mate Verified Badge ONLY when their KYC verification
* has been explicitly approved by Super Admin (`kycStatus === 'approved'`).
* Default, registration, email/Google, and legacy/fake verified flags NEVER grant a badge.
*/
function resolveUserKycVerified(rawUser) {
	if (!rawUser || typeof rawUser !== "object") return false;
	if (String(rawUser.kycStatus || "").trim().toLowerCase() !== "approved") return false;
	if (rawUser.kycBadgeActive === false || rawUser.kycVerified === false) return false;
	return true;
}
/**
* Resolves the user's Official Verified Badge strictly from Super Admin-approved KYC status.
*/
function resolveUserBlueTickVerified(rawUser, _fallback = false) {
	return resolveUserKycVerified(rawUser);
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
	const isBrowser = typeof window !== "undefined";
	const isIframe = isEmbeddedIframeContext();
	const baseSettings = {
		...isBrowser ? {
			experimentalForceLongPolling: true,
			experimentalLongPollingOptions: { timeoutSeconds: 10 }
		} : {},
		ignoreUndefinedProperties: true
	};
	if (!isIframe && isBrowser && typeof window.indexedDB !== "undefined") try {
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
		return initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] });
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
function isAuthNetworkError(error) {
	if (!error) return false;
	const code = String(error?.code || "").toLowerCase();
	const message = String(error instanceof Error ? error.message : error).toLowerCase();
	return code === "auth/network-request-failed" || message.includes("auth/network-request-failed") || message.includes("fetching auth token failed") || message.includes("network-request-failed") || message.includes("failed to fetch") || message.includes("load failed") || message.includes("networkerror");
}
function isTransientFirestoreNetworkError(error) {
	if (!error) return false;
	if (isAuthNetworkError(error)) return true;
	const code = String(error?.code || "").toLowerCase();
	const message = String(error instanceof Error ? error.message : error).toLowerCase();
	return code === "unavailable" || code === "deadline-exceeded" || code === "aborted" || code === "cancelled" || message.includes("timed out") || message.includes("deadline-exceeded") || message.includes("the client is offline") || message.includes("could not reach cloud firestore backend") || message.includes("unavailable") || message.includes("network error") || message.includes("failed to get document because the client is offline") || message.includes("target id already exists");
}
var inflightAuthTokenRefreshes = /* @__PURE__ */ new Map();
var lastValidAuthTokenAtByUid = /* @__PURE__ */ new Map();
/**
* Deduplicated, retry-safe Firebase Auth ID token readiness helper.
* Prevents multiple startup listeners (testConnection, AppContext, giftCatalog, rtcEngineManager)
* from simultaneously hitting Firestore while an expired token is failing with
* `auth/network-request-failed`.
*/
async function ensureFreshFirebaseAuthToken(user, options) {
	if (!user) return null;
	if (typeof navigator !== "undefined" && navigator.onLine === false) return null;
	const uid = user.uid;
	const forceRefresh = Boolean(options?.forceRefresh);
	const maxAttempts = Math.max(1, Math.min(4, options?.maxAttempts ?? 3));
	if (!forceRefresh) {
		const inflight = inflightAuthTokenRefreshes.get(uid);
		if (inflight) return inflight;
	}
	const task = (async () => {
		for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
			if (typeof navigator !== "undefined" && navigator.onLine === false) return null;
			try {
				const token = await withFirestoreTimeout(user.getIdToken(forceRefresh && attempt === 1), 8e3, "Firebase Auth token check");
				if (token) {
					lastValidAuthTokenAtByUid.set(uid, Date.now());
					return token;
				}
				return null;
			} catch (err) {
				const retryable = isAuthNetworkError(err) || isTransientFirestoreNetworkError(err);
				if (!retryable || attempt >= maxAttempts) {
					if (retryable) console.warn(`[FirebaseAuth] Transient token refresh network delay for ${uid} (attempt ${attempt}/${maxAttempts}); deferring Firestore sync until network recovers.`);
					return null;
				}
				const delayMs = attempt === 1 ? 650 : 1500;
				await new Promise((resolve) => setTimeout(resolve, delayMs));
			}
		}
		return null;
	})().finally(() => {
		if (inflightAuthTokenRefreshes.get(uid) === task) inflightAuthTokenRefreshes.delete(uid);
	});
	if (!forceRefresh) inflightAuthTokenRefreshes.set(uid, task);
	return task;
}
/**
* Detects Firestore optimistic-concurrency / transaction contention errors
* (e.g. Enterprise Edition "the stored version does not match the required base version"
* or "aborted" when concurrent writers update the same partyRooms/{roomId} doc).
*/
function isFirestoreContentionError(error) {
	const code = String(error?.code || "").toLowerCase();
	const message = String(error?.message || error || "").toLowerCase();
	if (message.includes("stored version does not match") || message.includes("required base version") || message.includes("too much contention") || message.includes("transaction lock timeout") || message.includes("contention on these documents")) return true;
	return code === "aborted" || code === "firestore/aborted" || (code === "failed-precondition" || code === "firestore/failed-precondition") && (message.includes("version") || message.includes("base") || message.includes("contention"));
}
var serializedTxQueue = /* @__PURE__ */ new Map();
var activeSerializedTxCount = /* @__PURE__ */ new Map();
/**
* Serializes concurrent Firestore transactions targeting the same document key on this client
* and automatically retries with jittered backoff on Firestore Enterprise Edition optimistic
* concurrency errors ("the stored version does not match the required base version" / aborted).
*/
async function runSerializedTransactionWithRetry(queueKey, txFn, maxAttempts = 10) {
	const prev = serializedTxQueue.get(queueKey) || Promise.resolve();
	let releaseQueue;
	const currentGate = new Promise((resolve) => {
		releaseQueue = resolve;
	});
	const chained = prev.catch(() => {}).then(() => currentGate);
	serializedTxQueue.set(queueKey, chained);
	await prev.catch(() => {});
	activeSerializedTxCount.set(queueKey, (activeSerializedTxCount.get(queueKey) || 0) + 1);
	try {
		let lastError;
		for (let attempt = 1; attempt <= maxAttempts; attempt += 1) try {
			return await runTransaction(db, txFn);
		} catch (err) {
			lastError = err;
			if (!(isFirestoreContentionError(err) || isTransientFirestoreNetworkError(err)) || attempt >= maxAttempts) throw err;
			const baseDelayMs = Math.min(1100, 90 * Math.pow(1.85, attempt - 1));
			const jitterMs = Math.floor(Math.random() * 85);
			await new Promise((resolve) => setTimeout(resolve, Math.round(baseDelayMs + jitterMs)));
		}
		throw lastError;
	} finally {
		const nextCount = (activeSerializedTxCount.get(queueKey) || 1) - 1;
		if (nextCount <= 0) activeSerializedTxCount.delete(queueKey);
		else activeSerializedTxCount.set(queueKey, nextCount);
		releaseQueue();
		if (serializedTxQueue.get(queueKey) === chained) serializedTxQueue.delete(queueKey);
	}
}
async function runPartyRoomTransactionWithRetry(roomId, txFn, maxAttempts = 10) {
	return runSerializedTransactionWithRetry(`party_room_${roomId}`, txFn, maxAttempts);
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
	if (isFirestoreContentionError(error)) {
		const msg = error instanceof Error ? error.message : String(error);
		console.warn(`Firestore concurrent write contention (${path || "unknown"}): ${msg}`);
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
async function verifyFirestoreRestReachability() {
	if (typeof fetch !== "function" || !FIRESTORE_PROJECT_ID || !FIRESTORE_DATABASE_ID) return false;
	const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
	const timer = setTimeout(() => controller?.abort(), 5e3);
	try {
		const endpoint = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(FIRESTORE_PROJECT_ID)}/databases/${encodeURIComponent(FIRESTORE_DATABASE_ID)}/documents/test/connection` + (firebase_applet_config_default.apiKey ? `?key=${encodeURIComponent(firebase_applet_config_default.apiKey)}` : "");
		const res = await fetch(endpoint, {
			method: "GET",
			cache: "no-store",
			signal: controller?.signal
		});
		return res.status === 200 || res.status === 404 || res.status === 403;
	} catch {
		return false;
	} finally {
		clearTimeout(timer);
	}
}
async function testConnection() {
	if (typeof navigator !== "undefined" && navigator.onLine === false) return false;
	if (auth.currentUser) {
		if (!await ensureFreshFirebaseAuthToken(auth.currentUser, { maxAttempts: 2 })) return false;
	}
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
		const isAuthNetErr = isAuthNetworkError(error);
		if ((isAuthNetErr || message.includes("the client is offline") || message.includes("timed out") || message.includes("unavailable")) && attempt === 1) {
			await new Promise((resolve) => setTimeout(resolve, 2500));
			if (auth.currentUser) {
				if (!await ensureFreshFirebaseAuthToken(auth.currentUser, { maxAttempts: 2 })) return false;
			}
			continue;
		}
		if (isAuthNetErr) console.warn("Firestore connection check deferred during transient auth token network delay; sync will resume automatically once online.");
		else if (message.includes("the client is offline")) {
			if (await verifyFirestoreRestReachability()) console.warn("Firestore WatchStream experienced a transient delay; configuration is valid and network sync will resume automatically.");
			else if (typeof navigator === "undefined" || navigator.onLine !== false) console.error("Please check your Firebase configuration: client is offline.");
		} else console.log("Firestore initialized:", message);
		return false;
	}
	return false;
}
if (typeof window !== "undefined") {
	let bootConnectionVerified = false;
	let bootConnectionInFlight = false;
	let bootRetryTimer = null;
	const scheduleBootRetry = () => {
		if (bootConnectionVerified || bootRetryTimer) return;
		bootRetryTimer = setTimeout(() => {
			bootRetryTimer = null;
			runBootConnectionTest();
		}, 1e4);
	};
	const runBootConnectionTest = () => {
		if (bootConnectionVerified || bootConnectionInFlight) return;
		if (typeof navigator !== "undefined" && navigator.onLine === false) return;
		if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
		bootConnectionInFlight = true;
		testConnection().then((ok) => {
			if (ok) {
				bootConnectionVerified = true;
				if (bootRetryTimer) {
					clearTimeout(bootRetryTimer);
					bootRetryTimer = null;
				}
			} else if (typeof navigator === "undefined" || navigator.onLine !== false) scheduleBootRetry();
		}).catch(() => {
			scheduleBootRetry();
		}).finally(() => {
			bootConnectionInFlight = false;
		});
	};
	(typeof auth?.authStateReady === "function" ? Promise.race([auth.authStateReady().catch(() => {}), new Promise((resolve) => setTimeout(resolve, 2500))]) : new Promise((resolve) => setTimeout(resolve, 400))).then(() => {
		runBootConnectionTest();
	});
	window.addEventListener("online", () => {
		if (!bootConnectionVerified) {
			if (bootRetryTimer) {
				clearTimeout(bootRetryTimer);
				bootRetryTimer = null;
			}
			runBootConnectionTest();
		}
	});
	if (typeof document !== "undefined") document.addEventListener("visibilitychange", () => {
		if (document.visibilityState === "visible" && navigator.onLine !== false) {
			if (!bootConnectionVerified) runBootConnectionTest();
		}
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
	return code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request" || code === "auth/user-cancelled" || msg.includes("popup-closed-by-user") || msg.includes("cancelled-popup-request") || msg.includes("cancel") || code.includes("cancel") || code === "16" || code === "12501";
}
var activeGoogleSignInPromise = null;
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
	if (activeGoogleSignInPromise) return activeGoogleSignInPromise;
	const runSignIn = async () => {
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
			if (isGoogleSignInCancelledError(error)) return null;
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
	};
	activeGoogleSignInPromise = runSignIn().finally(() => {
		activeGoogleSignInPromise = null;
	});
	return activeGoogleSignInPromise;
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
	if (!userData?.id) return false;
	if (options?.background && isFirestoreQuotaExceeded()) return false;
	const path = `users/${userData.id}`;
	const maxAttempts = Math.max(1, Math.min(4, options?.retries ?? (options?.isNewUserDoc ? 3 : 2)));
	const nowIso = (/* @__PURE__ */ new Date()).toISOString();
	const nowMs = Date.now();
	const { password: _omitPassword, coverImage, coins, diamonds, heldDiamonds, lastAgencyCreditTxId: _omitAgencyTx, lastGiftCreditTxId: _omitGiftTx, ...restUser } = userData;
	const normalizedEmail = String(userData.email || auth.currentUser?.email || "").trim().toLowerCase();
	const rawProfile = {
		...restUser,
		id: userData.id,
		email: normalizedEmail,
		emailLower: normalizedEmail,
		usernameLower: String(userData.username || "").trim().toLowerCase(),
		displayNameLower: String(userData.displayName || "").trim().toLowerCase(),
		uniqueIdLower: String(userData.uniqueId || "").trim().toLowerCase(),
		avatar: sanitizeAvatarString(userData.avatar),
		updatedAt: nowIso,
		updatedAtMs: nowMs
	};
	if (options?.isNewUserDoc === true) {
		if (!rawProfile.createdAt) rawProfile.createdAt = nowIso;
		if (!rawProfile.createdAtMs) rawProfile.createdAtMs = nowMs;
	}
	if (options?.isNewUserDoc === true || options?.allowWalletWrite === true) {
		if (coins !== void 0) rawProfile.coins = coins;
		if (diamonds !== void 0) rawProfile.diamonds = diamonds;
		if (heldDiamonds !== void 0) rawProfile.heldDiamonds = heldDiamonds;
	}
	if (typeof coverImage === "string" && coverImage.length > 0 && coverImage.length <= 8e4) rawProfile.coverImage = coverImage;
	const sanitizedProfile = stripUndefinedFields(stripAdminProtectedUserFields(rawProfile, { isNewUserDoc: options?.isNewUserDoc }));
	let lastError = null;
	for (let attempt = 1; attempt <= maxAttempts; attempt += 1) try {
		if (auth.currentUser && auth.currentUser.uid === userData.id) await ensureFreshFirebaseAuthToken(auth.currentUser, {
			forceRefresh: attempt > 1,
			maxAttempts: 2
		}).catch(() => null);
		const timeoutMs = options?.isNewUserDoc ? 14e3 : 1e4;
		await withFirestoreTimeout(setDoc(doc(db, "users", userData.id), sanitizedProfile, { merge: true }), timeoutMs, "User profile sync");
		cacheUserProfile(userData.id, {
			...userProfileMemoryCache.get(userData.id)?.data || {},
			...sanitizedProfile
		});
		return true;
	} catch (error) {
		lastError = error;
		if (attempt < maxAttempts && (isTransientFirestoreNetworkError(error) || isAuthNetworkError(error))) {
			await new Promise((resolve) => setTimeout(resolve, attempt * 850));
			continue;
		}
		if (attempt < maxAttempts && isPermissionDeniedError(error) && options?.isNewUserDoc) {
			const ultraSafe = stripUndefinedFields(stripAdminProtectedUserFields(rawProfile, { isNewUserDoc: false }));
			try {
				await withFirestoreTimeout(setDoc(doc(db, "users", userData.id), ultraSafe, { merge: true }), 12e3, "User profile safe retry sync");
				cacheUserProfile(userData.id, {
					...userProfileMemoryCache.get(userData.id)?.data || {},
					...ultraSafe
				});
				return true;
			} catch (fallbackErr) {
				lastError = fallbackErr;
			}
		}
		break;
	}
	if (options?.background) {
		handleBackgroundWriteError(lastError, "write", path);
		return false;
	}
	handleFirestoreError(lastError, "write", path);
	return false;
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
			unsub: () => {},
			retryTimer: null
		};
		const currentEntry = entry;
		let transientRetries = 0;
		const bindSnapshot = () => {
			if (sharedUserDocListeners.get(userId) !== currentEntry) return;
			if (currentEntry.subscribers.size === 0 || !auth.currentUser) return;
			currentEntry.unsub = onSnapshot(doc(db, "users", userId), (snap) => {
				transientRetries = 0;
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
				if (isTransientFirestoreNetworkError(error) && sharedUserDocListeners.get(userId) === currentEntry && currentEntry.subscribers.size > 0 && auth.currentUser && transientRetries < 3) {
					transientRetries += 1;
					const delayMs = 1200 * transientRetries;
					console.warn(`Transient user listener reset for users/${userId}; reattaching in ${delayMs}ms.`);
					currentEntry.retryTimer = setTimeout(() => {
						currentEntry.retryTimer = null;
						bindSnapshot();
					}, delayMs);
					return;
				}
				if (sharedUserDocListeners.get(userId) === currentEntry) sharedUserDocListeners.delete(userId);
				onError(error);
			});
		};
		sharedUserDocListeners.set(userId, currentEntry);
		bindSnapshot();
	}
	let unsubscribed = false;
	return () => {
		if (unsubscribed) return;
		unsubscribed = true;
		const active = sharedUserDocListeners.get(userId);
		if (!active) return;
		active.subscribers.delete(onUpdate);
		if (active.subscribers.size === 0) {
			if (active.retryTimer) {
				clearTimeout(active.retryTimer);
				active.retryTimer = null;
			}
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
			...room.rtcEngine === "agora" || room.rtcEngine === "cloudflare_sfu" || room.rtcEngine === "builtin_webrtc" ? { rtcEngine: room.rtcEngine } : {},
			title: (room.title || "").slice(0, 100),
			category: room.category || "Chat",
			announcement: (room.announcement || "").slice(0, 200),
			activeViewers: parsedViewers,
			isHostPresent: room.isHostPresent !== false,
			level: Number(room.level) || 1,
			totalGiftCoins: Number(room.totalGiftCoins) || 0,
			participantGiftCoins: (() => {
				if (options?.overwrite && (!room.participantGiftCoins || typeof room.participantGiftCoins !== "object")) return {};
				if (room.participantGiftCoins && typeof room.participantGiftCoins === "object") {
					const cleanMap = {};
					for (const [uidKey, val] of Object.entries(room.participantGiftCoins)) {
						const num = Math.max(0, Math.floor(Number(val) || 0));
						if (uidKey && num > 0) cleanMap[String(uidKey).slice(0, 128)] = num;
					}
					return cleanMap;
				}
				return {};
			})(),
			isActive: room.isActive !== false,
			roomStatus: room.isActive !== false ? "ready" : "ended",
			coverImageUrl: typeof room.coverImageUrl === "string" && room.coverImageUrl.startsWith("https://") ? room.coverImageUrl : "",
			backgroundTheme: room.backgroundTheme || "moon_express",
			customBackgroundUrl: typeof room.customBackgroundUrl === "string" && (room.customBackgroundUrl.startsWith("https://") || room.customBackgroundUrl.startsWith("/uploads/party-backgrounds/")) ? room.customBackgroundUrl.slice(0, 2048) : "",
			...typeof room.backgroundUpdatedAtMs === "number" && Number.isFinite(room.backgroundUpdatedAtMs) ? { backgroundUpdatedAtMs: room.backgroundUpdatedAtMs } : { backgroundUpdatedAtMs: Date.now() },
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
			isPrivate: Boolean(room.isPrivate),
			...typeof room.passwordVersion === "number" && Number.isFinite(room.passwordVersion) ? { passwordVersion: Math.max(0, Math.floor(room.passwordVersion)) } : {},
			...typeof room.allSeatsLocked === "boolean" ? { allSeatsLocked: room.allSeatsLocked } : {},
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
				...typeof room.host?.vipFrame === "string" && room.host.vipFrame ? { vipFrame: room.host.vipFrame } : {},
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
					...typeof s.user.vipFrame === "string" && s.user.vipFrame ? { vipFrame: s.user.vipFrame } : {},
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
	const safeFields = { ...fields };
	delete safeFields.password;
	delete safeFields.roomPassword;
	delete safeFields.passwordHash;
	delete safeFields.passwordSalt;
	if (typeof safeFields.customBackgroundUrl === "string") {
		const trimmedBg = safeFields.customBackgroundUrl.trim();
		safeFields.customBackgroundUrl = trimmedBg === "" || trimmedBg.startsWith("https://") || trimmedBg.startsWith("/uploads/party-backgrounds/") ? trimmedBg.slice(0, 2048) : "";
	}
	if (Object.prototype.hasOwnProperty.call(safeFields, "customBackgroundUrl") || Object.prototype.hasOwnProperty.call(safeFields, "backgroundTheme")) {
		if (typeof safeFields.backgroundUpdatedAtMs !== "number" || !Number.isFinite(safeFields.backgroundUpdatedAtMs)) safeFields.backgroundUpdatedAtMs = Date.now();
	}
	try {
		await updateDoc(doc(db, "partyRooms", roomId), stripUndefinedFields({
			...safeFields,
			...Object.prototype.hasOwnProperty.call(safeFields, "seats") ? { lastSeenAtMs: Date.now() } : {},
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
	if ((activeSerializedTxCount.get(`party_room_${roomId}`) || 0) > 0) return;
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
var PARTY_ROOM_STALE_MS = 9e4;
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
	if ((typeof raw.hostBackgroundGraceUntilMs === "number" && Number.isFinite(raw.hostBackgroundGraceUntilMs) ? raw.hostBackgroundGraceUntilMs : 0) > now) return false;
	const isContinuityRoom = raw.ownerAway === true && autoCloseAtMs === null && (Boolean(raw.actingHostId) || Number(raw.activeViewers || 0) > 0);
	const hostLeftAtMs = typeof raw.hostLeftAtMs === "number" && Number.isFinite(raw.hostLeftAtMs) && raw.hostLeftAtMs > 0 ? raw.hostLeftAtMs : null;
	if (raw.isHostPresent === false && !isContinuityRoom) {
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
	if (now - clientTs > staleMs + 2e4) return true;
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
			if (!id || isLegacyErrorCardId(id) || !hostId || raw?.isActive !== true || raw?.roomStatus === "ended" || isDiscoveryCardExpired(raw, 9e4, now)) {
				const veryStale = isDiscoveryCardExpired(raw, PARTY_ROOM_STALE_MS * 2.5, now);
				if (myUid && hostId === myUid && !isFirestoreQuotaExceeded() && (isLegacyErrorCardId(id) || raw?.isActive !== true || raw?.roomStatus === "ended" || veryStale)) deleteDoc(doc(db, "partyRooms", id)).catch(() => {});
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
* Normalize a party room's seats array cleanly by seatIndex, ensuring:
* - No duplicate seatIndex entries
* - No user occupies two seats simultaneously (preserves first valid seatIndex)
* - Every normal seat slot 0..(totalCapacity-1) exists at its exact seatIndex
*/
function normalizePartySeatsPreservingPositions(rawSeats, totalCapacity) {
	const byIndex = /* @__PURE__ */ new Map();
	const seenUserIds = /* @__PURE__ */ new Set();
	if (Array.isArray(rawSeats)) for (const raw of rawSeats) {
		const idx = Number(raw?.seatIndex);
		if (!Number.isFinite(idx) || idx < 0) continue;
		if (byIndex.has(idx)) continue;
		let cleanUser = null;
		const rawUser = raw?.user;
		if (rawUser && typeof rawUser === "object" && typeof rawUser.id === "string" && rawUser.id.trim()) {
			const uid = rawUser.id.trim();
			if (!seenUserIds.has(uid)) {
				seenUserIds.add(uid);
				cleanUser = {
					id: uid,
					uniqueId: String(rawUser.uniqueId || uid),
					username: String(rawUser.username || rawUser.displayName || "guest"),
					displayName: String(rawUser.displayName || rawUser.username || "Guest"),
					avatar: sanitizeAvatarString(rawUser.avatar),
					level: Math.max(0, Number(rawUser.level ?? 0) || 0),
					vipTier: Math.max(0, Number(rawUser.vipTier ?? 0) || 0),
					isVerified: Boolean(rawUser.isVerified),
					...typeof rawUser.vipFrame === "string" && rawUser.vipFrame ? { vipFrame: rawUser.vipFrame } : {}
				};
			}
		}
		byIndex.set(idx, {
			seatIndex: idx,
			user: cleanUser,
			isMuted: Boolean(cleanUser ? raw?.isMuted : false),
			isHostMuted: Boolean(cleanUser ? raw?.isHostMuted : false),
			isLocked: Boolean(raw?.isLocked),
			...raw?.isVipGuest || idx === 100 ? { isVipGuest: true } : {},
			isSpeaking: Boolean(cleanUser && !raw?.isMuted && !raw?.isHostMuted && raw?.isSpeaking),
			receivedCoins: Math.max(0, Math.floor(Number(raw?.receivedCoins) || 0))
		});
	}
	for (let idx = 0; idx < totalCapacity; idx++) if (!byIndex.has(idx)) byIndex.set(idx, {
		seatIndex: idx,
		user: null,
		isMuted: false,
		isHostMuted: false,
		isLocked: false,
		isSpeaking: false,
		receivedCoins: 0
	});
	return Array.from(byIndex.values()).sort((a, b) => Number(a.seatIndex) - Number(b.seatIndex)).slice(0, 20);
}
var partySeatSyncPublisher = null;
function registerPartySeatSyncPublisher(publisher) {
	partySeatSyncPublisher = publisher;
}
/**
* Atomically claim or release a party seat.
* A user may occupy only one guest seat in a room. The host seat is never claimable.
* Firestore transaction prevents two clients from successfully claiming the same seat or shifting other guests.
*/
async function updatePartyRoomSeat(roomId, seatIndex, user, currentUserId, initialMuted = true, options) {
	if (!roomId || !auth.currentUser?.uid) return {
		success: false,
		reason: "AUTH_REQUIRED"
	};
	const roomRef = doc(db, "partyRooms", roomId);
	const effectiveUserId = user?.id || currentUserId || auth.currentUser.uid;
	try {
		return await runPartyRoomTransactionWithRetry(roomId, async (transaction) => {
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
			let seats = normalizePartySeatsPreservingPositions(room.seats || [], totalCapacity);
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
				seats.sort((a, b) => Number(a.seatIndex) - Number(b.seatIndex));
				target = seats.findIndex((seat) => Number(seat.seatIndex) === seatIndex);
			}
			const targetSeat = seats[target];
			const roomParticipantCoins = room.participantGiftCoins && typeof room.participantGiftCoins === "object" ? { ...room.participantGiftCoins } : {};
			if (!user) seats = seats.map((s) => {
				if (Number(s.seatIndex) === seatIndex && s.user?.id === effectiveUserId || s.user && s.user.id === effectiveUserId) return {
					...s,
					user: null,
					isSpeaking: false,
					isMuted: false,
					isHostMuted: false,
					receivedCoins: 0
				};
				return s;
			});
			else {
				const allowVipUnlock = seatIndex === 100 && Boolean(options?.allowVipInvite);
				if (targetSeat.isLocked && !allowVipUnlock) return {
					success: false,
					reason: "SEAT_LOCKED"
				};
				if (targetSeat.user && targetSeat.user.id !== user.id) return {
					success: false,
					reason: "SEAT_OCCUPIED"
				};
				let carriedCoins = Math.max(0, Math.floor(Number(roomParticipantCoins[user.id]) || 0));
				seats = seats.map((s) => {
					if (s.user && s.user.id === user.id && Number(s.seatIndex) !== seatIndex) {
						const seatCoins = Math.max(0, Math.floor(Number(s.receivedCoins) || 0));
						if (seatCoins > carriedCoins) carriedCoins = seatCoins;
						return {
							...s,
							user: null,
							isSpeaking: false,
							isMuted: false,
							isHostMuted: false,
							receivedCoins: 0
						};
					}
					return s;
				});
				if (carriedCoins > 0) roomParticipantCoins[user.id] = carriedCoins;
				const rawDisplayName = String(user.displayName || "").trim();
				const rawUsername = String(user.username || "").trim();
				const resolvedSeatName = rawDisplayName && rawDisplayName !== "U" && rawDisplayName.toLowerCase() !== "user" ? rawDisplayName : rawUsername && rawUsername !== "U" && rawUsername.toLowerCase() !== "user" ? rawUsername : rawDisplayName || rawUsername || "Guest";
				seats[target] = {
					...targetSeat,
					seatIndex,
					...allowVipUnlock ? {
						isLocked: false,
						isVipGuest: true
					} : {},
					user: {
						id: user.id,
						uniqueId: user.uniqueId || user.id,
						username: rawUsername || resolvedSeatName,
						displayName: resolvedSeatName,
						avatar: sanitizeAvatarString(user.avatar),
						level: Number(user.level ?? 0),
						vipTier: Number(user.vipTier ?? 0),
						...typeof user.vipFrame === "string" && user.vipFrame ? { vipFrame: user.vipFrame } : {},
						isVerified: !!user.isVerified
					},
					isSpeaking: false,
					isMuted: Boolean(initialMuted || targetSeat.isHostMuted),
					receivedCoins: carriedCoins
				};
			}
			const nextSeatVersion = (Number(room.seatVersion) || 0) + 1;
			transaction.update(roomRef, {
				seats,
				seatVersion: nextSeatVersion,
				...Object.keys(roomParticipantCoins).length > 0 ? { participantGiftCoins: roomParticipantCoins } : {},
				lastSeenAtMs: Date.now(),
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			});
			return {
				success: true,
				seats,
				seatVersion: nextSeatVersion
			};
		}).then((result) => {
			if (result.success && result.seats && typeof result.seatVersion === "number" && partySeatSyncPublisher) partySeatSyncPublisher(roomId, result.seats, result.seatVersion);
			return result;
		});
	} catch (error) {
		if (isFirestoreContentionError(error) || isTransientFirestoreNetworkError(error)) {
			console.warn(`[PartySeats] Seat update busy after retries (${roomId}):`, error);
			return {
				success: false,
				reason: "SEAT_BUSY_RETRY"
			};
		}
		handleFirestoreError(error, "write", `partyRooms/${roomId}/seats`);
		return {
			success: false,
			reason: "FIRESTORE_ERROR"
		};
	}
}
/**
* Atomically mutate party room seats inside a Firestore transaction.
* Guarantees concurrent joins/leaves/mutes/gifts never clobber or shift other guests' seat positions.
*/
async function mutatePartySeatsAtomic(roomId, mutator) {
	if (!roomId || !auth.currentUser?.uid) return { success: false };
	const roomRef = doc(db, "partyRooms", roomId);
	try {
		const result = await runPartyRoomTransactionWithRetry(roomId, async (transaction) => {
			const snapshot = await transaction.get(roomRef);
			if (!snapshot.exists()) return { success: false };
			const room = snapshot.data();
			const totalCapacity = room.level === 4 ? 16 : room.level === 3 ? 12 : room.level === 1 ? 4 : 8;
			const normalizedSeats = normalizePartySeatsPreservingPositions(room.seats || [], totalCapacity);
			const outcome = mutator(normalizedSeats, room);
			if (!outcome) return { success: false };
			const finalSeatsRaw = normalizePartySeatsPreservingPositions(outcome.seats, totalCapacity);
			const roomCoinsMap = room.participantGiftCoins && typeof room.participantGiftCoins === "object" ? { ...room.participantGiftCoins } : {};
			for (const prevSeat of normalizedSeats) {
				const prevUid = prevSeat?.user?.id;
				const prevCoins = Math.max(0, Math.floor(Number(prevSeat?.receivedCoins) || 0));
				if (prevUid && prevCoins > (roomCoinsMap[prevUid] || 0)) roomCoinsMap[prevUid] = prevCoins;
			}
			const finalSeats = finalSeatsRaw.map((s) => {
				if (!s?.user?.id) return {
					...s,
					receivedCoins: 0
				};
				const restored = Math.max(Math.max(0, Math.floor(Number(s.receivedCoins) || 0)), Math.max(0, Math.floor(Number(roomCoinsMap[s.user.id]) || 0)));
				if (restored > 0) roomCoinsMap[s.user.id] = restored;
				return {
					...s,
					receivedCoins: restored
				};
			});
			const nextSeatVersion = (Number(room.seatVersion) || 0) + 1;
			transaction.update(roomRef, {
				...outcome.extraFields || {},
				seats: finalSeats,
				seatVersion: nextSeatVersion,
				...Object.keys(roomCoinsMap).length > 0 ? { participantGiftCoins: roomCoinsMap } : {},
				lastSeenAtMs: Date.now(),
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			});
			return {
				success: true,
				seats: finalSeats,
				seatVersion: nextSeatVersion
			};
		});
		if (result.success && result.seats && typeof result.seatVersion === "number" && partySeatSyncPublisher) partySeatSyncPublisher(roomId, result.seats, result.seatVersion);
		return result;
	} catch (error) {
		console.warn("[PartySeats] Atomic seat mutation failed:", error);
		return { success: false };
	}
}
/**
* Atomically update mute flags on a single seated user without touching any other guest's seat.
*/
async function updatePartySeatMuteAtomic(roomId, seatIndex, targetUserId, isMuted, isHostMuted) {
	return mutatePartySeatsAtomic(roomId, (seats) => {
		let changed = false;
		const nextSeats = seats.map((s) => {
			if (!(targetUserId ? s.user?.id === targetUserId : Number(s.seatIndex) === Number(seatIndex))) return s;
			changed = true;
			return {
				...s,
				isMuted,
				...typeof isHostMuted === "boolean" ? { isHostMuted } : {},
				isSpeaking: isMuted ? false : s.isSpeaking
			};
		});
		return changed ? { seats: nextSeats } : null;
	});
}
/**
* Atomically vacate any seat held by a confirmed disconnected user without touching other guests.
* Their accumulated room session coins remain preserved in room.participantGiftCoins[uid].
*/
async function releaseDisconnectedPartyUserSeatAtomic(roomId, targetUserId) {
	if (!roomId || !targetUserId) return { success: false };
	return mutatePartySeatsAtomic(roomId, (seats) => {
		let changed = false;
		const nextSeats = seats.map((s) => {
			if (s?.user?.id !== targetUserId) return s;
			changed = true;
			return {
				...s,
				user: null,
				isMuted: false,
				isHostMuted: false,
				isSpeaking: false,
				receivedCoins: 0
			};
		});
		return changed ? { seats: nextSeats } : null;
	});
}
/**
* Atomically increment session-scoped gift coins for one or more participants (Host, VIP 1, or seated guests)
* keyed by userId inside partyRooms/{roomId}.participantGiftCoins so coins persist across seat switches,
* reconnects, and leave/rejoin within the same room session, while also syncing seats[].receivedCoins.
*/
async function incrementPartyParticipantCoinsAtomic(roomId, recipientDeltas) {
	if (!roomId || !auth.currentUser?.uid || !Array.isArray(recipientDeltas) || recipientDeltas.length === 0) return { success: false };
	const cleanDeltas = /* @__PURE__ */ new Map();
	for (const item of recipientDeltas) {
		const uid = String(item?.userId || "").trim();
		const delta = Math.floor(Number(item?.deltaCoins) || 0);
		if (!uid || delta <= 0) continue;
		cleanDeltas.set(uid, (cleanDeltas.get(uid) || 0) + delta);
	}
	if (cleanDeltas.size === 0) return { success: false };
	const roomRef = doc(db, "partyRooms", roomId);
	try {
		const result = await runPartyRoomTransactionWithRetry(roomId, async (transaction) => {
			const snapshot = await transaction.get(roomRef);
			if (!snapshot.exists()) return { success: false };
			const room = snapshot.data();
			const totalCapacity = room.level === 4 ? 16 : room.level === 3 ? 12 : room.level === 1 ? 4 : 8;
			const normalizedSeats = normalizePartySeatsPreservingPositions(room.seats || [], totalCapacity);
			const nextMap = {};
			if (room.participantGiftCoins && typeof room.participantGiftCoins === "object") for (const [k, v] of Object.entries(room.participantGiftCoins)) {
				const num = Math.max(0, Math.floor(Number(v) || 0));
				if (k && num > 0) nextMap[k] = num;
			}
			for (const s of normalizedSeats) {
				const seatUid = s?.user?.id;
				const seatCoins = Math.max(0, Math.floor(Number(s?.receivedCoins) || 0));
				if (seatUid && seatCoins > (nextMap[seatUid] || 0)) nextMap[seatUid] = seatCoins;
			}
			for (const [uid, delta] of cleanDeltas.entries()) nextMap[uid] = (nextMap[uid] || 0) + delta;
			let seatChanged = false;
			const nextSeats = normalizedSeats.map((s) => {
				const seatUid = s?.user?.id;
				if (!seatUid) return s;
				const authoritativeTotal = nextMap[seatUid] || 0;
				if (Number(s.receivedCoins || 0) !== authoritativeTotal) {
					seatChanged = true;
					return {
						...s,
						receivedCoins: authoritativeTotal
					};
				}
				return s;
			});
			const nextSeatVersion = seatChanged ? (Number(room.seatVersion) || 0) + 1 : Number(room.seatVersion) || 0;
			transaction.update(roomRef, {
				participantGiftCoins: nextMap,
				...seatChanged ? {
					seats: nextSeats,
					seatVersion: nextSeatVersion
				} : {},
				lastSeenAtMs: Date.now(),
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			});
			return {
				success: true,
				participantGiftCoins: nextMap,
				seats: nextSeats,
				seatVersion: nextSeatVersion
			};
		});
		if (result.success && result.seats && typeof result.seatVersion === "number" && result.seatVersion > 0 && partySeatSyncPublisher) partySeatSyncPublisher(roomId, result.seats, result.seatVersion);
		return result;
	} catch (error) {
		console.warn("[PartyCoins] Atomic participant gift coins update failed:", error);
		return { success: false };
	}
}
/**
* Toggle lock state on a specific guest seat (Host / Moderator action)
*/
async function togglePartySeatLockInFirestore(roomId, seatIndex, isLocked) {
	const roomRef = doc(db, "partyRooms", roomId);
	try {
		return await runPartyRoomTransactionWithRetry(roomId, async (transaction) => {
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
/**
* Atomically lock or unlock ALL guest seats in a Party Room (Host-only action).
* Preserves seat indices, VIP seat metadata, and prevents race conflicts with concurrent joins.
*/
async function setAllPartySeatsLockInFirestore(roomId, shouldLock) {
	const uid = auth.currentUser?.uid;
	if (!roomId || !uid) return {
		success: false,
		reason: "AUTH_REQUIRED"
	};
	const roomRef = doc(db, "partyRooms", roomId);
	try {
		return await runPartyRoomTransactionWithRetry(roomId, async (transaction) => {
			const snapshot = await transaction.get(roomRef);
			if (!snapshot.exists()) return {
				success: false,
				reason: "ROOM_NOT_FOUND"
			};
			const room = snapshot.data();
			if (room.host?.id && room.host.id !== uid) return {
				success: false,
				reason: "HOST_ONLY"
			};
			const totalCapacity = room.level === 4 ? 16 : room.level === 3 ? 12 : room.level === 1 ? 4 : 8;
			const existingSeats = Array.isArray(room.seats) ? room.seats.map((s) => ({ ...s })) : [];
			const seatByIndex = /* @__PURE__ */ new Map();
			existingSeats.forEach((s) => {
				const idx = Number(s?.seatIndex);
				if (Number.isFinite(idx)) seatByIndex.set(idx, s);
			});
			const nextSeats = [];
			for (let idx = 0; idx < totalCapacity; idx++) {
				const prev = seatByIndex.get(idx);
				nextSeats.push({
					seatIndex: idx,
					user: shouldLock ? null : prev?.user ?? null,
					isMuted: shouldLock ? false : Boolean(prev?.isMuted),
					isHostMuted: shouldLock ? false : Boolean(prev?.isHostMuted),
					isLocked: shouldLock,
					isSpeaking: shouldLock ? false : Boolean(prev?.isSpeaking),
					receivedCoins: Number(prev?.receivedCoins) || 0
				});
			}
			const prevVip = seatByIndex.get(100);
			if (prevVip) nextSeats.push({
				...prevVip,
				seatIndex: 100,
				isVipGuest: true,
				isLocked: shouldLock,
				...shouldLock ? {
					user: null,
					isSpeaking: false,
					isMuted: false,
					isHostMuted: false
				} : {}
			});
			transaction.update(roomRef, {
				seats: nextSeats,
				allSeatsLocked: shouldLock,
				lastSeenAtMs: Date.now(),
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			});
			return {
				success: true,
				seats: nextSeats
			};
		});
	} catch (error) {
		console.warn("Failed to update bulk seat lock:", error);
		return {
			success: false,
			reason: "FIRESTORE_ERROR"
		};
	}
}
/**
* Fetch Host's permanent Party Room settings (permanent moderators, saved gallery background theme).
* Persists across BROAD close & reopen cycles.
*/
async function getHostPartySettingsFromFirestore(hostUid) {
	if (!hostUid || !FIRESTORE_VALID_ID_RE.test(hostUid) || isFirestoreQuotaExceeded()) return null;
	try {
		const snap = await getDoc(doc(db, "partyHostSettings", hostUid));
		if (!snap.exists()) return null;
		const data = snap.data();
		return {
			hostId: hostUid,
			permanentModeratorIds: Array.isArray(data.permanentModeratorIds) ? Array.from(new Set(data.permanentModeratorIds.filter((id) => typeof id === "string" && id.trim().length > 0 && id !== hostUid).map((id) => id.trim()))).slice(0, 10) : [],
			customBackgroundUrl: typeof data.customBackgroundUrl === "string" ? data.customBackgroundUrl : "",
			backgroundTheme: typeof data.backgroundTheme === "string" ? data.backgroundTheme : "",
			updatedAt: typeof data.updatedAt === "string" ? data.updatedAt : void 0
		};
	} catch (error) {
		console.warn("Could not read host party settings:", error);
		return null;
	}
}
/**
* Persist Host's permanent moderators and/or theme settings in `partyHostSettings/{hostUid}`.
*/
async function saveHostPartySettingsToFirestore(hostUid, patch) {
	if (!hostUid || !FIRESTORE_VALID_ID_RE.test(hostUid) || isFirestoreQuotaExceeded() || !auth.currentUser?.uid) return false;
	const path = `partyHostSettings/${hostUid}`;
	try {
		const payload = {
			hostId: hostUid,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		if (Array.isArray(patch.permanentModeratorIds)) payload.permanentModeratorIds = Array.from(new Set(patch.permanentModeratorIds.filter((id) => typeof id === "string" && id.trim() && id !== hostUid).map((id) => id.trim()))).slice(0, 10);
		if (typeof patch.customBackgroundUrl === "string") {
			const bg = patch.customBackgroundUrl.trim();
			payload.customBackgroundUrl = bg === "" || bg.startsWith("https://") || bg.startsWith("/uploads/party-backgrounds/") ? bg.slice(0, 2048) : "";
		}
		if (typeof patch.backgroundTheme === "string") payload.backgroundTheme = patch.backgroundTheme.slice(0, 64);
		await setDoc(doc(db, "partyHostSettings", hostUid), stripUndefinedFields(payload), { merge: true });
		return true;
	} catch (error) {
		handleBackgroundWriteError(error, "write", path);
		return false;
	}
}
/**
* Subscribe to Admin Panel BROAD settings (`appSettings/broadConfig`).
*/
function subscribeToBroadAdminConfig(callback) {
	const defaultConfig = {
		enabled: true,
		allowPrivateRooms: true,
		allowSeatEmojis: true,
		allowGalleryBackgrounds: true,
		allowMusicPlayer: true,
		announcementBanner: ""
	};
	if (isFirestoreQuotaExceeded() || !auth.currentUser) {
		callback(defaultConfig);
		return () => {};
	}
	const ref = doc(db, "appSettings", "broadConfig");
	return onSnapshot(ref, (snap) => {
		if (!snap.exists()) {
			callback(defaultConfig);
			return;
		}
		const d = snap.data();
		callback({
			enabled: d.enabled !== false,
			allowPrivateRooms: d.allowPrivateRooms !== false,
			allowSeatEmojis: d.allowSeatEmojis !== false,
			allowGalleryBackgrounds: d.allowGalleryBackgrounds !== false,
			allowMusicPlayer: d.allowMusicPlayer !== false,
			announcementBanner: typeof d.announcementBanner === "string" ? d.announcementBanner.slice(0, 240) : "",
			updatedAt: typeof d.updatedAt === "string" ? d.updatedAt : void 0
		});
	}, () => {
		callback(defaultConfig);
	});
}
async function saveBroadAdminConfigToFirestore(config) {
	if (!auth.currentUser?.uid || isFirestoreQuotaExceeded()) return false;
	try {
		await setDoc(doc(db, "appSettings", "broadConfig"), stripUndefinedFields({
			enabled: config.enabled !== false,
			allowPrivateRooms: config.allowPrivateRooms !== false,
			allowSeatEmojis: config.allowSeatEmojis !== false,
			allowGalleryBackgrounds: config.allowGalleryBackgrounds !== false,
			allowMusicPlayer: config.allowMusicPlayer !== false,
			announcementBanner: String(config.announcementBanner || "").trim().slice(0, 240),
			updatedBy: auth.currentUser.email || auth.currentUser.uid,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		}), { merge: true });
		return true;
	} catch (error) {
		handleBackgroundWriteError(error, "write", "appSettings/broadConfig");
		return false;
	}
}
var LIVE_STREAM_STALE_MS = 75e3;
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
			liveMode: stream.liveMode === "pk" || stream.liveMode === "1v1" || stream.liveMode === "solo" ? stream.liveMode : void 0,
			isCoHostConnected: typeof stream.isCoHostConnected === "boolean" ? stream.isCoHostConnected : void 0,
			isPkMatchActive: typeof stream.isPkMatchActive === "boolean" ? stream.isPkMatchActive : void 0,
			pkStatus: stream.pkStatus === "idle" || stream.pkStatus === "waiting" || stream.pkStatus === "connected" || stream.pkStatus === "active" || stream.pkStatus === "ended" ? stream.pkStatus : void 0,
			pkLeftScore: typeof stream.pkLeftScore === "number" && Number.isFinite(stream.pkLeftScore) ? Math.max(0, Math.floor(stream.pkLeftScore)) : void 0,
			pkRightScore: typeof stream.pkRightScore === "number" && Number.isFinite(stream.pkRightScore) ? Math.max(0, Math.floor(stream.pkRightScore)) : void 0,
			coHost: stream.coHost?.id ? {
				id: stream.coHost.id,
				uniqueId: stream.coHost.uniqueId || stream.coHost.id,
				displayName: stream.coHost.displayName || "Co-Host",
				username: stream.coHost.username || "",
				avatar: sanitizeAvatarString(stream.coHost.avatar),
				level: Number(stream.coHost.level ?? 0),
				vipTier: Number(stream.coHost.vipTier ?? 0),
				isVerified: !!stream.coHost.isVerified
			} : stream.coHost === null ? null : void 0,
			pkOpponent: stream.pkOpponent?.id ? {
				id: stream.pkOpponent.id,
				uniqueId: stream.pkOpponent.uniqueId || stream.pkOpponent.id,
				displayName: stream.pkOpponent.displayName || "Opponent",
				username: stream.pkOpponent.username || "",
				avatar: sanitizeAvatarString(stream.pkOpponent.avatar),
				level: Number(stream.pkOpponent.level ?? 0),
				vipTier: Number(stream.pkOpponent.vipTier ?? 0),
				isVerified: !!stream.pkOpponent.isVerified
			} : void 0,
			coHostStreamId: typeof stream.coHostStreamId === "string" ? stream.coHostStreamId : stream.coHostStreamId === null ? null : void 0,
			coHostSessionId: typeof stream.coHostSessionId === "string" ? stream.coHostSessionId : stream.coHostSessionId === null ? null : void 0,
			coHostRole: stream.coHostRole === "hostA" || stream.coHostRole === "hostB" ? stream.coHostRole : stream.coHostRole === null ? null : void 0,
			pkMatchId: typeof stream.pkMatchId === "string" ? stream.pkMatchId : stream.pkMatchId === null ? null : void 0,
			pkStartedAtMs: typeof stream.pkStartedAtMs === "number" ? stream.pkStartedAtMs : stream.pkStartedAtMs === null ? null : void 0,
			pkEndsAtMs: typeof stream.pkEndsAtMs === "number" ? stream.pkEndsAtMs : stream.pkEndsAtMs === null ? null : void 0,
			pkHostAId: typeof stream.pkHostAId === "string" ? stream.pkHostAId : void 0,
			pkHostBId: typeof stream.pkHostBId === "string" ? stream.pkHostBId : void 0,
			pkHostAStreamId: typeof stream.pkHostAStreamId === "string" ? stream.pkHostAStreamId : void 0,
			pkHostBStreamId: typeof stream.pkHostBStreamId === "string" ? stream.pkHostBStreamId : void 0,
			liveGuest: stream.liveGuest?.id ? {
				id: stream.liveGuest.id,
				uniqueId: stream.liveGuest.uniqueId || stream.liveGuest.id,
				displayName: stream.liveGuest.displayName || "Guest",
				username: stream.liveGuest.username || "",
				avatar: sanitizeAvatarString(stream.liveGuest.avatar),
				level: Number(stream.liveGuest.level ?? 0),
				vipTier: Number(stream.liveGuest.vipTier ?? 0),
				isVerified: !!stream.liveGuest.isVerified
			} : stream.liveGuest === null ? null : void 0,
			isActive: stream.isActive !== false && Boolean(stream.sfuSessionId || stream.agoraChannelName),
			...stream.rtcEngine === "agora" || stream.rtcEngine === "cloudflare_sfu" || stream.rtcEngine === "builtin_webrtc" ? { rtcEngine: stream.rtcEngine } : {},
			...typeof stream.agoraChannelName === "string" && stream.agoraChannelName ? { agoraChannelName: stream.agoraChannelName.slice(0, 96) } : {},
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
			broadcastSessionId: typeof stream.broadcastSessionId === "string" && stream.broadcastSessionId.trim() ? stream.broadcastSessionId.trim().slice(0, 128) : void 0,
			broadcastStartedAtMs: typeof stream.broadcastStartedAtMs === "number" && Number.isFinite(stream.broadcastStartedAtMs) ? stream.broadcastStartedAtMs : void 0,
			heartCountBaseline: typeof stream.heartCountBaseline === "number" && Number.isFinite(stream.heartCountBaseline) ? Math.max(0, Math.floor(stream.heartCountBaseline)) : void 0,
			hostGiftCoinsReceived: typeof stream.hostGiftCoinsReceived === "number" && Number.isFinite(stream.hostGiftCoinsReceived) ? Math.max(0, stream.hostGiftCoinsReceived) : void 0,
			totalGiftCoins: typeof stream.totalGiftCoins === "number" && Number.isFinite(stream.totalGiftCoins) ? Math.max(0, stream.totalGiftCoins) : void 0,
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
		if (!isFirestoreQuotaExceeded()) {
			await updateDoc(doc(db, "liveStreams", streamId), {
				isActive: false,
				endedAt: (/* @__PURE__ */ new Date()).toISOString()
			}).catch(() => {});
			await clearLiveStreamMessages(streamId, true).catch(() => {});
		}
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
			const hasActiveSession = typeof s.sfuSessionId === "string" && s.sfuSessionId.trim().length > 0 || typeof s.agoraChannelName === "string" && s.agoraChannelName.trim().length > 0;
			if (!s.id || isLegacyErrorCardId(s.id) || !hostId || s.isActive !== true || !hasActiveSession || isDiscoveryCardExpired(s, 75e3, now)) {
				const veryStale = isDiscoveryCardExpired(s, LIVE_STREAM_STALE_MS * 2.5, now);
				if (myUid && hostId === myUid && !isFirestoreQuotaExceeded() && (isLegacyErrorCardId(s.id) || s.isActive !== true || !hasActiveSession || veryStale)) deleteDoc(doc(db, "liveStreams", s.id)).catch(() => {});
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
	const messagesQuery = query(collection(db, "liveStreams", streamId, "messages"), orderBy("createdAt", "desc"), limit(100));
	return onSnapshot(messagesQuery, (snapshot) => {
		onUpdate(snapshot.docs.map((item) => ({
			id: item.id,
			...item.data()
		})).reverse());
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
/**
* Edit own live stream comment text in Firestore
*/
async function updateLiveStreamMessageText(streamId, messageId, newText) {
	const uid = auth.currentUser?.uid;
	const trimmed = String(newText || "").trim().slice(0, 2e3);
	if (!streamId || !messageId || !uid || !trimmed || isFirestoreQuotaExceeded()) return false;
	try {
		await updateDoc(doc(db, "liveStreams", streamId, "messages", messageId), {
			text: trimmed,
			isEdited: true,
			editedAtMs: Date.now()
		});
		return true;
	} catch (error) {
		console.warn("[LiveStream] Failed to edit message:", error);
		return false;
	}
}
/**
* Delete a live stream comment (Author, Host, or Moderator)
*/
async function deleteLiveStreamMessage(streamId, messageId) {
	const uid = auth.currentUser?.uid;
	if (!streamId || !messageId || !uid || isFirestoreQuotaExceeded()) return false;
	try {
		await deleteDoc(doc(db, "liveStreams", streamId, "messages", messageId));
		return true;
	} catch (error) {
		console.warn("[LiveStream] Failed to delete message:", error);
		return false;
	}
}
/**
* Host or Moderator clears chat messages in a Solo Live stream.
* Pass includeSystemSignals = true when closing or starting a fresh broadcast.
*/
async function clearLiveStreamMessages(streamId, includeSystemSignals = false) {
	const uid = auth.currentUser?.uid;
	if (!streamId || !uid || isFirestoreQuotaExceeded()) return false;
	try {
		const snap = await getDocs(collection(db, "liveStreams", streamId, "messages"));
		if (snap.empty) return true;
		const docsToDelete = includeSystemSignals ? snap.docs : snap.docs.filter((d) => !d.data()?.isSystemSignal);
		if (docsToDelete.length === 0) return true;
		const CHUNK_SIZE = 450;
		for (let i = 0; i < docsToDelete.length; i += CHUNK_SIZE) {
			const chunk = docsToDelete.slice(i, i + CHUNK_SIZE);
			const batch = writeBatch(db);
			chunk.forEach((d) => batch.delete(d.ref));
			await batch.commit();
		}
		return true;
	} catch (error) {
		console.warn("[LiveStream] Failed to clear chat messages:", error);
		return false;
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
	const normalizedEmail = String(activeUser?.email || "").trim().toLowerCase();
	const isOfficialAdminUser = Boolean(activeUser?.emailVerified) && (normalizedEmail === "alphamateapp@gmail.com" || normalizedEmail === "faiziromeo102@gmail.com");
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
		await runSerializedTransactionWithRetry(`gift_tx_${authUid}`, async (transaction) => {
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
			__vitePreload(() => import("./leaderboardService-CyyMmNuC.js").then((n) => n.y).then((m) => m.recordLeaderboardGiftReceived({
				recipientId,
				recipientName: input.recipientName,
				giftCoins: totalCoins,
				hostDiamonds
			})), __vite__mapDeps([0,1,2])).catch((err) => console.warn("Leaderboard gift update warning:", err));
		}
		__vitePreload(() => import("./leaderboardService-CyyMmNuC.js").then((n) => n.y).then((m) => m.recordLeaderboardGiftSent({
			senderId: authUid,
			senderName: input.senderName,
			senderAvatar: input.senderAvatar,
			giftCoins: totalCoins
		})), __vite__mapDeps([0,1,2])).catch((err) => console.warn("Leaderboard gifter update warning:", err));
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
			const recipientAvatar = sanitizeStoredAvatarUrl(typeof recipientData.avatar === "string" ? recipientData.avatar : "", 2048, DEFAULT_AVATAR_URL);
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
		avatar: sanitizeStoredAvatarUrl(input.avatar || "", 2048, DEFAULT_AVATAR_URL),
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
	let curHeld = 0;
	try {
		await runTransaction(db, async (tx) => {
			const snap = await tx.get(userRef);
			if (!snap.exists()) throw new Error("User wallet not found.");
			const data = snap.data();
			const curDiamonds = Math.max(0, Math.floor(Number(data.diamonds ?? 0) || 0));
			curHeld = Math.max(0, Math.floor(Number(data.heldDiamonds ?? 0) || 0));
			const curCoins = Math.max(0, Math.floor(Number(data.coins ?? 0) || 0));
			if (curDiamonds < amount) {
				if (curHeld > 0) throw new Error(`Cannot exchange diamonds locked in a pending withdrawal. Available to exchange: ${curDiamonds.toLocaleString()} 💎 (${curHeld.toLocaleString()} 💎 currently on hold).`);
				throw new Error(`Insufficient diamonds. Available: ${curDiamonds.toLocaleString()} 💎.`);
			}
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
		if (error instanceof Error && (error.message.includes("locked in a pending withdrawal") || error.message.includes("Insufficient diamonds"))) throw error;
		handleFirestoreError(error, "write", `users/${uid}/walletTransactions/${txId}`);
	}
	return {
		nextCoins,
		nextDiamonds,
		heldDiamonds: curHeld,
		txId
	};
}
/**
* Atomic Firestore transaction placing earned Diamonds on hold for a PKR Withdrawal request.
* Uses unified Rs. 2.50 PKR per Diamond parity (minimum 400 Diamonds = Rs. 1,000 PKR).
*/
async function withdrawDiamondsFirestore(diamondsAmount, method, accountDetails) {
	const uid = auth.currentUser?.uid;
	if (!uid) throw new Error("Please sign in to submit a withdrawal.");
	const amount = Math.floor(Number(diamondsAmount) || 0);
	if (amount < 400) throw new Error("Minimum withdrawal is 400 Diamonds (Rs. 1,000 PKR).");
	const pkrAmount = Math.round(amount * 2.5 * 100) / 100;
	const txId = `wd_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
	const nowIso = (/* @__PURE__ */ new Date()).toISOString();
	const nowMs = Date.now();
	const userRef = doc(db, "users", uid);
	const walletTxRef = doc(db, "users", uid, "walletTransactions", txId);
	let nextDiamonds = 0;
	let nextHeldDiamonds = 0;
	try {
		await runTransaction(db, async (tx) => {
			const snap = await tx.get(userRef);
			if (!snap.exists()) throw new Error("User wallet not found.");
			const data = snap.data();
			const curDiamonds = Math.max(0, Math.floor(Number(data.diamonds ?? 0) || 0));
			const curHeld = Math.max(0, Math.floor(Number(data.heldDiamonds ?? 0) || 0));
			if (curDiamonds < amount) throw new Error(`Insufficient diamonds. Available: ${curDiamonds.toLocaleString()} 💎.`);
			nextDiamonds = curDiamonds - amount;
			nextHeldDiamonds = curHeld + amount;
			tx.update(userRef, {
				diamonds: nextDiamonds,
				heldDiamonds: nextHeldDiamonds,
				updatedAt: nowIso
			});
			const cleanMethod = String(method || "JazzCash").trim().slice(0, 32);
			const cleanAcct = String(accountDetails.number || "").trim().slice(0, 48);
			const title = `Withdrawal via ${cleanMethod} (Rs. ${pkrAmount.toLocaleString()} · ${amount.toLocaleString()} 💎${cleanAcct ? ` · ${cleanAcct}` : ""})`.slice(0, 240);
			tx.set(walletTxRef, {
				id: txId,
				userId: uid,
				type: "withdrawal",
				direction: "debit",
				currency: "diamonds",
				walletType: "earnings",
				amount,
				balanceBefore: curDiamonds,
				balanceAfter: nextDiamonds,
				referenceId: txId,
				title,
				status: "pending",
				createdAt: nowIso,
				createdAtMs: nowMs
			});
		});
	} catch (error) {
		handleFirestoreError(error, "write", `users/${uid}/walletTransactions/${txId}`);
	}
	return {
		nextDiamonds,
		nextHeldDiamonds,
		pkrAmount,
		txId
	};
}
var DEFAULT_RECHARGE_WHATSAPP_NUMBER = "+923317543999";
/**
* Subscribe in real time to the Official Recharge WhatsApp contact configured in Super Admin
* (`app_settings/global_config`), falling back to the official Alpha Mate WhatsApp number.
*/
function subscribeToRechargeWhatsAppConfig(onUpdate) {
	const path = "app_settings/global_config";
	return onSnapshot(doc(db, "app_settings", "global_config"), (snap) => {
		const data = snap.exists() ? snap.data() : {};
		onUpdate({
			whatsAppNumber: String(data.rechargeWhatsAppNumber || "").trim() || "+923317543999",
			label: String(data.rechargeWhatsAppLabel || "Alpha Mate Official Coin Desk").trim(),
			note: String(data.rechargeWhatsAppNote || "Pay to the official account shared on WhatsApp and send your payment screenshot to receive your coins.").trim()
		});
	}, (err) => {
		handleSnapshotListenerError(err, "get", path);
		onUpdate({
			whatsAppNumber: DEFAULT_RECHARGE_WHATSAPP_NUMBER,
			label: "Alpha Mate Official Coin Desk",
			note: "Pay to the official account shared on WhatsApp and send your payment screenshot to receive your coins."
		});
	});
}
/**
* Submit a PKR Coin Purchase Order (WhatsApp Manual Verification at Rs. 2.50/coin).
*/
async function submitCoinPurchaseOrderFirestore(input) {
	const uid = auth.currentUser?.uid;
	if (!uid) throw new Error("Please sign in to submit a coin purchase order.");
	const orderId = `cpo_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
	const nowIso = (/* @__PURE__ */ new Date()).toISOString();
	const nowMs = Date.now();
	const safeMethod = input.paymentMethod === "easypaisa" || input.paymentMethod === "jazzcash" || input.paymentMethod === "bank_transfer" ? input.paymentMethod : "whatsapp_manual";
	const record = stripUndefinedFields({
		id: orderId,
		userId: uid,
		userDisplayName: String(input.userDisplayName || "Alpha Mate User").slice(0, 128),
		userUniqueId: String(input.userUniqueId || uid).slice(0, 64),
		coins: Math.max(1, Math.floor(Number(input.coins) || 0)),
		bonusCoins: Math.max(0, Math.floor(Number(input.bonusCoins || 0))),
		ratePerCoinPkr: Number(input.ratePerCoinPkr) || 2.5,
		totalPkr: Number(input.totalPkr) || Math.round((Number(input.coins) || 0) * 2.5 * 100) / 100,
		paymentMethod: safeMethod,
		paymentNumber: String(input.paymentNumber || "whatsapp").trim().slice(0, 64),
		accountHolderName: String(input.accountHolderName || input.userDisplayName || "Alpha Mate User").trim().slice(0, 128),
		bankName: input.bankName ? String(input.bankName).trim().slice(0, 128) : void 0,
		transactionReference: input.transactionReference ? String(input.transactionReference).trim().slice(0, 128) : void 0,
		whatsappNumber: input.whatsappNumber ? String(input.whatsappNumber).trim().slice(0, 64) : void 0,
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
/**
* Subscribe to ALL Coin Purchase Orders for Super Admin review & approval.
*/
function subscribeToAllCoinPurchaseOrders(onUpdate) {
	const path = "coinPurchaseOrders";
	const q = query(collection(db, path), limit(200));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => ({
			id: d.id,
			...d.data()
		})).sort((a, b) => (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0)));
	}, (err) => handleSnapshotListenerError(err, "list", path));
}
/**
* Super Admin atomic approval for a pending Coin Purchase Order:
*  - Verifies the order is still `pending`
*  - Credits `coins + bonusCoins` directly into `users/{order.userId}.coins`
*  - Logs an immutable `users/{order.userId}/walletTransactions/{txId}` recharge entry
*  - Marks `coinPurchaseOrders/{orderId}` as `approved`
*  - Sends a real-time notification to the user
*/
async function approveCoinPurchaseOrderFirestore(orderId, adminEmail) {
	const adminUid = auth.currentUser?.uid;
	if (!adminUid) throw new Error("Super Admin authentication required.");
	const nowIso = (/* @__PURE__ */ new Date()).toISOString();
	const nowMs = Date.now();
	const orderRef = doc(db, "coinPurchaseOrders", orderId);
	const txId = `cpo_tx_${orderId}`;
	const notifId = `cpo_notif_${orderId}_${nowMs}`;
	let creditedCoins = 0;
	let nextCoins = 0;
	let targetUserId = "";
	let orderSummaryText = "";
	try {
		await runTransaction(db, async (tx) => {
			const orderSnap = await tx.get(orderRef);
			if (!orderSnap.exists()) throw new Error("Coin purchase order not found.");
			const order = orderSnap.data();
			if (order.status !== "pending") throw new Error(`Order is already ${order.status}.`);
			targetUserId = String(order.userId || "").trim();
			if (!targetUserId) throw new Error("Order is missing target userId.");
			const userRef = doc(db, "users", targetUserId);
			const userSnap = await tx.get(userRef);
			if (!userSnap.exists()) throw new Error("Recipient user profile was not found.");
			const userData = userSnap.data();
			const prevCoins = Math.max(0, Math.floor(Number(userData.coins || 0)));
			const baseCoins = Math.max(1, Math.floor(Number(order.coins || 0)));
			const bonusCoins = Math.max(0, Math.floor(Number(order.bonusCoins || 0)));
			creditedCoins = baseCoins + bonusCoins;
			nextCoins = prevCoins + creditedCoins;
			const walletTxRef = doc(db, "users", targetUserId, "walletTransactions", txId);
			const notifRef = doc(db, "users", targetUserId, "notifications", notifId);
			orderSummaryText = `${creditedCoins.toLocaleString()} Coins (Rs. ${Number(order.totalPkr || 0).toLocaleString()})`;
			tx.update(orderRef, {
				status: "approved",
				approvedBy: String(adminEmail || auth.currentUser?.email || "Super Admin").slice(0, 128),
				approvedAt: nowIso,
				updatedAt: nowIso,
				updatedAtMs: nowMs
			});
			tx.update(userRef, {
				coins: nextCoins,
				lastCoinOrderId: orderId,
				updatedAt: nowIso
			});
			tx.set(walletTxRef, {
				id: txId,
				userId: targetUserId,
				type: "recharge",
				direction: "credit",
				currency: "coins",
				walletType: "gifting",
				amount: creditedCoins,
				balanceBefore: prevCoins,
				balanceAfter: nextCoins,
				source: "whatsapp_coin_order",
				referenceId: orderId,
				title: `Coin Top-Up Approved (${baseCoins.toLocaleString()}${bonusCoins > 0 ? ` + ${bonusCoins.toLocaleString()} bonus` : ""} Coins)`,
				status: "completed",
				createdAt: nowIso,
				createdAtMs: nowMs
			});
			tx.set(notifRef, {
				id: notifId,
				recipientId: targetUserId,
				senderId: adminUid,
				type: "wallet",
				title: "Coins Credited to Your Wallet",
				body: `Your WhatsApp coin order #${orderId.slice(-6).toUpperCase()} was approved! ${orderSummaryText} added to your Alpha Wallet.`,
				isRead: false,
				createdAt: nowIso,
				createdAtMs: nowMs
			});
		});
	} catch (error) {
		handleFirestoreError(error, "write", `coinPurchaseOrders/${orderId}`);
	}
	return {
		creditedCoins,
		nextCoins,
		userId: targetUserId
	};
}
/**
* Super Admin rejection for a pending Coin Purchase Order (no coins credited).
*/
async function rejectCoinPurchaseOrderFirestore(orderId, reason, adminEmail) {
	const adminUid = auth.currentUser?.uid;
	if (!adminUid) throw new Error("Super Admin authentication required.");
	const nowIso = (/* @__PURE__ */ new Date()).toISOString();
	const nowMs = Date.now();
	const cleanReason = String(reason || "Payment slip could not be verified.").trim().slice(0, 240);
	const orderRef = doc(db, "coinPurchaseOrders", orderId);
	const notifId = `cpo_rej_${orderId}_${nowMs}`;
	try {
		await runTransaction(db, async (tx) => {
			const orderSnap = await tx.get(orderRef);
			if (!orderSnap.exists()) throw new Error("Coin purchase order not found.");
			const order = orderSnap.data();
			if (order.status !== "pending") throw new Error(`Order is already ${order.status}.`);
			tx.update(orderRef, {
				status: "rejected",
				rejectedReason: cleanReason,
				approvedBy: String(adminEmail || auth.currentUser?.email || "Super Admin").slice(0, 128),
				updatedAt: nowIso,
				updatedAtMs: nowMs
			});
			if (order.userId) {
				const notifRef = doc(db, "users", order.userId, "notifications", notifId);
				tx.set(notifRef, {
					id: notifId,
					recipientId: order.userId,
					senderId: adminUid,
					type: "wallet",
					title: "Coin Order Rejected",
					body: `Your coin order #${orderId.slice(-6).toUpperCase()} was rejected: ${cleanReason}`,
					isRead: false,
					createdAt: nowIso,
					createdAtMs: nowMs
				});
			}
		});
	} catch (error) {
		handleFirestoreError(error, "write", `coinPurchaseOrders/${orderId}`);
	}
}
export { purgeStaleHostCardsInFirestore as $, updateApprovedAgencySettingsInFirestore as $t, getCanonicalPartyRoomId as A, subscribeToAllCoinPurchaseOrders as At, isFirebaseUserVerified as B, subscribeToMyCoinPurchaseOrders as Bt, executeSixtyFortyGiftTransaction as C, submitHostAgencyRequestToFirestore as Ct, findRealUserInFirestore as D, subscribeToAgencyOwnerHostRequests as Dt, fetchPartyRoomFromServer as E, subscribeToAgencyHostMembers as Et, handleSnapshotListenerError as F, subscribeToGiftTransactions as Ft, joinLiveStreamViewer as G, subscribeToUserNotifications as Gt, isFirestoreQuotaExceededError as H, subscribeToPartyRooms as Ht, hasFirebasePasswordProvider as I, subscribeToLiveStreamMessages as It, logoutUser as J, syncLiveStreamToFirestore as Jt, leaveLiveStreamViewer as K, subscribeToUserProfile as Kt, hydrateFirebaseUserOnDefaultAuth as L, subscribeToLiveStreamViewers as Lt, getUserProfileFromFirestore as M, subscribeToApprovedAgencies as Mt, handleBackgroundWriteError as N, subscribeToBroadAdminConfig as Nt, functions as O, subscribeToAgencyTransactions as Ot, handleFirestoreError as P, subscribeToFirestoreQuotaExceeded as Pt, notifyFirestoreQuotaExceeded as Q, transferAgencyCoinsAtomicInFirestore as Qt, incrementPartyParticipantCoinsAtomic as R, subscribeToLiveStreams as Rt, exchangeDiamondsToCoinsFirestore as S, firebase_applet_config_default as Sn, submitCoinPurchaseOrderFirestore as St, fetchLiveStreamFromServer as T, subscribeToAccountDeletionRequests as Tt, isGoogleSignInCancelledError as U, subscribeToPublicUserProfile as Ut, isFirestoreQuotaExceeded as V, subscribeToMyHostAgencyRequests as Vt, isLegacyErrorCardId as W, subscribeToRechargeWhatsAppConfig as Wt, markFirestoreNotificationRead as X, syncUserProfileToFirestore as Xt, markAllFirestoreNotificationsRead as Y, syncPartyRoomToFirestore as Yt, mutatePartySeatsAtomic as Z, togglePartySeatLockInFirestore as Zt, db as _, recordAdminModerationAction as _n, signInWithEmail as _t, OperationType as a, updatePartySeatMuteAtomic as an, releaseDisconnectedPartyUserSeatAtomic as at, deletePartyRoomFromFirestore as b, compressImage as bn, submitAccountDeactivationFirestore as bt, adminProcessAccountDeletionRequest as c, buildIdempotentTxId as cn, reviewHostAgencyRequestInFirestore as ct, auth as d, formatAdminDateTime as dn, saveHostPartySettingsToFirestore as dt, updateLiveStreamFields as en, recoverAccountLifecycleFirestore as et, checkUsernameAvailabilityFirestore as f, formatRemainingTime as fn, sendFirestoreNotification as ft, consumeGoogleRedirectResult as g, parseFirestoreTimestampMs as gn, setAllPartySeatsLockInFirestore as gt, clearLiveStreamMessages as h, parseAdminModerationState as hn, serializeFirebaseUserBlob as ht, LIVE_STREAM_STALE_MS as i, updatePartyRoomSeat as in, rejectCoinPurchaseOrderFirestore as it, getHostPartySettingsFromFirestore as j, subscribeToAllHostAgencyRequests as jt, getCanonicalLiveStreamId as k, subscribeToAllAgencyApplications as kt, adminReviewAgencyApplicationInFirestore as l, resolveCanonicalAgencyBalance as ln, runSerializedTransactionWithRetry as lt, clearFirestoreQuotaExceeded as m, mergeAndDeduplicateNotifications as mn, sendPasswordReset as mt, FIRESTORE_DATABASE_ID as n, updatePartyRoomFields as nn, registerPartySeatSyncPublisher as nt, PARTY_ROOM_STALE_MS as o, updateUserNotificationPreferencesFirestore as on, reloadCurrentFirebaseUser as ot, clearDefaultAuthCurrentUser as p, markAdminActionItemRead as pn, sendLiveStreamMessage as pt, linkOrSetUserPassword as q, subscribeToUserWalletTransactions as qt, FIRESTORE_PROJECT_ID as r, updatePartyRoomHeartbeat as rn, registerWithEmail as rt, adminAllocateAgencyCoinsInFirestore as s, withdrawDiamondsFirestore as sn, resendVerificationEmail as st, DEFAULT_RECHARGE_WHATSAPP_NUMBER as t, updateLiveStreamMessageText as tn, recoverFirestoreNetwork as tt, approveCoinPurchaseOrderFirestore as u, buildProfileTransitionNotifications as un, saveBroadAdminConfigToFirestore as ut, deleteLiveStreamFromFirestore as v, resolveUserBlueTickVerified as vn, signInWithFirebaseCustomToken as vt, fetchBroadcastRecipientIds as w, submitPermanentDeletionRequestFirestore as wt, ensureFreshFirebaseAuthToken as x, sanitizeAvatarString as xn, submitAgencyApplicationToFirestore as xt, deleteLiveStreamMessage as y, subscribeToUserAdminActionCollections as yn, signInWithGoogle as yt, isDiscoveryCardExpired as z, subscribeToMyAgencyApplications as zt };

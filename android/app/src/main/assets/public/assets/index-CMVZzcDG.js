const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/RegisterScreen-CA6pIpoX.js","assets/rolldown-runtime-DQp2zzRu.js","assets/vendor-icons-BTdpsz-M.js","assets/AppContext-Dnnp8KcG.js","assets/giftMediaCache-D22dT7EQ.js","assets/vendor-capacitor-BGfyiHk1.js","assets/vendor-firebase-Bg6JgUV9.js","assets/firebase-C7XFEa4G.js","assets/leaderboardService-DjZ6RxGC.js","assets/vendor-motion-7MnpM6yq.js","assets/LegalConsentCheckboxes-BEcb6Vg8.js","assets/SignInScreen-B98kuYrr.js","assets/LiveStreamScreen-BNn8l9Tm.js","assets/chatTextHelper-Ck3S7qY7.js","assets/liveHeartService-Cnax02Vm.js","assets/GiftBoxMedia-AVfufPhS.js","assets/UniversalGiftPlayer-DJrYoAZz.js","assets/vendor-svga-BQr-DHsV.js","assets/geminiChatService-7okxSZpW.js","assets/PKBattleScreen-DfPuEPDQ.js","assets/PartyRoomsScreen-DhmwV3Un.js","assets/ChatScreen-DgB3s6uM.js","assets/VideoUploadScreen-NzPxE1kF.js","assets/storeAudio-3aSVjyw0.js","assets/UserProfileScreen-0Ky5Y3Zs.js","assets/WalletScreen-C_yFH1lU.js","assets/LevelSystemScreen-BDQ8Cyqi.js","assets/NotificationsScreen-IM9MTkJe.js","assets/SearchScreen-DO_R3RQ6.js","assets/SettingsScreen-A2MqsCnA.js","assets/MomentsScreen-BGOP7G_w.js","assets/StoreScreen-P3L5NAe_.js","assets/AdminDashboard-C-Dk-zKD.js","assets/RtcEngineManagementPanel-CWkYWdhu.js","assets/SuperAdminScreen-BXRs0QtY.js","assets/AgencyManagementScreen--9lgoMOH.js","assets/PrivacyPolicyScreen-B-fQzt6S.js","assets/TermsConditionsScreen-C5Y4cyG6.js","assets/DeleteAccountScreen-RAGcASl7.js"])))=>i.map(i=>d[i]);
import { a as __toESM, r as __exportAll } from "./rolldown-runtime-DQp2zzRu.js";
import { n as require_react_dom, t as require_client } from "./vendor-react-CN0_r3RU.js";
import { $ as Send, $n as Camera, A as Sun, At as MessageSquareText, Dt as Mic, Ft as Mail, G as Shield, H as Signal, Hn as CircleCheck, I as Smartphone, In as Clock, J as ShieldAlert, K as ShieldCheck, Kn as ChevronRight, Ln as Clapperboard, Lt as LogOut, Mn as Copy, N as SquarePlus, Nn as Coins, Nt as Maximize2, Ot as MicOff, P as Sparkles, Pn as Cloud, Pt as MapPin, Qt as House, Rt as LogIn, S as TriangleAlert, Sn as EllipsisVertical, Tt as Monitor, Un as CircleCheckBig, Vn as CirclePause, Vt as LoaderCircle, W as ShoppingBag, Wn as CircleAlert, Y as Share, Yn as Check, Zt as Image, _ as UserPlus, _r as ArrowDownToLine, a as WifiOff, an as Gift, ar as Battery, bn as EyeOff, cr as BadgeCheck, ct as Radio, d as Video, dr as AtSign, dt as Plus, en as Heart, er as Calendar, et as Search, fn as Flame, ft as Play, gr as ArrowDown, hn as FileText, hr as ArrowLeft, i as Wifi, in as Globe, ir as Bell, it as RotateCcw, jt as MessageCircle, k as Swords, kn as Crown, kt as MessageSquare, l as VolumeX, lr as Award, m as User, mn as Film, mr as ArrowRight, n as Zap, nn as Hash, or as BatteryWarning, p as Users, pr as ArrowUpRight, q as ShieldBan, qn as ChevronLeft, r as X, rt as Save, st as RefreshCw, u as Volume2, v as UserCheck, vn as FileCheck, vt as Pause, w as Trash2, wn as DollarSign, wt as Moon, x as Trophy, xn as ExternalLink, xr as require_react, xt as Music, y as Upload, yn as Eye, zt as Lock } from "./vendor-icons-BTdpsz-M.js";
import { B as isOfficialAdminNotificationType, F as getCachedUserProfileSnippet, Gt as audioManager, I as BADGE_BY_ID, J as getPartyRoomAccessToken, Jt as getThumbnailImageUrl, Kt as DEFAULT_AVATAR_URL, L as subscribeToUserBadgeStats, N as cacheUserProfileSnippet, R as NOTIFICATION_CATEGORY_META, V as pushService, Wt as virtualGiftDatabase, Xt as safeImageSrc, Z as verifyPartyRoomPassword, _t as openExternalWhatsApp, gt as buildWhatsAppUrl, j as fetchUserFollowCounts, mt as subscribeToCreatorReels, n as useApp, qt as getHdImageUrl, t as AppProvider } from "./AppContext-Dnnp8KcG.js";
import { n as AnimatePresence, r as require_jsx_runtime, t as motion } from "./vendor-motion-7MnpM6yq.js";
import { a as __vitePreload, l as registerPlugin, n as Style, o as Capacitor, r as App$1, t as StatusBar } from "./vendor-capacitor-BGfyiHk1.js";
import { Cn as compressImage, E as getCanonicalLiveStreamId, I as isDiscoveryCardExpired, Lt as subscribeToPublicUserProfile, Ot as subscribeToFirestoreQuotaExceeded, Ut as syncUserProfileToFirestore, Yt as updatePartyRoomFields, bn as resolveUserBlueTickVerified, l as auth, ln as getTierGroupForLevel, mn as formatRemainingTime, n as FIRESTORE_PROJECT_ID, pn as formatAdminDateTime, qt as updateLiveStreamFields, t as FIRESTORE_DATABASE_ID, xn as resolveUserGreenTickVerified } from "./firebase-C7XFEa4G.js";
import { L as smartNetworkService, O as resolvePlayableGiftUrl, R as useSmartNetworkMode, c as hydrateGiftMediaCacheIndex, d as resolveCachedGiftMediaUrl, i as getCachedGiftMediaUrlSync, u as isWeakNetworkConnection } from "./giftMediaCache-D22dT7EQ.js";
import { a as formatDurationMinutes, c as formatWeekLabel, d as getCountdownUntilWeekReset, f as getCurrentHourKey, l as getCountdownUntilHourReset, o as formatHourLabel, r as buildMergedLeaderboardList, s as formatMonthLabel, u as getCountdownUntilMonthReset } from "./leaderboardService-DjZ6RxGC.js";
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
// node_modules/i18next/dist/esm/i18next.js
var import_client = require_client();
var isString$1 = (obj) => typeof obj === "string";
var defer = () => {
	let res;
	let rej;
	const promise = new Promise((resolve, reject) => {
		res = resolve;
		rej = reject;
	});
	promise.resolve = res;
	promise.reject = rej;
	return promise;
};
var makeString = (object) => {
	if (object == null) return "";
	return String(object);
};
var isSafeLanguageCode = (code) => isString$1(code) && /^[A-Za-z0-9_@.-]{1,128}$/.test(code) && !code.includes("..") && ![
	"__proto__",
	"constructor",
	"prototype"
].includes(code);
var callbackApiOf = (plugin) => plugin?.callbackApi ?? plugin?.constructor?.callbackApi;
var copy = (a, s, t) => {
	a.forEach((m) => {
		if (s[m]) t[m] = s[m];
	});
};
var lastOfPathSeparatorRegExp = /###/g;
var cleanKey = (key) => key && key.includes("###") ? key.replace(lastOfPathSeparatorRegExp, ".") : key;
var canNotTraverseDeeper = (object) => !object || isString$1(object);
var getLastOfPath = (object, path, Empty) => {
	const stack = !isString$1(path) ? path : path.split(".");
	let stackIndex = 0;
	while (stackIndex < stack.length - 1) {
		if (canNotTraverseDeeper(object)) return {};
		const key = cleanKey(stack[stackIndex]);
		if (!object[key] && Empty) object[key] = new Empty();
		if (Object.prototype.hasOwnProperty.call(object, key)) object = object[key];
		else object = {};
		++stackIndex;
	}
	if (canNotTraverseDeeper(object)) return {};
	return {
		obj: object,
		k: cleanKey(stack[stackIndex])
	};
};
var setPath = (object, path, newValue) => {
	const { obj, k } = getLastOfPath(object, path, Object);
	if (obj !== void 0 || path.length === 1) {
		obj[k] = newValue;
		return;
	}
	let e = path[path.length - 1];
	let p = path.slice(0, path.length - 1);
	let last = getLastOfPath(object, p, Object);
	while (last.obj === void 0 && p.length) {
		e = `${p[p.length - 1]}.${e}`;
		p = p.slice(0, p.length - 1);
		last = getLastOfPath(object, p, Object);
		if (last?.obj && typeof last.obj[`${last.k}.${e}`] !== "undefined") last.obj = void 0;
	}
	last.obj[`${last.k}.${e}`] = newValue;
};
var pushPath = (object, path, newValue, concat) => {
	const { obj, k } = getLastOfPath(object, path, Object);
	if (!Object.prototype.hasOwnProperty.call(obj, k) || !obj[k]) obj[k] = [];
	obj[k].push(newValue);
};
var getPath = (object, path) => {
	const { obj, k } = getLastOfPath(object, path);
	if (!obj) return void 0;
	if (!Object.prototype.hasOwnProperty.call(obj, k)) return void 0;
	return obj[k];
};
var getPathWithDefaults = (data, defaultData, key) => {
	const value = getPath(data, key);
	if (value !== void 0) return value;
	return getPath(defaultData, key);
};
var isLeaf = (value) => value === null || typeof value !== "object" || value instanceof String;
var deepExtend = (target, source, overwrite) => {
	for (const prop in source) if (prop !== "__proto__" && prop !== "constructor") {
		if (Object.prototype.hasOwnProperty.call(target, prop)) {
			if (isLeaf(target[prop]) || isLeaf(source[prop])) {
				if (overwrite) target[prop] = source[prop];
			} else deepExtend(target[prop], source[prop], overwrite);
		} else target[prop] = source[prop];
	}
	return target;
};
var regexEscape = (str) => str.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, "\\$&");
var _entityMap = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
};
var escape = (data) => {
	if (isString$1(data)) return data.replace(/[&<>"']/g, (s) => _entityMap[s]);
	return data;
};
var RegExpCache = class {
	constructor(capacity) {
		this.capacity = capacity;
		this.regExpMap = /* @__PURE__ */ new Map();
		this.regExpQueue = [];
	}
	getRegExp(pattern) {
		const regExpFromCache = this.regExpMap.get(pattern);
		if (regExpFromCache !== void 0) return regExpFromCache;
		const regExpNew = new RegExp(pattern);
		if (this.regExpQueue.length === this.capacity) this.regExpMap.delete(this.regExpQueue.shift());
		this.regExpMap.set(pattern, regExpNew);
		this.regExpQueue.push(pattern);
		return regExpNew;
	}
};
var chars = [
	" ",
	",",
	"?",
	"!",
	";"
];
var looksLikeObjectPathRegExpCache = new RegExpCache(20);
var looksLikeObjectPath = (key, nsSeparator, keySeparator) => {
	nsSeparator = nsSeparator || "";
	keySeparator = keySeparator || "";
	const possibleChars = chars.filter((c) => !nsSeparator.includes(c) && !keySeparator.includes(c));
	if (possibleChars.length === 0) return true;
	const r = looksLikeObjectPathRegExpCache.getRegExp(`(${possibleChars.map((c) => c === "?" ? "\\?" : c).join("|")})`);
	let matched = !r.test(key);
	if (!matched) {
		const ki = key.indexOf(keySeparator);
		if (ki > 0 && !r.test(key.substring(0, ki))) matched = true;
	}
	return matched;
};
var deepFind = (obj, path, keySeparator = ".") => {
	if (!obj) return void 0;
	if (obj[path]) {
		if (!Object.prototype.hasOwnProperty.call(obj, path)) return void 0;
		return obj[path];
	}
	if (!keySeparator) return Object.prototype.hasOwnProperty.call(obj, path) ? obj[path] : void 0;
	const tokens = path.split(keySeparator);
	let current = obj;
	for (let i = 0; i < tokens.length;) {
		if (!current || typeof current !== "object") return;
		let next;
		let nextPath = "";
		for (let j = i; j < tokens.length; ++j) {
			if (j !== i) nextPath += keySeparator;
			nextPath += tokens[j];
			next = current[nextPath];
			if ((typeof next === "function" || nextPath === "__proto__") && !Object.prototype.hasOwnProperty.call(current, nextPath)) next = void 0;
			if (next !== void 0) {
				if ([
					"string",
					"number",
					"boolean"
				].includes(typeof next) && j < tokens.length - 1) continue;
				i += j - i + 1;
				break;
			}
		}
		current = next;
	}
	return current;
};
var getCleanedCode = (code) => code?.replace(/_/g, "-");
var consoleLogger = {
	type: "logger",
	log(args) {
		this.output("log", args);
	},
	warn(args) {
		this.output("warn", args);
	},
	error(args) {
		this.output("error", args);
	},
	output(type, args) {
		console?.[type]?.apply?.(console, args);
	}
};
var Logger = class Logger {
	constructor(concreteLogger, options = {}) {
		this.init(concreteLogger, options);
	}
	init(concreteLogger, options = {}) {
		this.prefix = options.prefix || "i18next:";
		this.logger = concreteLogger || consoleLogger;
		this.options = options;
		this.debug = options.debug;
		this.seen = /* @__PURE__ */ new Set();
	}
	log(...args) {
		return this.forward(args, "log", "", true);
	}
	warn(...args) {
		return this.forward(args, "warn", "", true);
	}
	error(...args) {
		return this.forward(args, "error", "");
	}
	deprecate(...args) {
		return this.forward(args, "warn", "WARNING DEPRECATED: ", true);
	}
	once(key, lvl, ...args) {
		if (!this.debug || this.seen.has(key) || this.seen.size >= 1e3) return null;
		this.seen.add(key);
		return this[lvl](...args);
	}
	forward(args, lvl, prefix, debugOnly) {
		if (debugOnly && !this.debug) return null;
		args = args.map((a) => isString$1(a) ? a.replace(/[\r\n\x00-\x1F\x7F]/g, " ") : a);
		if (isString$1(args[0])) args[0] = `${prefix}${this.prefix} ${args[0]}`;
		return this.logger[lvl](args);
	}
	create(moduleName) {
		return new Logger(this.logger, {
			prefix: `${this.prefix}:${moduleName}:`,
			...this.options
		});
	}
	clone(options) {
		options = options || this.options;
		options.prefix = options.prefix || this.prefix;
		return new Logger(this.logger, options);
	}
};
var baseLogger = new Logger();
var onceListeners = /* @__PURE__ */ new WeakSet();
var EventEmitter = class {
	constructor() {
		this.observers = {};
	}
	on(events, listener) {
		events.split(" ").forEach((event) => {
			if (!this.observers[event]) this.observers[event] = /* @__PURE__ */ new Map();
			const numListeners = this.observers[event].get(listener) || 0;
			this.observers[event].set(listener, numListeners + 1);
		});
		return this;
	}
	off(events, listener) {
		(typeof events === "string" ? events.split(" ") : [events]).forEach((event) => {
			if (!this.observers[event]) return;
			if (!listener) {
				delete this.observers[event];
				return;
			}
			this.observers[event].delete(listener);
			if (onceListeners.has(listener)) this.observers[event].forEach((_, observer) => {
				if (observer.listener === listener) this.observers[event].delete(observer);
			});
		});
	}
	once(event, listener) {
		const wrapper = (...args) => {
			this.off(event, wrapper);
			listener(...args);
		};
		wrapper.listener = listener;
		onceListeners.add(listener);
		this.on(event, wrapper);
		return this;
	}
	emit(event, ...args) {
		if (this.observers[event]) Array.from(this.observers[event].entries()).forEach(([observer, numTimesAdded]) => {
			for (let i = 0; i < numTimesAdded; i++) observer(...args);
		});
		if (this.observers["*"]) Array.from(this.observers["*"].entries()).forEach(([observer, numTimesAdded]) => {
			for (let i = 0; i < numTimesAdded; i++) observer(event, ...args);
		});
	}
};
var nonEmptyBundles = /* @__PURE__ */ new WeakSet();
var assertSeparateArguments = (method, ...args) => {
	if (args.some((a) => !isString$1(a))) throw new TypeError(`${method}: pass language, namespace${method === "addResource" ? " and key" : ""} as separate strings; the dotted form ('en.translation.key') was removed in i18next v27`);
};
var ResourceStore = class extends EventEmitter {
	constructor(data, options = {
		ns: ["translation"],
		defaultNS: "translation"
	}, logger = baseLogger) {
		super();
		this.data = data || {};
		this.options = options;
		this.logger = logger.create("resourceStore");
		if (this.options.keySeparator === void 0) this.options.keySeparator = ".";
		if (this.options.ignoreJSONStructure === void 0) this.options.ignoreJSONStructure = true;
	}
	addNamespaces(ns) {
		if (!this.options.ns.includes(ns)) this.options.ns.push(ns);
	}
	removeNamespaces(ns) {
		const index = this.options.ns.indexOf(ns);
		if (index > -1) this.options.ns.splice(index, 1);
	}
	getResource(lng, ns, key, options = {}) {
		const keySeparator = options.keySeparator !== void 0 ? options.keySeparator : this.options.keySeparator;
		const ignoreJSONStructure = options.ignoreJSONStructure !== void 0 ? options.ignoreJSONStructure : this.options.ignoreJSONStructure;
		const path = [lng, ns];
		if (key) {
			if (Array.isArray(key)) path.push(...key);
			else if (isString$1(key) && keySeparator) path.push(...key.split(keySeparator));
			else path.push(key);
		}
		const result = getPath(this.data, path);
		if (result != null || !ignoreJSONStructure || !isString$1(key)) return result;
		return deepFind(this.data?.[lng]?.[ns], key, keySeparator);
	}
	addResource(lng, ns, key, value, options = { silent: false }) {
		assertSeparateArguments("addResource", lng, ns, key);
		const keySeparator = options.keySeparator !== void 0 ? options.keySeparator : this.options.keySeparator;
		let path = [lng, ns];
		if (key) path = path.concat(keySeparator ? key.split(keySeparator) : key);
		this.addNamespaces(ns);
		setPath(this.data, path, value);
		if (!options.silent) this.emit("added", lng, ns, key, value);
	}
	addResources(lng, ns, resources, options = { silent: false }) {
		assertSeparateArguments("addResources", lng, ns);
		Object.keys(resources || {}).forEach((m) => {
			if (m === "__proto__" || m === "constructor") return;
			this.addResource(lng, ns, m, resources[m], { silent: true });
		});
		if (!options.silent) this.emit("added", lng, ns, resources);
	}
	addResourceBundle(lng, ns, resources, deep, overwrite, options = {
		silent: false,
		skipCopy: false
	}) {
		assertSeparateArguments("addResourceBundle", lng, ns);
		const path = [lng, ns];
		this.addNamespaces(ns);
		let pack = getPath(this.data, path) || {};
		if (!options.skipCopy) resources = JSON.parse(JSON.stringify(resources));
		if (deep) deepExtend(pack, resources, overwrite);
		else pack = {
			...pack,
			...resources
		};
		setPath(this.data, path, pack);
		if (!options.silent) this.emit("added", lng, ns, resources);
	}
	removeResourceBundle(lng, ns) {
		if (this.hasResourceBundle(lng, ns)) delete this.data[lng][ns];
		this.removeNamespaces(ns);
		this.emit("removed", lng, ns);
	}
	hasResourceBundle(lng, ns) {
		return this.getResource(lng, ns) !== void 0;
	}
	getResourceBundle(lng, ns) {
		if (!ns) ns = this.options.defaultNS;
		return this.getResource(lng, ns);
	}
	getDataByLanguage(lng) {
		return this.data[lng];
	}
	hasLanguageSomeTranslations(lng) {
		const data = this.getDataByLanguage(lng);
		return !!(data && Object.keys(data) || []).find((v) => {
			const bundle = data[v];
			if (nonEmptyBundles.has(bundle)) return true;
			if (!bundle || Object.keys(bundle).length === 0) return false;
			if (typeof bundle === "object") nonEmptyBundles.add(bundle);
			return true;
		});
	}
	toJSON() {
		return this.data;
	}
};
var PATH_KEY = Symbol("i18next/PATH_KEY");
function createProxy() {
	const state = [];
	const handler = Object.create(null);
	let proxy;
	handler.get = (target, key) => {
		proxy?.revoke?.();
		if (key === PATH_KEY) return state;
		state.push(key);
		proxy = Proxy.revocable(target, handler);
		return proxy.proxy;
	};
	return Proxy.revocable(Object.create(null), handler).proxy;
}
function keysFromSelector(selector, opts) {
	const { [PATH_KEY]: path } = selector(createProxy());
	const keySeparator = opts?.keySeparator || ".";
	const nsSeparator = opts?.nsSeparator ?? ":";
	const strict = opts?.enableSelector === "strict";
	if (path.length > 1 && nsSeparator) {
		const ns = opts?.ns;
		const nsList = strict ? Array.isArray(ns) ? ns : ns ? [ns] : null : Array.isArray(ns) ? ns : null;
		if (nsList) {
			if ((strict ? nsList : nsList.length > 1 ? nsList.slice(1) : []).includes(path[0])) return `${path[0]}${nsSeparator}${path.slice(1).join(keySeparator)}`;
		}
	}
	return path.join(keySeparator);
}
var shouldHandleAsObject = (res) => !isString$1(res) && typeof res !== "boolean" && typeof res !== "number";
var Translator = class Translator extends EventEmitter {
	constructor(services, options = {}) {
		super();
		copy([
			"resourceStore",
			"languageUtils",
			"pluralResolver",
			"interpolator",
			"backendConnector",
			"i18nFormat",
			"utils",
			"postProcessors"
		], services, this);
		this.options = options;
		if (this.options.keySeparator === void 0) this.options.keySeparator = ".";
		this.logger = (services.logger || baseLogger).create("translator");
		this.checkedLoadedFor = {};
	}
	changeLanguage(lng) {
		if (lng) this.language = lng;
	}
	exists(key, o = { interpolation: {} }) {
		const opt = { ...o };
		if (key == null) return false;
		const resolved = this.resolve(key, opt);
		if (resolved?.res === void 0) return false;
		const isObject = shouldHandleAsObject(resolved.res);
		if (opt.returnObjects === false && isObject) return false;
		return true;
	}
	extractFromKey(key, opt) {
		let nsSeparator = opt.nsSeparator !== void 0 ? opt.nsSeparator : this.options.nsSeparator;
		if (nsSeparator === void 0) nsSeparator = ":";
		const keySeparator = opt.keySeparator !== void 0 ? opt.keySeparator : this.options.keySeparator;
		let namespaces = opt.ns || this.options.defaultNS || [];
		const wouldCheckForNsInKey = nsSeparator && key.includes(nsSeparator);
		const seemsNaturalLanguage = !this.options.userDefinedKeySeparator && !opt.keySeparator && !this.options.userDefinedNsSeparator && !opt.nsSeparator && !looksLikeObjectPath(key, nsSeparator, keySeparator);
		if (wouldCheckForNsInKey && !seemsNaturalLanguage) {
			const m = key.match(this.interpolator.nestingRegexp);
			if (m && m.length > 0) return {
				key,
				namespaces: isString$1(namespaces) ? [namespaces] : namespaces
			};
			const parts = key.split(nsSeparator);
			if (nsSeparator !== keySeparator || nsSeparator === keySeparator && this.options.ns.includes(parts[0])) namespaces = parts.shift();
			key = parts.join(keySeparator === false ? nsSeparator : keySeparator);
		}
		return {
			key,
			namespaces: isString$1(namespaces) ? [namespaces] : namespaces
		};
	}
	translate(keys, o, lastKey) {
		let opt = typeof o === "object" ? { ...o } : o;
		if (typeof opt !== "object" && this.options.overloadTranslationOptionHandler) opt = this.options.overloadTranslationOptionHandler(arguments);
		if (typeof opt === "object") opt = { ...opt };
		if (!opt) opt = {};
		if (keys == null) return "";
		if (typeof keys === "function") keys = keysFromSelector(keys, {
			...this.options,
			...opt
		});
		if (!Array.isArray(keys)) keys = [String(keys)];
		keys = keys.map((k) => typeof k === "function" ? keysFromSelector(k, {
			...this.options,
			...opt
		}) : String(k));
		const returnDetails = opt.returnDetails !== void 0 ? opt.returnDetails : this.options.returnDetails;
		const keySeparator = opt.keySeparator !== void 0 ? opt.keySeparator : this.options.keySeparator;
		const { key, namespaces } = this.extractFromKey(keys[keys.length - 1], opt);
		const namespace = namespaces[namespaces.length - 1];
		let nsSeparator = opt.nsSeparator !== void 0 ? opt.nsSeparator : this.options.nsSeparator;
		if (nsSeparator === void 0) nsSeparator = ":";
		const lng = opt.lng || this.language;
		const appendNamespaceToCIMode = opt.appendNamespaceToCIMode || this.options.appendNamespaceToCIMode;
		if (lng?.toLowerCase() === "cimode") {
			if (appendNamespaceToCIMode) {
				if (returnDetails) return {
					res: `${namespace}${nsSeparator}${key}`,
					usedKey: key,
					exactUsedKey: key,
					usedLng: lng,
					usedNS: namespace,
					usedParams: this.getUsedParamsDetails(opt)
				};
				return `${namespace}${nsSeparator}${key}`;
			}
			if (returnDetails) return {
				res: key,
				usedKey: key,
				exactUsedKey: key,
				usedLng: lng,
				usedNS: namespace,
				usedParams: this.getUsedParamsDetails(opt)
			};
			return key;
		}
		const resolved = this.resolve(keys, opt);
		let res = resolved?.res;
		const resUsedKey = resolved?.usedKey || key;
		const resExactUsedKey = resolved?.exactUsedKey || key;
		const noObject = [
			"[object Number]",
			"[object Function]",
			"[object RegExp]"
		];
		const joinArrays = opt.joinArrays !== void 0 ? opt.joinArrays : this.options.joinArrays;
		const handleAsObjectInI18nFormat = !this.i18nFormat || this.i18nFormat.handleAsObject;
		const needsPluralHandling = opt.count !== void 0 && !isString$1(opt.count);
		const hasDefaultValue = Translator.hasDefaultValue(opt);
		const defaultValueSuffix = needsPluralHandling ? this.pluralResolver.getSuffix(lng, opt.count, opt) : "";
		const defaultValueSuffixOrdinalFallback = opt.ordinal && needsPluralHandling ? this.pluralResolver.getSuffix(lng, opt.count, { ordinal: false }) : "";
		const needsZeroSuffixLookup = needsPluralHandling && !opt.ordinal && opt.count === 0;
		const sep = this.options.pluralSeparator;
		const defaultValue = needsZeroSuffixLookup && opt[`defaultValue${sep}zero`] || opt[`defaultValue${defaultValueSuffix}`] || opt[`defaultValue${defaultValueSuffixOrdinalFallback}`] || (opt.defaultValue ?? (needsPluralHandling ? opt[`defaultValue${opt.ordinal ? `${sep}ordinal${sep}` : sep}other`] : void 0));
		let resForObjHndl = res;
		if (handleAsObjectInI18nFormat && !res && hasDefaultValue) resForObjHndl = defaultValue;
		const handleAsObject = shouldHandleAsObject(resForObjHndl);
		const resType = Object.prototype.toString.apply(resForObjHndl);
		const isObjectHit = handleAsObjectInI18nFormat && resForObjHndl && handleAsObject && !noObject.includes(resType) && !(isString$1(joinArrays) && Array.isArray(resForObjHndl));
		const objectNotReturned = isObjectHit && !opt.returnObjects && !this.options.returnObjects;
		if (objectNotReturned && this.options.returnedObjectHandler) {
			const r = this.options.returnedObjectHandler(resUsedKey, resForObjHndl, {
				...opt,
				ns: namespaces
			});
			if (returnDetails) {
				resolved.res = r;
				resolved.usedParams = this.getUsedParamsDetails(opt);
				return resolved;
			}
			return r;
		}
		if (objectNotReturned) this.logger.warn("accessing an object - but returnObjects options is not enabled!");
		if (isObjectHit && !objectNotReturned) {
			if (keySeparator) {
				const resTypeIsArray = Array.isArray(resForObjHndl);
				const copy = resTypeIsArray ? [] : {};
				const newKeyToUse = resTypeIsArray ? resExactUsedKey : resUsedKey;
				for (const m in resForObjHndl) if (Object.prototype.hasOwnProperty.call(resForObjHndl, m)) {
					const deepKey = `${newKeyToUse}${keySeparator}${m}`;
					if (hasDefaultValue && !res) copy[m] = this.translate(deepKey, {
						...opt,
						defaultValue: shouldHandleAsObject(defaultValue) ? defaultValue[m] : void 0,
						joinArrays: false,
						ns: namespaces
					});
					else copy[m] = this.translate(deepKey, {
						...opt,
						joinArrays: false,
						ns: namespaces
					});
					if (copy[m] === deepKey) copy[m] = resForObjHndl[m];
				}
				res = copy;
			}
		} else if (handleAsObjectInI18nFormat && isString$1(joinArrays) && Array.isArray(res)) {
			res = res.join(joinArrays);
			if (res) res = this.extendTranslation(res, keys, opt, resolved, lastKey);
		} else {
			let usedDefault = false;
			let usedKey = false;
			if (objectNotReturned) res = void 0;
			if (!this.isValidLookup(res) && hasDefaultValue && !(objectNotReturned && shouldHandleAsObject(defaultValue))) {
				usedDefault = true;
				res = defaultValue;
			}
			if (!this.isValidLookup(res) && !(usedDefault && res === "")) {
				usedKey = true;
				res = key;
			}
			const resForMissing = (opt.missingKeyNoValueFallbackToKey || this.options.missingKeyNoValueFallbackToKey) && usedKey ? void 0 : res;
			const updateMissing = hasDefaultValue && defaultValue !== res && this.options.updateMissing;
			if (!objectNotReturned && (usedKey || usedDefault || updateMissing)) {
				this.logger.log(updateMissing ? "updateKey" : "missingKey", lng, namespace, needsPluralHandling && !updateMissing ? `${key}${this.pluralResolver.getSuffix(lng, opt.count, opt)}` : key, updateMissing ? defaultValue : res);
				if (keySeparator) {
					const fk = this.resolve(key, {
						...opt,
						keySeparator: false
					});
					if (fk && fk.res) this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.");
				}
				let lngs = [];
				const fallbackLngs = this.languageUtils.getFallbackCodes(this.options.fallbackLng, opt.lng || this.language);
				if (this.options.saveMissingTo === "fallback" && fallbackLngs && fallbackLngs[0]) for (let i = 0; i < fallbackLngs.length; i++) lngs.push(fallbackLngs[i]);
				else if (this.options.saveMissingTo === "all") lngs = this.languageUtils.toResolveHierarchy(opt.lng || this.language);
				else lngs.push(opt.lng || this.language);
				const send = (l, k, specificDefaultValue) => {
					const defaultForMissing = hasDefaultValue && specificDefaultValue !== res ? specificDefaultValue : resForMissing;
					if (this.options.missingKeyHandler) this.options.missingKeyHandler(l, namespace, k, defaultForMissing, updateMissing, opt);
					else if (this.backendConnector?.saveMissing) this.backendConnector.saveMissing(l, namespace, k, defaultForMissing, updateMissing, opt, void 0, this.utils?.hasLoadedNamespace);
					this.emit("missingKey", l, namespace, k, res);
				};
				if (this.options.saveMissing) {
					if (this.options.saveMissingPlurals && needsPluralHandling) lngs.forEach((language) => {
						const suffixes = this.pluralResolver.getSuffixes(language, opt);
						if (needsZeroSuffixLookup && opt[`defaultValue${this.options.pluralSeparator}zero`] && !suffixes.includes(`${this.options.pluralSeparator}zero`)) suffixes.push(`${this.options.pluralSeparator}zero`);
						suffixes.forEach((suffix) => {
							send([language], key + suffix, opt[`defaultValue${suffix}`] || defaultValue);
						});
					});
					else send(lngs, key, defaultValue);
				}
			}
			res = this.extendTranslation(res, keys, opt, resolved, lastKey);
			if (usedKey && res === key && this.options.appendNamespaceToMissingKey) res = `${namespace}${nsSeparator}${key}`;
			if ((usedKey || usedDefault) && this.options.parseMissingKeyHandler) res = this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey ? `${namespace}${nsSeparator}${key}` : key, usedDefault ? res : void 0, opt);
		}
		if (returnDetails) {
			resolved.res = res;
			resolved.usedParams = this.getUsedParamsDetails(opt);
			return resolved;
		}
		return res;
	}
	extendTranslation(res, key, opt, resolved, lastKey) {
		if (this.i18nFormat?.parse) res = this.i18nFormat.parse(res, {
			...this.options.interpolation.defaultVariables,
			...opt
		}, opt.lng || this.language || resolved.usedLng, resolved.usedNS, resolved.usedKey, { resolved });
		else if (!opt.skipInterpolation) {
			if (opt.interpolation) this.interpolator.init({
				...opt,
				interpolation: {
					...this.options.interpolation,
					...opt.interpolation
				}
			});
			const skipOnVariables = isString$1(res) && (opt?.interpolation?.skipOnVariables !== void 0 ? opt.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables);
			let nestBef;
			if (skipOnVariables) {
				const nb = res.includes(this.interpolator.nestingPrefixText) ? res.match(this.interpolator.nestingRegexp) : null;
				nestBef = nb && nb.length;
			}
			let data = opt.replace && !isString$1(opt.replace) ? opt.replace : opt;
			if (this.options.interpolation.defaultVariables) data = {
				...this.options.interpolation.defaultVariables,
				...data
			};
			res = this.interpolator.interpolate(res, data, opt.lng || this.language || resolved.usedLng, opt);
			if (skipOnVariables) {
				const na = res.includes(this.interpolator.nestingPrefixText) ? res.match(this.interpolator.nestingRegexp) : null;
				const nestAft = na && na.length;
				if (nestBef < nestAft) opt.nest = false;
			}
			if (!opt.lng && resolved && resolved.res) opt.lng = this.language || resolved.usedLng;
			if (opt.nest !== false) res = this.interpolator.nest(res, (...args) => {
				if (lastKey?.[0] === args[0] && !opt.context) {
					this.logger.warn(`It seems you are nesting recursively key: ${args[0]} in key: ${key[0]}`);
					return null;
				}
				return this.translate(...args, key);
			}, opt);
			if (opt.interpolation) this.interpolator.reset();
		}
		const postProcess = opt.postProcess || this.options.postProcess;
		const postProcessorNames = isString$1(postProcess) ? [postProcess] : postProcess;
		if (res != null && postProcessorNames?.length && opt.applyPostProcessor !== false) {
			const ppOptions = this.options?.postProcessPassResolved ? {
				i18nResolved: {
					...resolved,
					usedParams: this.getUsedParamsDetails(opt)
				},
				...opt
			} : opt;
			postProcessorNames.forEach((name) => {
				const processor = this.postProcessors?.[name];
				if (!processor) {
					this.logger.once(`postProcess:${name}`, "warn", `postProcess: '${name}' is not registered on this i18next instance; call use() with it on this instance`);
					return;
				}
				res = processor.process(res, key, ppOptions, this) ?? res;
			});
		}
		return res;
	}
	resolve(keys, opt = {}) {
		let found;
		let usedKey;
		let exactUsedKey;
		let usedLng;
		let usedNS;
		if (isString$1(keys)) keys = [keys];
		if (Array.isArray(keys)) keys = keys.map((k) => typeof k === "function" ? keysFromSelector(k, {
			...this.options,
			...opt
		}) : k);
		keys.forEach((k) => {
			if (this.isValidLookup(found)) return;
			const extracted = this.extractFromKey(k, opt);
			const key = extracted.key;
			usedKey = key;
			let namespaces = extracted.namespaces;
			if (this.options.fallbackNS) namespaces = namespaces.concat(this.options.fallbackNS);
			const needsPluralHandling = opt.count !== void 0 && !isString$1(opt.count);
			const needsZeroSuffixLookup = needsPluralHandling && !opt.ordinal && opt.count === 0;
			const needsContextHandling = opt.context !== void 0 && (isString$1(opt.context) || typeof opt.context === "number") && opt.context !== "";
			const codes = opt.lngs ? opt.lngs : this.languageUtils.toResolveHierarchy(opt.lng || this.language, opt.fallbackLng);
			namespaces.forEach((ns) => {
				if (this.isValidLookup(found)) return;
				usedNS = ns;
				if (!this.checkedLoadedFor[`${codes[0]}-${ns}`] && this.utils?.hasLoadedNamespace && !this.utils?.hasLoadedNamespace(usedNS)) {
					this.checkedLoadedFor[`${codes[0]}-${ns}`] = true;
					this.logger.warn(`key "${usedKey}" for languages "${codes.join(", ")}" won't get resolved as namespace "${usedNS}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");
				}
				codes.forEach((code) => {
					if (this.isValidLookup(found)) return;
					usedLng = code;
					const finalKeys = [key];
					if (this.i18nFormat?.addLookupKeys) this.i18nFormat.addLookupKeys(finalKeys, key, code, ns, opt);
					else {
						let pluralSuffix;
						if (needsPluralHandling) pluralSuffix = this.pluralResolver.getSuffix(code, opt.count, opt);
						const zeroSuffix = `${this.options.pluralSeparator}zero`;
						const ordinalPrefix = `${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;
						if (needsPluralHandling) {
							if (opt.ordinal && pluralSuffix.startsWith(ordinalPrefix)) finalKeys.push(key + pluralSuffix.replace(ordinalPrefix, this.options.pluralSeparator));
							finalKeys.push(key + pluralSuffix);
							if (needsZeroSuffixLookup) finalKeys.push(key + zeroSuffix);
						}
						if (needsContextHandling) {
							const contextKey = `${key}${this.options.contextSeparator || "_"}${opt.context}`;
							finalKeys.push(contextKey);
							if (needsPluralHandling) {
								if (opt.ordinal && pluralSuffix.startsWith(ordinalPrefix)) finalKeys.push(contextKey + pluralSuffix.replace(ordinalPrefix, this.options.pluralSeparator));
								finalKeys.push(contextKey + pluralSuffix);
								if (needsZeroSuffixLookup) finalKeys.push(contextKey + zeroSuffix);
							}
						}
						if (needsPluralHandling) {
							const otherSuffix = `${opt.ordinal ? ordinalPrefix : this.options.pluralSeparator}other`;
							if (pluralSuffix !== otherSuffix) {
								if (needsContextHandling) finalKeys.unshift(`${key}${this.options.contextSeparator || "_"}${opt.context}${otherSuffix}`);
								finalKeys.unshift(key + otherSuffix);
							}
						}
					}
					let possibleKey;
					while (possibleKey = finalKeys.pop()) if (!this.isValidLookup(found)) {
						exactUsedKey = possibleKey;
						found = this.getResource(code, ns, possibleKey, opt);
					}
				});
			});
		});
		return {
			res: found,
			usedKey,
			exactUsedKey,
			usedLng,
			usedNS
		};
	}
	isValidLookup(res) {
		return res !== void 0 && !(!this.options.returnNull && res === null) && !(!this.options.returnEmptyString && res === "");
	}
	getResource(code, ns, key, options = {}) {
		if (this.i18nFormat?.getResource) return this.i18nFormat.getResource(code, ns, key, options);
		return this.resourceStore.getResource(code, ns, key, options);
	}
	getUsedParamsDetails(options = {}) {
		const optionsKeys = [
			"defaultValue",
			"ordinal",
			"context",
			"replace",
			"lng",
			"lngs",
			"fallbackLng",
			"ns",
			"keySeparator",
			"nsSeparator",
			"returnObjects",
			"returnDetails",
			"joinArrays",
			"postProcess",
			"interpolation"
		];
		const useOptionsReplaceForData = options.replace && !isString$1(options.replace);
		let data = useOptionsReplaceForData ? options.replace : options;
		if (useOptionsReplaceForData && typeof options.count !== "undefined") data = {
			...data,
			count: options.count
		};
		if (this.options.interpolation.defaultVariables) data = {
			...this.options.interpolation.defaultVariables,
			...data
		};
		if (!useOptionsReplaceForData) {
			data = { ...data };
			for (const key of optionsKeys) delete data[key];
		}
		return data;
	}
	static hasDefaultValue(options) {
		const prefix = "defaultValue";
		for (const option in options) if (Object.prototype.hasOwnProperty.call(options, option) && option.startsWith(prefix) && void 0 !== options[option]) return true;
		return false;
	}
};
var LanguageUtil = class {
	constructor(options, logger = baseLogger) {
		this.options = options;
		this.supportedLngs = this.options.supportedLngs || false;
		this.logger = logger.create("languageUtils");
		this.resolveHierarchyCache = {};
		this.formattedCodes = /* @__PURE__ */ new Map();
	}
	clearCache() {
		this.resolveHierarchyCache = {};
		this.formattedCodes.clear();
	}
	getScriptPartFromCode(code) {
		code = getCleanedCode(code);
		if (!code || !code.includes("-")) return null;
		const p = code.split("-");
		if (p.length === 2) return null;
		p.pop();
		if (p[p.length - 1].toLowerCase() === "x") return null;
		return this.formatLanguageCode(p.join("-"));
	}
	getLanguagePartFromCode(code) {
		code = getCleanedCode(code);
		if (!code || !code.includes("-")) return code;
		const p = code.split("-");
		return this.formatLanguageCode(p[0]);
	}
	formatLanguageCode(code) {
		if (!isString$1(code)) return code;
		let formatted = this.formattedCodes.get(code);
		if (formatted !== void 0) return formatted;
		formatted = this.formatUncached(code);
		if (this.formattedCodes.size >= 1e3) this.formattedCodes.clear();
		this.formattedCodes.set(code, formatted);
		return formatted;
	}
	formatUncached(code) {
		const hasSubtags = code.includes("-");
		if (hasSubtags || this.options.cleanCode !== false) {
			let canonical;
			try {
				canonical = Intl.getCanonicalLocales(code)[0];
			} catch (e) {}
			if (canonical && (hasSubtags || canonical.toLowerCase() === code.toLowerCase())) return this.options.lowerCaseLng ? canonical.toLowerCase() : canonical;
			if (canonical) return code.toLowerCase();
		}
		return this.options.lowerCaseLng || this.options.cleanCode && !hasSubtags ? code.toLowerCase() : code;
	}
	isSupportedCode(code) {
		if (this.options.load === "languageOnly" || this.options.nonExplicitSupportedLngs) code = this.getLanguagePartFromCode(code);
		if (!this.supportedLngs || !this.supportedLngs.length) return true;
		if (!Array.isArray(this.supportedLngs)) return this.supportedLngs.includes(code);
		const formatted = this.formatLanguageCode(code);
		return this.supportedLngs.some((supportedLng) => this.formatLanguageCode(supportedLng) === formatted);
	}
	getBestMatchFromCodes(codes) {
		if (!codes) return null;
		let found;
		codes.forEach((code) => {
			if (found) return;
			const cleanedLng = this.formatLanguageCode(code);
			if (!this.options.supportedLngs || this.isSupportedCode(cleanedLng)) found = cleanedLng;
		});
		if (!found && this.options.supportedLngs) codes.forEach((code) => {
			if (found) return;
			const lngScOnly = this.getScriptPartFromCode(code);
			if (this.isSupportedCode(lngScOnly)) return found = lngScOnly;
			const lngOnly = this.getLanguagePartFromCode(code);
			if (this.isSupportedCode(lngOnly)) return found = lngOnly;
			found = this.options.supportedLngs.map((supportedLng) => this.formatLanguageCode(supportedLng)).find((supportedLng) => {
				if (supportedLng === lngOnly) return true;
				if (!supportedLng.includes("-") && !lngOnly.includes("-")) return false;
				if (supportedLng.includes("-") && !lngOnly.includes("-") && supportedLng.slice(0, supportedLng.indexOf("-")) === lngOnly) return true;
				return false;
			});
		});
		if (!found) found = this.getFallbackCodes(this.options.fallbackLng)[0];
		return found;
	}
	getFallbackCodes(fallbacks, code) {
		if (!fallbacks) return [];
		if (typeof fallbacks === "function") fallbacks = fallbacks(code);
		if (isString$1(fallbacks)) fallbacks = [fallbacks];
		if (Array.isArray(fallbacks)) return fallbacks;
		const getOwnFallback = (key) => Object.prototype.hasOwnProperty.call(fallbacks, key) ? fallbacks[key] : void 0;
		if (!code) return getOwnFallback("default") || [];
		let found = getOwnFallback(code);
		if (!found) found = getOwnFallback(this.getScriptPartFromCode(code));
		if (!found) found = getOwnFallback(this.formatLanguageCode(code));
		if (!found) found = getOwnFallback(this.getLanguagePartFromCode(code));
		if (!found) found = getOwnFallback("default");
		return found || [];
	}
	toResolveHierarchy(code, fallbackCode) {
		const fallbackLng = this.options.fallbackLng;
		const fallbackLngKey = Array.isArray(fallbackLng) ? fallbackLng.join("|") : fallbackLng;
		if (fallbackLngKey !== this._cachedFallbackLng) {
			this.resolveHierarchyCache = {};
			this._cachedFallbackLng = fallbackLngKey;
		}
		const hasCacheableFallback = fallbackCode === void 0 || fallbackCode === false || isString$1(fallbackCode);
		const usesUncacheableOptionsFallback = fallbackCode === void 0 && typeof this.options.fallbackLng === "function";
		const cacheable = isString$1(code) && hasCacheableFallback && !usesUncacheableOptionsFallback;
		let cacheKey = null;
		if (cacheable) {
			let fallbackCacheKey;
			if (fallbackCode === void 0) fallbackCacheKey = "undefined";
			else if (fallbackCode === false) fallbackCacheKey = "boolean:false";
			else fallbackCacheKey = `string:${fallbackCode}`;
			cacheKey = `${code.length}:${code}|${fallbackCacheKey}`;
		}
		if (cacheKey !== null) {
			const cached = this.resolveHierarchyCache[cacheKey];
			if (cached !== void 0) return cached.slice();
		}
		const fallbackCodes = this.getFallbackCodes((fallbackCode === false ? [] : fallbackCode) || this.options.fallbackLng || [], code);
		const codes = [];
		const addCode = (c) => {
			if (!c) return;
			if (this.isSupportedCode(c)) codes.push(c);
			else this.logger.warn(`rejecting language code not found in supportedLngs: ${c}`);
		};
		if (isString$1(code) && (code.includes("-") || code.includes("_"))) {
			if (this.options.load !== "languageOnly") addCode(this.formatLanguageCode(code));
			if (this.options.load !== "languageOnly" && this.options.load !== "currentOnly") addCode(this.getScriptPartFromCode(code));
			if (this.options.load !== "currentOnly") addCode(this.getLanguagePartFromCode(code));
		} else if (isString$1(code)) addCode(this.formatLanguageCode(code));
		fallbackCodes.forEach((fc) => {
			const formattedFc = this.formatLanguageCode(fc);
			if (!codes.includes(formattedFc)) addCode(formattedFc);
		});
		if (cacheKey !== null) {
			if (Object.keys(this.resolveHierarchyCache).length >= 1e3) this.resolveHierarchyCache = {};
			this.resolveHierarchyCache[cacheKey] = codes;
			return codes.slice();
		}
		return codes;
	}
};
var suffixesOrder = {
	zero: 0,
	one: 1,
	two: 2,
	few: 3,
	many: 4,
	other: 5
};
var dummyRule = {
	select: (count) => count === 1 ? "one" : "other",
	resolvedOptions: () => ({ pluralCategories: ["one", "other"] })
};
var PluralResolver = class {
	constructor(languageUtils, options = {}, logger = baseLogger) {
		this.languageUtils = languageUtils;
		this.options = options;
		this.logger = logger.create("pluralResolver");
		this.pluralRulesCache = {};
	}
	clearCache() {
		this.pluralRulesCache = {};
	}
	getRule(code, options = {}) {
		const cleanedCode = getCleanedCode(code === "dev" ? "en" : code);
		const type = options.ordinal ? "ordinal" : "cardinal";
		const cacheKey = JSON.stringify({
			cleanedCode,
			type
		});
		if (cacheKey in this.pluralRulesCache) return this.pluralRulesCache[cacheKey];
		let rule;
		try {
			rule = new Intl.PluralRules(cleanedCode, { type });
		} catch (err) {
			if (typeof Intl === "undefined") {
				this.logger.error("No Intl support, please use an Intl polyfill!");
				return dummyRule;
			}
			if (!code.match(/-|_/)) return dummyRule;
			const lngPart = this.languageUtils.getLanguagePartFromCode(code);
			rule = this.getRule(lngPart, options);
		}
		if (Object.keys(this.pluralRulesCache).length >= 1e3) this.pluralRulesCache = {};
		this.pluralRulesCache[cacheKey] = rule;
		return rule;
	}
	needsPlural(code, options = {}) {
		let rule = this.getRule(code, options);
		if (!rule) rule = this.getRule("dev", options);
		return rule?.resolvedOptions().pluralCategories.length > 1;
	}
	getPluralFormsOfKey(code, key, options = {}) {
		return this.getSuffixes(code, options).map((suffix) => `${key}${suffix}`);
	}
	getSuffixes(code, options = {}) {
		let rule = this.getRule(code, options);
		if (!rule) rule = this.getRule("dev", options);
		if (!rule) return [];
		return rule.resolvedOptions().pluralCategories.sort((pluralCategory1, pluralCategory2) => suffixesOrder[pluralCategory1] - suffixesOrder[pluralCategory2]).map((pluralCategory) => `${this.options.prepend}${options.ordinal ? `ordinal${this.options.prepend}` : ""}${pluralCategory}`);
	}
	getSuffix(code, count, options = {}) {
		const rule = this.getRule(code, options);
		if (rule) return `${this.options.prepend}${options.ordinal ? `ordinal${this.options.prepend}` : ""}${rule.select(count)}`;
		this.logger.warn(`no plural rule found for: ${code}`);
		return this.getSuffix("dev", count, options);
	}
};
var deepFindWithDefaults = (data, defaultData, key, keySeparator = ".", ignoreJSONStructure = true) => {
	let path = getPathWithDefaults(data, defaultData, key);
	if (path == null && ignoreJSONStructure && isString$1(key)) {
		path = deepFind(data, key, keySeparator);
		if (path === void 0) path = deepFind(defaultData, key, keySeparator);
	}
	return path;
};
var escapeNestingOptionsValue = (value) => makeString(value).replace(/["'\\&<>\u0000-\u001f]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, "0")}`);
var Interpolator = class {
	constructor(options = {}, logger = baseLogger) {
		this.logger = logger.create("interpolator");
		this.options = options;
		this.format = options?.interpolation?.format || ((value) => value);
		this.init(options);
	}
	init(options = {}) {
		if (!options.interpolation) options.interpolation = { escapeValue: true };
		const { escape: escape$1, escapeValue, useRawValueToEscape, prefix, suffix, formatSeparator, unescapeSuffix, unescapePrefix, nestingPrefix, nestingSuffix, nestingOptionsSeparator, maxReplaces, alwaysFormat } = options.interpolation;
		this.escape = escape$1 !== void 0 ? escape$1 : escape;
		this.escapeValue = escapeValue !== void 0 ? escapeValue : true;
		this.useRawValueToEscape = useRawValueToEscape !== void 0 ? useRawValueToEscape : false;
		this.prefix = prefix ? regexEscape(prefix) : "{{";
		this.suffix = suffix ? regexEscape(suffix) : "}}";
		this.formatSeparator = formatSeparator || ",";
		this.unescapePrefix = unescapeSuffix ? "" : unescapePrefix ? regexEscape(unescapePrefix) : "-";
		this.unescapeSuffix = this.unescapePrefix ? "" : unescapeSuffix ? regexEscape(unescapeSuffix) : "";
		this.prefixText = prefix || "{{";
		this.nestingPrefixText = nestingPrefix || "$t(";
		this.nestingPrefix = regexEscape(nestingPrefix || "$t(");
		this.nestingSuffix = regexEscape(nestingSuffix || ")");
		this.nestingOptionsSeparator = nestingOptionsSeparator || ",";
		this.maxReplaces = maxReplaces || 1e3;
		this.alwaysFormat = alwaysFormat !== void 0 ? alwaysFormat : false;
		this.resetRegExp();
	}
	reset() {
		if (this.options) this.init(this.options);
	}
	resetRegExp() {
		const getOrResetRegExp = (existingRegExp, pattern) => {
			if (existingRegExp?.source === pattern) {
				existingRegExp.lastIndex = 0;
				return existingRegExp;
			}
			return new RegExp(pattern, "g");
		};
		this.regexp = getOrResetRegExp(this.regexp, `${this.prefix}(.+?)${this.suffix}`);
		this.regexpUnescape = getOrResetRegExp(this.regexpUnescape, `${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`);
		this.nestingRegexp = getOrResetRegExp(this.nestingRegexp, `${this.nestingPrefix}((?:[^()"']|"[^"]*"|'[^']*'|\\((?:[^()"']|"[^"]*"|'[^']*')*\\))*?)${this.nestingSuffix}`);
	}
	interpolate(str, data, lng, options, escape) {
		let match;
		let value;
		let replaces;
		const original = str;
		const defaultData = this.options && this.options.interpolation && this.options.interpolation.defaultVariables || {};
		const handleFormat = (key) => {
			if (!key.includes(this.formatSeparator)) {
				const path = deepFindWithDefaults(data, defaultData, key, this.options.keySeparator, this.options.ignoreJSONStructure);
				return this.alwaysFormat ? this.format(path, void 0, lng, {
					...options,
					...data,
					interpolationkey: key
				}) : path;
			}
			const p = key.split(this.formatSeparator);
			const k = p.shift().trim();
			const f = p.join(this.formatSeparator).trim();
			return this.format(deepFindWithDefaults(data, defaultData, k, this.options.keySeparator, this.options.ignoreJSONStructure), f, lng, {
				...options,
				...data,
				interpolationkey: k
			});
		};
		this.resetRegExp();
		if (typeof str === "string" && /\$t\([^)]*\{[^}]*\{\{-/.test(str)) this.logger.warn("nesting options string contains a variable inserted unescaped with {{- }}: if its value is attacker-controlled it can inject additional nesting options (e.g. redirect lng/ns). Use {{var}} there, which is escaped for the options, or sanitise untrusted input before passing it to t().");
		const missingInterpolationHandler = options?.missingInterpolationHandler || this.options.missingInterpolationHandler;
		const skipOnVariables = options?.interpolation?.skipOnVariables !== void 0 ? options.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables;
		if (isString$1(str) && !str.includes(this.prefixText)) return str;
		if (!escape) {
			escape = (val) => this.escapeValue ? this.escape(val) : val;
			if (isString$1(str) && str.includes(this.nestingPrefixText)) {
				const nestingRegexp = new RegExp(this.nestingRegexp);
				const optionsRegexp = new RegExp(`${regexEscape(this.nestingOptionsSeparator)}[ ]*{`);
				let out = "";
				let lastEnd = 0;
				let nesting;
				while (nesting = nestingRegexp.exec(str)) {
					const inner = nesting.index + this.nestingPrefixText.length;
					const opts = optionsRegexp.exec(nesting[1]);
					const start = opts ? inner + opts.index + opts[0].length - 1 : -1;
					const end = inner + nesting[1].lastIndexOf("}") + 1;
					if (start !== -1 && end > start && !str.startsWith(this.prefixText, start)) {
						out += this.interpolate(str.slice(lastEnd, start), data, lng, options, escape) + str.slice(start, end);
						lastEnd = end;
					}
				}
				if (lastEnd) return out + this.interpolate(str.slice(lastEnd), data, lng, options, escape);
			}
		}
		const todos = [{
			regex: this.regexpUnescape,
			safeValue: (val) => val
		}, {
			regex: this.regexp,
			safeValue: escape
		}];
		const unescapedValues = [];
		let shift = 0;
		todos.forEach((todo) => {
			replaces = 0;
			while (match = todo.regex.exec(str)) {
				const at = match.index - shift;
				const written = unescapedValues.find(([start, end]) => at >= start && at < end);
				if (written) {
					todo.regex.lastIndex = written[1] + shift;
					continue;
				}
				const matchedVar = match[1].trim();
				value = handleFormat(matchedVar);
				if (value === void 0) {
					if (typeof missingInterpolationHandler === "function") {
						const temp = missingInterpolationHandler(str, match, options);
						value = isString$1(temp) ? temp : "";
					} else if (options && Object.prototype.hasOwnProperty.call(options, matchedVar.split(this.formatSeparator)[0].trim())) value = "";
					else if (skipOnVariables) {
						if (this.logger.debug) this.logger.once(`${original}\u0000${match[0]}`, "warn", `missed to pass in variable ${matchedVar} for interpolating ${original}`);
						value = match[0];
						continue;
					} else {
						this.logger.warn(`missed to pass in variable ${matchedVar} for interpolating ${str}`);
						value = "";
					}
				} else if (!isString$1(value) && !this.useRawValueToEscape) value = makeString(value);
				const safeValue = makeString(todo.safeValue(value));
				str = str.slice(0, match.index) + safeValue + str.slice(match.index + match[0].length);
				if (skipOnVariables) {
					if (todo.regex === this.regexpUnescape) unescapedValues.push([match.index, match.index + safeValue.length]);
					else shift += safeValue.length - match[0].length;
					todo.regex.lastIndex += safeValue.length;
					todo.regex.lastIndex -= match[0].length;
				} else todo.regex.lastIndex = 0;
				replaces++;
				if (replaces >= this.maxReplaces) break;
			}
		});
		return str;
	}
	nest(str, fc, options = {}) {
		let match;
		let value;
		let clonedOptions;
		const handleHasOptions = (key, inheritedOptions) => {
			const sep = this.nestingOptionsSeparator;
			if (!key.includes(sep)) return key;
			const c = key.split(new RegExp(`${regexEscape(sep)}[ ]*{`));
			const template = `{${c[1]}`;
			key = c[0];
			let optionsString;
			const parse = (escape) => {
				optionsString = this.interpolate(template, inheritedOptions, options.lng, options, escape);
				const matchedSingleQuotes = optionsString.match(/'/g);
				const matchedDoubleQuotes = optionsString.match(/"/g);
				if ((matchedSingleQuotes?.length ?? 0) % 2 === 0 && !matchedDoubleQuotes || (matchedDoubleQuotes?.length ?? 0) % 2 !== 0) optionsString = optionsString.replace(/'/g, "\"");
				return JSON.parse(optionsString);
			};
			try {
				const parsed = parse(escapeNestingOptionsValue);
				const verbatim = this.escapeValue ? Object.keys(parsed).filter((k) => k.startsWith("defaultValue") || k === "joinArrays") : [];
				if (verbatim.length) {
					const escaped = parse((val) => escapeNestingOptionsValue(this.escape(val)));
					verbatim.forEach((k) => {
						parsed[k] = escaped[k];
					});
				}
				clonedOptions = inheritedOptions ? {
					...inheritedOptions,
					...parsed
				} : parsed;
			} catch (e) {
				this.logger.warn(`failed parsing options string in nesting for key ${key}`, e);
				return `${key}${sep}${optionsString}`;
			}
			if (clonedOptions.defaultValue && clonedOptions.defaultValue.includes(this.prefix)) delete clonedOptions.defaultValue;
			return key;
		};
		if (isString$1(str) && !str.includes(this.nestingPrefixText)) return str;
		const nestingRegexp = new RegExp(this.nestingRegexp);
		let out = "";
		let lastEnd = 0;
		while (match = nestingRegexp.exec(str)) {
			let formatters = [];
			clonedOptions = { ...options };
			clonedOptions = clonedOptions.replace && !isString$1(clonedOptions.replace) ? clonedOptions.replace : clonedOptions;
			clonedOptions.applyPostProcessor = false;
			delete clonedOptions.defaultValue;
			const keyEndIndex = /{.*}/s.test(match[1]) ? match[1].lastIndexOf("}") + 1 : match[1].indexOf(this.formatSeparator);
			if (keyEndIndex !== -1) {
				formatters = match[1].slice(keyEndIndex).split(this.formatSeparator).map((elem) => elem.trim()).filter(Boolean);
				match[1] = match[1].slice(0, keyEndIndex);
			}
			value = fc(handleHasOptions.call(this, match[1].trim(), clonedOptions), clonedOptions);
			if (value && match[0] === str && !isString$1(value)) return value;
			if (!isString$1(value)) value = makeString(value);
			if (!value) {
				this.logger.warn(`missed to resolve ${match[1]} for nesting ${str}`);
				value = "";
			}
			if (formatters.length) value = formatters.reduce((v, f) => this.format(v, f, options.lng, {
				...options,
				interpolationkey: match[1].trim()
			}), value.trim());
			out += str.slice(lastEnd, match.index) + makeString(value);
			lastEnd = nestingRegexp.lastIndex;
			this.regexp.lastIndex = 0;
		}
		return lastEnd ? out + str.slice(lastEnd) : str;
	}
};
var parseFormatStr = (formatStr) => {
	let formatName = formatStr.toLowerCase().trim();
	const formatOptions = {};
	if (formatStr.includes("(")) {
		const p = formatStr.split("(");
		formatName = p[0].toLowerCase().trim();
		const optStr = p[1].slice(0, -1);
		if (formatName === "currency" && !optStr.includes(":")) {
			if (!formatOptions.currency) formatOptions.currency = optStr.trim();
		} else if (formatName === "relativetime" && !optStr.includes(":")) {
			if (!formatOptions.range) formatOptions.range = optStr.trim();
		} else optStr.split(";").forEach((opt) => {
			if (opt) {
				const [key, ...rest] = opt.split(":");
				const val = rest.join(":").trim().replace(/^'+|'+$/g, "");
				const trimmedKey = key.trim();
				if (!formatOptions[trimmedKey]) formatOptions[trimmedKey] = val;
				if (val === "false") formatOptions[trimmedKey] = false;
				if (val === "true") formatOptions[trimmedKey] = true;
				if (!isNaN(val)) formatOptions[trimmedKey] = parseInt(val, 10);
			}
		});
	}
	return {
		formatName,
		formatOptions
	};
};
var cachedFormattersLimit = 1e3;
var createCachedFormatter = (fn) => {
	const cache = /* @__PURE__ */ new Map();
	return (v, l, o) => {
		let optForCache = o;
		if (o && o.interpolationkey && o.formatParams && o.formatParams[o.interpolationkey] && o[o.interpolationkey]) optForCache = {
			...optForCache,
			[o.interpolationkey]: void 0
		};
		let key;
		try {
			key = l + JSON.stringify(optForCache);
		} catch (e) {
			return fn(getCleanedCode(l), o)(v);
		}
		let frm = cache.get(key);
		if (!frm) {
			frm = fn(getCleanedCode(l), o);
			if (cache.size >= cachedFormattersLimit) cache.delete(cache.keys().next().value);
			cache.set(key, frm);
		}
		return frm(v);
	};
};
var createNonCachedFormatter = (fn) => (v, l, o) => fn(getCleanedCode(l), o)(v);
var Formatter = class {
	constructor(options = {}) {
		this.logger = baseLogger.create("formatter");
		this.options = options;
		this.init(options);
	}
	init(services, options = { interpolation: {} }) {
		if (services?.logger?.create) this.logger = services.logger.create("formatter");
		this.formatSeparator = options.interpolation.formatSeparator || ",";
		const cf = options.cacheInBuiltFormats ? createCachedFormatter : createNonCachedFormatter;
		this.formats = {
			number: cf((lng, opt) => {
				const formatter = new Intl.NumberFormat(lng, { ...opt });
				return (val) => formatter.format(val);
			}),
			currency: cf((lng, opt) => {
				const formatter = new Intl.NumberFormat(lng, {
					...opt,
					style: "currency"
				});
				return (val) => formatter.format(val);
			}),
			datetime: cf((lng, opt) => {
				const formatter = new Intl.DateTimeFormat(lng, { ...opt });
				return (val) => formatter.format(val);
			}),
			relativetime: cf((lng, opt) => {
				const formatter = new Intl.RelativeTimeFormat(lng, { ...opt });
				return (val) => formatter.format(val, opt.range || "day");
			}),
			list: cf((lng, opt) => {
				const formatter = new Intl.ListFormat(lng, { ...opt });
				return (val) => formatter.format(val);
			})
		};
	}
	add(name, fc) {
		this.formats[name.toLowerCase().trim()] = fc;
	}
	addCached(name, fc) {
		this.formats[name.toLowerCase().trim()] = createCachedFormatter(fc);
	}
	format(value, format, lng, options = {}) {
		if (!format) return value;
		if (value == null) return value;
		const rawFormats = format.split(this.formatSeparator);
		const formats = [];
		for (let i = 0; i < rawFormats.length; i++) {
			let f = rawFormats[i];
			while (f.indexOf("(") > -1 && !f.includes(")") && i + 1 < rawFormats.length) f = `${f}${this.formatSeparator}${rawFormats[++i]}`;
			formats.push(f);
		}
		return formats.reduce((mem, f) => {
			const { formatName, formatOptions } = parseFormatStr(f);
			if (this.formats[formatName]) {
				let formatted = mem;
				try {
					const valOptions = options?.formatParams?.[options.interpolationkey] || {};
					const l = valOptions.locale || valOptions.lng || options.locale || options.lng || lng;
					formatted = this.formats[formatName](mem, l, {
						...formatOptions,
						...options,
						...valOptions
					});
				} catch (error) {
					this.logger.warn(error);
				}
				return formatted;
			} else this.logger.warn(`there was no format function for ${formatName}`);
			return mem;
		}, value);
	}
};
var maxFailedLoads = 1e3;
var removePending = (q, name) => {
	if (q.pending[name] !== void 0) {
		delete q.pending[name];
		q.pendingCount--;
	}
};
var Connector = class extends EventEmitter {
	constructor(backend, store, services, options = {}) {
		super();
		this.backend = backend;
		this.store = store;
		this.services = services;
		this.languageUtils = services.languageUtils;
		this.options = options;
		this.logger = (services.logger || baseLogger).create("backendConnector");
		this.waitingReads = [];
		this.maxParallelReads = options.maxParallelReads || 10;
		this.readingCalls = 0;
		this.maxRetries = options.maxRetries >= 0 ? options.maxRetries : 5;
		this.retryTimeout = options.retryTimeout >= 1 ? options.retryTimeout : 350;
		this.state = {};
		this.failed = /* @__PURE__ */ new Set();
		this.queue = [];
		this.backend?.init?.(services, options.backend, options);
		this.callbackApi = callbackApiOf(this.backend);
		if (this.backend && this.callbackApi === void 0 && (this.backend.read || this.backend.create)) this.logger.deprecate("backend: set callbackApi to declare the calling convention (true: read(language, namespace, callback) and create(languages, namespace, key, fallbackValue, callback, options); false: both return a promise or a value); guessing it from the number of parameters is deprecated");
	}
	queueLoad(languages, namespaces, options, callback) {
		const toLoad = {};
		const pending = {};
		const toLoadLanguages = {};
		const toLoadNamespaces = {};
		languages.forEach((lng) => {
			let hasAllNamespaces = true;
			namespaces.forEach((ns) => {
				const name = `${lng}|${ns}`;
				if (!options.reload && this.store.hasResourceBundle(lng, ns)) this.state[name] = 2;
				else if (!options.reload && this.state[name] < 0);
				else if (this.state[name] === 1) {
					if (pending[name] === void 0) pending[name] = true;
				} else {
					this.state[name] = 1;
					hasAllNamespaces = false;
					if (pending[name] === void 0) pending[name] = true;
					if (toLoad[name] === void 0) toLoad[name] = true;
					if (toLoadNamespaces[ns] === void 0) toLoadNamespaces[ns] = true;
				}
			});
			if (!hasAllNamespaces) toLoadLanguages[lng] = true;
		});
		if (Object.keys(toLoad).length || Object.keys(pending).length) this.queue.push({
			pending,
			pendingCount: Object.keys(pending).length,
			loaded: {},
			errors: [],
			callback
		});
		return {
			toLoad: Object.keys(toLoad),
			pending: Object.keys(pending),
			toLoadLanguages: Object.keys(toLoadLanguages),
			toLoadNamespaces: Object.keys(toLoadNamespaces)
		};
	}
	loaded(name, err, data) {
		const s = name.split("|");
		const lng = s[0];
		const ns = s[1];
		if (err) this.emit("failedLoading", lng, ns, err);
		if (!err && data) this.store.addResourceBundle(lng, ns, data, void 0, void 0, { skipCopy: true });
		this.state[name] = err ? -1 : 2;
		if (err && data) this.state[name] = 0;
		this.failed.delete(name);
		if (err) {
			this.failed.add(name);
			if (this.failed.size > maxFailedLoads) {
				const oldest = this.failed.values().next().value;
				this.failed.delete(oldest);
				if (this.state[oldest] < 1) delete this.state[oldest];
			}
		}
		const loaded = {};
		const thrown = [];
		this.queue.forEach((q) => {
			pushPath(q.loaded, [lng], ns);
			removePending(q, name);
			if (err) q.errors.push(err);
			if (q.pendingCount === 0 && !q.done) {
				Object.keys(q.loaded).forEach((l) => {
					if (!Object.prototype.hasOwnProperty.call(loaded, l)) loaded[l] = {};
					const loadedKeys = q.loaded[l];
					if (loadedKeys.length) loadedKeys.forEach((n) => {
						if (loaded[l][n] === void 0) loaded[l][n] = true;
					});
				});
				q.done = true;
				try {
					if (q.errors.length) q.callback(q.errors);
					else q.callback();
				} catch (e) {
					thrown.push(e);
				}
			}
		});
		this.queue = this.queue.filter((q) => !q.done);
		this.emit("loaded", loaded);
		if (thrown.length) throw thrown[0];
	}
	read(lng, ns, fcName, tried = 0, wait = this.retryTimeout, callback) {
		if (!lng.length) return callback(null, {});
		if (this.readingCalls >= this.maxParallelReads) {
			this.waitingReads.push({
				lng,
				ns,
				fcName,
				tried,
				wait,
				callback
			});
			return;
		}
		this.readingCalls++;
		const resolver = (err, data) => {
			this.readingCalls--;
			if (this.waitingReads.length > 0) {
				const next = this.waitingReads.shift();
				this.read(next.lng, next.ns, next.fcName, next.tried, next.wait, next.callback);
			}
			if (err && data && tried < this.maxRetries) {
				setTimeout(() => {
					this.read(lng, ns, fcName, tried + 1, wait * 2, callback);
				}, wait);
				return;
			}
			callback(err, data);
		};
		const fc = this.backend[fcName].bind(this.backend);
		if (this.callbackApi === false || this.callbackApi === void 0 && fc.length === 2) {
			let r;
			try {
				r = fc(lng, ns);
			} catch (err) {
				resolver(err);
				return;
			}
			if (r && typeof r.then === "function") r.then((data) => resolver(null, data), resolver);
			else resolver(null, r);
			return;
		}
		return fc(lng, ns, resolver);
	}
	prepareLoading(languages, namespaces, options = {}, callback) {
		if (!this.backend) {
			this.logger.warn("No backend was added via i18next.use. Will not load resources.");
			return callback && callback();
		}
		if (isString$1(languages)) languages = this.languageUtils.toResolveHierarchy(languages);
		if (isString$1(namespaces)) namespaces = [namespaces];
		const toLoad = this.queueLoad(languages, namespaces, options, callback);
		if (!toLoad.toLoad.length) {
			if (!toLoad.pending.length) callback();
			return null;
		}
		toLoad.toLoad.forEach((name) => {
			this.loadOne(name);
		});
	}
	load(languages, namespaces, callback) {
		this.prepareLoading(languages, namespaces, {}, callback);
	}
	reload(languages, namespaces, callback) {
		this.prepareLoading(languages, namespaces, { reload: true }, callback);
	}
	loadOne(name, prefix = "") {
		const s = name.split("|");
		const lng = s[0];
		const ns = s[1];
		this.read(lng, ns, "read", void 0, void 0, (err, data) => {
			if (err) this.logger.warn(`${prefix}loading namespace ${ns} for language ${lng} failed`, err);
			if (!err && data) this.logger.log(`${prefix}loaded namespace ${ns} for language ${lng}`, data);
			this.loaded(name, err, data);
		});
	}
	saveMissing(languages, namespace, key, fallbackValue, isUpdate, options = {}, clb = () => {}, hasLoadedNamespace = this.newestCloneHasLoadedNamespace || this.services?.utils?.hasLoadedNamespace) {
		if (hasLoadedNamespace && !hasLoadedNamespace(namespace)) {
			this.logger.warn(`did not save key "${key}" as the namespace "${namespace}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");
			return;
		}
		if (key === void 0 || key === null || key === "") return;
		if (this.backend?.create) {
			const opts = {
				...options,
				isUpdate
			};
			const fc = this.backend.create.bind(this.backend);
			if (this.callbackApi === false || this.callbackApi === void 0 && fc.length < 6) try {
				let r;
				if (this.callbackApi === false || fc.length === 5) r = fc(languages, namespace, key, fallbackValue, opts);
				else r = fc(languages, namespace, key, fallbackValue);
				if (r && typeof r.then === "function") r.then((data) => clb(null, data)).catch(clb);
				else clb(null, r);
			} catch (err) {
				clb(err);
			}
			else fc(languages, namespace, key, fallbackValue, clb, opts);
		}
		if (!languages || !languages[0]) return;
		this.store.addResource(languages[0], namespace, key, fallbackValue);
	}
};
var get = () => ({
	debug: false,
	initAsync: true,
	ns: ["translation"],
	defaultNS: ["translation"],
	fallbackLng: false,
	fallbackNS: false,
	supportedLngs: false,
	nonExplicitSupportedLngs: false,
	load: "all",
	preload: false,
	keySeparator: ".",
	nsSeparator: ":",
	pluralSeparator: "_",
	contextSeparator: "_",
	enableSelector: false,
	partialBundledLanguages: false,
	saveMissing: false,
	updateMissing: false,
	saveMissingTo: "fallback",
	saveMissingPlurals: true,
	missingKeyHandler: false,
	missingInterpolationHandler: false,
	postProcess: false,
	postProcessPassResolved: false,
	returnNull: false,
	returnEmptyString: false,
	returnObjects: false,
	joinArrays: false,
	returnedObjectHandler: false,
	parseMissingKeyHandler: false,
	appendNamespaceToMissingKey: false,
	appendNamespaceToCIMode: false,
	overloadTranslationOptionHandler: (args) => {
		let ret = {};
		if (typeof args[1] === "object") ret = args[1];
		if (isString$1(args[1])) ret.defaultValue = args[1];
		if (isString$1(args[2])) ret.tDescription = args[2];
		if (typeof args[2] === "object" || typeof args[3] === "object") {
			const options = args[3] || args[2];
			Object.keys(options).forEach((key) => {
				ret[key] = options[key];
			});
		}
		return ret;
	},
	interpolation: {
		escapeValue: true,
		prefix: "{{",
		suffix: "}}",
		formatSeparator: ",",
		unescapePrefix: "-",
		nestingPrefix: "$t(",
		nestingSuffix: ")",
		nestingOptionsSeparator: ",",
		maxReplaces: 1e3,
		skipOnVariables: true
	},
	cacheInBuiltFormats: true
});
var transformOptions = (options) => {
	if (isString$1(options.ns)) options.ns = [options.ns];
	if (isString$1(options.fallbackLng)) options.fallbackLng = [options.fallbackLng];
	if (isString$1(options.fallbackNS)) options.fallbackNS = [options.fallbackNS];
	if (options.supportedLngs && !options.supportedLngs.includes("cimode")) options.supportedLngs = options.supportedLngs.concat(["cimode"]);
	return options;
};
var noop = () => {};
var withDefaults = (options) => {
	const defOpts = get();
	const merged = {
		...defOpts,
		...options
	};
	merged.interpolation = {
		...defOpts.interpolation,
		...options.interpolation
	};
	if (typeof merged.overloadTranslationOptionHandler !== "function") merged.overloadTranslationOptionHandler = defOpts.overloadTranslationOptionHandler;
	return merged;
};
var configuredLanguageCodes = (options) => {
	const codes = [].concat(options.supportedLngs || [], options.preload || []);
	codes.push(...Object.keys(options.resources || {}));
	const fallbackLng = options.fallbackLng;
	if (isString$1(fallbackLng) || Array.isArray(fallbackLng)) codes.push(...[].concat(fallbackLng));
	else if (fallbackLng && typeof fallbackLng === "object") Object.keys(fallbackLng).forEach((code) => {
		if (code !== "default") codes.push(code);
		codes.push(...[].concat(fallbackLng[code]));
	});
	return codes;
};
var isRefusedLanguageCode = (i18n, code) => {
	if (!isString$1(code) || isSafeLanguageCode(code) || i18n.configuredLngs?.has(code)) return false;
	i18n.logger.once(`lng:${code}`, "warn", `refused the language code '${code.slice(0, 64)}' from lng, changeLanguage(), the language detector or loadLanguages(): it is not configured and has other characters than letters, digits, '-', '_', '@' and '.' (or '..', or more than 128). List it in supportedLngs to use it`);
	return true;
};
var bindMemberFunctions = (inst) => {
	Object.getOwnPropertyNames(Object.getPrototypeOf(inst)).forEach((mem) => {
		if (typeof inst[mem] === "function") inst[mem] = inst[mem].bind(inst);
	});
};
var instance = class I18n extends EventEmitter {
	constructor(options = {}, callback) {
		super();
		this.userOptions = transformOptions(options);
		this.options = withDefaults(this.userOptions);
		this.services = { postProcessors: Object.create(null) };
		this.logger = new Logger(null, this.options);
		this.modules = { external: [] };
		bindMemberFunctions(this);
		if (callback && !this.isInitialized && !options.isClone) {
			if (!this.userOptions.initAsync) {
				this.init(options, callback);
				return this;
			}
			setTimeout(() => {
				this.init(options, callback);
			}, 0);
		}
	}
	init(options = {}, callback) {
		this.isInitializing = true;
		if (typeof options === "function") {
			callback = options;
			options = {};
		}
		if (options.defaultNS == null && options.ns) {
			if (isString$1(options.ns)) options.defaultNS = options.ns;
			else if (!options.ns.includes("translation")) options.defaultNS = options.ns[0];
		}
		transformOptions(options);
		const userOptions = {
			...this.userOptions,
			...options
		};
		this.options = withDefaults({
			...this.options,
			...options
		});
		if (userOptions.keySeparator !== void 0) this.options.userDefinedKeySeparator = userOptions.keySeparator;
		if (userOptions.nsSeparator !== void 0) this.options.userDefinedNsSeparator = userOptions.nsSeparator;
		if (!this.options.isClone) this.configuredLngs = /* @__PURE__ */ new Set([...this.configuredLngs || [], ...configuredLanguageCodes(userOptions)]);
		const createClassOnDemand = (ClassOrObject) => {
			if (!ClassOrObject) return null;
			if (typeof ClassOrObject === "function") return new ClassOrObject();
			return ClassOrObject;
		};
		if (!this.options.isClone) {
			this.logger.init(createClassOnDemand(this.modules.logger), this.options);
			const { logger } = this;
			this.pendingWarnings?.forEach((msg) => this.logger.warn(msg));
			this.pendingWarnings = void 0;
			let formatter;
			if (this.modules.formatter) formatter = this.modules.formatter;
			else formatter = Formatter;
			const lu = new LanguageUtil(this.options, logger);
			this.store = new ResourceStore(this.options.resources, this.options, logger);
			const s = this.services;
			s.logger = logger;
			s.resourceStore = this.store;
			s.languageUtils = lu;
			s.pluralResolver = new PluralResolver(lu, { prepend: this.options.pluralSeparator }, logger);
			if (formatter) {
				s.formatter = createClassOnDemand(formatter);
				if (s.formatter.init) s.formatter.init(s, this.options);
				this.options.interpolation.format = s.formatter.format.bind(s.formatter);
			}
			s.interpolator = new Interpolator(this.options, logger);
			s.utils = {
				hasLoadedNamespace: this.hasLoadedNamespace.bind(this),
				reloadResources: this.reloadResources.bind(this)
			};
			s.backendConnector = new Connector(createClassOnDemand(this.modules.backend), s.resourceStore, s, this.options);
			s.backendConnector.on("*", (event, ...args) => {
				this.emit(event, ...args);
			});
			if (this.modules.languageDetector) {
				s.languageDetector = createClassOnDemand(this.modules.languageDetector);
				if (s.languageDetector.init) s.languageDetector.init(s, this.options.detection, this.options);
				if (s.languageDetector.async && callbackApiOf(s.languageDetector) === void 0) this.logger.deprecate("languageDetector: set callbackApi to declare how the async detect() answers (true: detect(callback); false: detect() returns a promise); guessing it from the number of parameters is deprecated");
			}
			if (this.modules.i18nFormat) {
				s.i18nFormat = createClassOnDemand(this.modules.i18nFormat);
				if (s.i18nFormat.init) s.i18nFormat.init(this);
			}
			this.translator = new Translator(this.services, this.options);
			this.translator.on("*", (event, ...args) => {
				this.emit(event, ...args);
			});
			this.modules.external.forEach((m) => {
				if (m.init) m.init(this);
			});
		}
		this.format = this.options.interpolation.format;
		if (!callback) callback = noop;
		if (this.options.fallbackLng && !this.services.languageDetector && !this.options.lng) {
			const codes = this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);
			if (codes.length > 0 && codes[0] !== "dev") this.options.lng = codes[0];
		}
		if (!this.services.languageDetector && !this.options.lng) this.logger.warn("init: no languageDetector is used and no lng is defined");
		[
			"getResource",
			"hasResourceBundle",
			"getResourceBundle",
			"getDataByLanguage"
		].forEach((fcName) => {
			this[fcName] = (...args) => this.store[fcName](...args);
		});
		[
			"addResource",
			"addResources",
			"addResourceBundle",
			"removeResourceBundle"
		].forEach((fcName) => {
			this[fcName] = (...args) => {
				this.store[fcName](...args);
				return this;
			};
		});
		const deferred = defer();
		const load = () => {
			const finish = (err, t) => {
				this.isInitializing = false;
				if (this.isInitialized && !this.initializedStoreOnce) this.logger.warn("init: i18next is already initialized. You should call init just once!");
				this.isInitialized = true;
				if (!this.options.isClone) this.logger.log("initialized", this.options);
				this.emit("initialized", this.options);
				deferred.resolve(t);
				callback(err, t);
			};
			if ((this.languages || this.isLanguageChangingTo) && !this.isInitialized) return finish(null, this.t.bind(this));
			this.changeLanguage(this.options.lng, finish);
		};
		if (this.options.resources || !this.options.initAsync) load();
		else setTimeout(load, 0);
		return deferred;
	}
	loadResources(language, callback = noop) {
		let usedCallback = callback;
		const usedLng = isString$1(language) ? language : this.language;
		if (typeof language === "function") usedCallback = language;
		if (!this.options.resources || this.options.partialBundledLanguages) {
			if (usedLng?.toLowerCase() === "cimode" && (!this.options.preload || this.options.preload.length === 0)) return usedCallback();
			const toLoad = [];
			const append = (lng) => {
				if (!lng) return;
				if (lng === "cimode") return;
				this.services.languageUtils.toResolveHierarchy(lng).forEach((l) => {
					if (l === "cimode") return;
					if (!toLoad.includes(l)) toLoad.push(l);
				});
			};
			if (!usedLng) this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach((l) => append(l));
			else append(usedLng);
			this.options.preload?.forEach?.((l) => append(l));
			this.services.backendConnector.load(toLoad, this.options.ns, (e) => {
				if (!e && !this.resolvedLanguage && this.language) this.setResolvedLanguage(this.language);
				usedCallback(e);
			});
		} else usedCallback(null);
	}
	reloadResources(lngs, ns, callback) {
		const deferred = defer();
		if (typeof lngs === "function") {
			callback = lngs;
			lngs = void 0;
		}
		if (typeof ns === "function") {
			callback = ns;
			ns = void 0;
		}
		if (!lngs) {
			const requested = Object.keys(this.services.backendConnector.state).map((name) => name.split("|")[0]);
			lngs = [.../* @__PURE__ */ new Set([...this.languages || [], ...requested])].filter((l) => l !== "cimode");
		}
		if (!ns) ns = this.options.ns;
		if (!callback) callback = noop;
		this.services.backendConnector.reload(lngs, ns, (err) => {
			deferred.resolve();
			callback(err);
		});
		return deferred;
	}
	use(module) {
		if (!module) throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");
		if (!module.type) throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");
		const setModule = (type) => {
			if (this.modules[type] && this.modules[type] !== module) {
				const msg = `use: this ${type} replaces the ${type} passed to an earlier use() call; only one ${type} is used per instance`;
				if (this.isInitializing || this.isInitialized) this.logger.warn(msg);
				else (this.pendingWarnings = this.pendingWarnings || []).push(msg);
			}
			this.modules[type] = module;
		};
		if (module.type === "backend") setModule("backend");
		if (module.type === "logger" || module.log && module.warn && module.error) this.modules.logger = module;
		if (module.type === "languageDetector") setModule("languageDetector");
		if (module.type === "i18nFormat") setModule("i18nFormat");
		if (module.type === "postProcessor") this.services.postProcessors[module.name] = module;
		if (module.type === "formatter") setModule("formatter");
		if (module.type === "3rdParty") this.modules.external.push(module);
		return this;
	}
	hydrate(resources, lng) {
		if (this.options.isClone) return this;
		if (!this.services.resourceStore) {
			this.logger.warn("hydrate: call init() first, the instance has no resource store yet");
			return this;
		}
		if (resources && !this.initializedStoreOnce) {
			this.services.resourceStore.data = resources;
			Object.values(resources).forEach((lngResources) => {
				Object.keys(lngResources).forEach((ns) => {
					if (!this.options.ns.includes(ns)) this.options.ns.push(ns);
				});
			});
			this.initializedStoreOnce = true;
			this.isInitialized = true;
		}
		if (lng && !this.initializedLanguageOnce) {
			this.changeLanguage(lng);
			this.initializedLanguageOnce = true;
		}
		return this;
	}
	setResolvedLanguage(l) {
		if (!l || !this.languages) return;
		if (["cimode", "dev"].includes(l)) return;
		for (let li = 0; li < this.languages.length; li++) {
			const lngInLngs = this.languages[li];
			if (["cimode", "dev"].includes(lngInLngs)) continue;
			if (this.store.hasLanguageSomeTranslations(lngInLngs)) {
				this.resolvedLanguage = lngInLngs;
				break;
			}
		}
		if (!this.resolvedLanguage && !this.languages.includes(l) && this.store.hasLanguageSomeTranslations(l)) {
			this.resolvedLanguage = l;
			this.languages.unshift(l);
		}
	}
	changeLanguage(lng, callback) {
		this.isLanguageChangingTo = lng;
		const deferred = defer();
		this.emit("languageChanging", lng);
		const setLngProps = (l) => {
			this.language = l;
			this.languages = this.services.languageUtils.toResolveHierarchy(l);
			this.resolvedLanguage = void 0;
			this.setResolvedLanguage(l);
		};
		const done = (err, l) => {
			if (l) {
				if (this.isLanguageChangingTo === lng) {
					setLngProps(l);
					this.translator.changeLanguage(l);
					this.isLanguageChangingTo = void 0;
					this.emit("languageChanged", l);
					this.logger.log("languageChanged", l);
				}
			} else this.isLanguageChangingTo = void 0;
			deferred.resolve((...args) => this.t(...args));
			if (callback) callback(err, (...args) => this.t(...args));
		};
		const setLng = (lngs) => {
			if (!lng && !lngs && this.services.languageDetector) lngs = [];
			const { supportedLngs } = this.options;
			if (lngs && !supportedLngs) {
				const accepted = [].concat(lngs).filter((c) => !isRefusedLanguageCode(this, c));
				if (accepted.length < [].concat(lngs).length) lngs = accepted;
			}
			const fl = isString$1(lngs) ? lngs : lngs && lngs[0];
			let l = this.store.hasLanguageSomeTranslations(fl) ? fl : this.services.languageUtils.getBestMatchFromCodes(isString$1(lngs) ? [lngs] : lngs);
			if (supportedLngs && isRefusedLanguageCode(this, l)) l = this.services.languageUtils.getBestMatchFromCodes([]);
			if (l) {
				if (!this.language) setLngProps(l);
				if (!this.translator.language) this.translator.changeLanguage(l);
				this.services.languageDetector?.cacheUserLanguage?.(l);
			}
			this.loadResources(l, (err) => {
				done(err, l);
			});
		};
		if (!lng && this.services.languageDetector && !this.services.languageDetector.async) setLng(this.services.languageDetector.detect());
		else if (!lng && this.services.languageDetector && this.services.languageDetector.async) {
			const callbackApi = callbackApiOf(this.services.languageDetector);
			if (callbackApi === false || callbackApi === void 0 && this.services.languageDetector.detect.length === 0) this.services.languageDetector.detect().then(setLng);
			else this.services.languageDetector.detect(setLng);
		} else setLng(lng);
		return deferred;
	}
	getFixedT(lng, ns, keyPrefix, fixedOpts) {
		const scopeNs = fixedOpts?.scopeNs;
		const fixedT = (key, opts, ...rest) => {
			let o;
			if (typeof opts !== "object") o = this.options.overloadTranslationOptionHandler([key, opts].concat(rest));
			else o = { ...opts };
			o.lng = o.lng || fixedT.lng;
			o.lngs = o.lngs || fixedT.lngs;
			const explicitCallNs = o.ns !== void 0 && o.ns !== null;
			o.ns = o.ns || fixedT.ns;
			if (o.keyPrefix !== "") o.keyPrefix = o.keyPrefix || keyPrefix || fixedT.keyPrefix;
			const selectorOpts = {
				...this.options,
				...o
			};
			if (Array.isArray(scopeNs) && !explicitCallNs) selectorOpts.ns = scopeNs;
			if (typeof o.keyPrefix === "function") o.keyPrefix = keysFromSelector(o.keyPrefix, selectorOpts);
			const keySeparator = this.options.keySeparator || ".";
			let resultKey;
			if (o.keyPrefix && Array.isArray(key)) resultKey = key.map((k) => {
				if (typeof k === "function") k = keysFromSelector(k, selectorOpts);
				return `${o.keyPrefix}${keySeparator}${k}`;
			});
			else {
				if (typeof key === "function") key = keysFromSelector(key, selectorOpts);
				resultKey = o.keyPrefix ? `${o.keyPrefix}${keySeparator}${key}` : key;
			}
			return this.t(resultKey, o);
		};
		if (isString$1(lng)) fixedT.lng = lng;
		else fixedT.lngs = lng;
		fixedT.ns = ns;
		fixedT.keyPrefix = keyPrefix;
		return fixedT;
	}
	t(...args) {
		if (!this.translator) {
			this.logger.warn("t: called before init(); returning an empty string");
			return "";
		}
		return this.translator.translate(...args);
	}
	exists(...args) {
		return this.translator?.exists(...args);
	}
	setDefaultNamespace(ns) {
		this.options.defaultNS = ns;
		if (this.translator?.options) this.translator.options.defaultNS = ns;
	}
	hasLoadedNamespace(ns, options = {}) {
		if (!this.isInitialized) {
			this.logger.warn("hasLoadedNamespace: i18next was not initialized", this.languages);
			return false;
		}
		if (!this.languages || !this.languages.length) {
			this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty", this.languages);
			return false;
		}
		const lng = options.lng || this.resolvedLanguage || this.languages[0];
		const fallbackLng = this.options ? this.options.fallbackLng : false;
		const lastLng = this.languages[this.languages.length - 1];
		if (lng.toLowerCase() === "cimode") return true;
		const loadNotPending = (l, n) => {
			const loadState = this.services.backendConnector.state[`${l}|${n}`];
			return loadState === -1 || loadState === 0 || loadState === 2;
		};
		if (options.precheck) {
			const preResult = options.precheck(this, loadNotPending);
			if (preResult !== void 0) return preResult;
		}
		if (this.hasResourceBundle(lng, ns)) return true;
		if (!this.services.backendConnector.backend || this.options.resources && !this.options.partialBundledLanguages) return true;
		const { languageUtils } = this.services;
		const loadLng = !options.lng ? lng : languageUtils.isSupportedCode(lng) && languageUtils.toResolveHierarchy(lng, false)[0];
		if ((!loadLng || loadNotPending(loadLng, ns)) && (!fallbackLng || loadNotPending(lastLng, ns))) return true;
		return false;
	}
	loadNamespaces(ns, callback) {
		const deferred = defer();
		if (!this.options.ns || !this.services.backendConnector) {
			if (callback) callback();
			return Promise.resolve();
		}
		if (isString$1(ns)) ns = [ns];
		ns.forEach((n) => {
			if (!this.options.ns.includes(n)) this.options.ns.push(n);
		});
		this.loadResources((err) => {
			deferred.resolve();
			if (callback) callback(err);
		});
		return deferred;
	}
	loadLanguages(lngs, callback) {
		const deferred = defer();
		if (isString$1(lngs)) lngs = [lngs];
		const preloaded = this.options.preload || [];
		const newLngs = lngs.filter((lng) => !preloaded.includes(lng) && !isRefusedLanguageCode(this, lng) && this.services.languageUtils.isSupportedCode(lng));
		if (!newLngs.length) {
			if (callback) callback();
			return Promise.resolve();
		}
		this.options.preload = preloaded.concat(newLngs);
		this.loadResources((err) => {
			deferred.resolve();
			if (callback) callback(err);
		});
		return deferred;
	}
	dir(lng) {
		if (!lng) lng = this.resolvedLanguage || (this.languages?.length > 0 ? this.languages[0] : this.language);
		if (!lng) return "ltr";
		try {
			const l = new Intl.Locale(lng);
			if (l && l.getTextInfo) {
				const ti = l.getTextInfo();
				if (ti && ti.direction) return ti.direction;
			}
		} catch (e) {}
		const rtlLngs = [
			"ar",
			"shu",
			"sqr",
			"ssh",
			"xaa",
			"yhd",
			"yud",
			"aao",
			"abh",
			"abv",
			"acm",
			"acq",
			"acw",
			"acx",
			"acy",
			"adf",
			"ads",
			"aeb",
			"aec",
			"afb",
			"ajp",
			"apc",
			"apd",
			"arb",
			"arq",
			"ars",
			"ary",
			"arz",
			"auz",
			"avl",
			"ayh",
			"ayl",
			"ayn",
			"ayp",
			"bbz",
			"pga",
			"he",
			"iw",
			"ps",
			"pbt",
			"pbu",
			"pst",
			"prp",
			"prd",
			"ug",
			"ur",
			"ydd",
			"yds",
			"yih",
			"ji",
			"yi",
			"hbo",
			"men",
			"xmn",
			"fa",
			"jpr",
			"peo",
			"pes",
			"prs",
			"dv",
			"sam",
			"ckb"
		];
		const languageUtils = this.services?.languageUtils || new LanguageUtil(get());
		if (lng.toLowerCase().indexOf("-latn") > 1) return "ltr";
		return rtlLngs.includes(languageUtils.getLanguagePartFromCode(lng)) || lng.toLowerCase().indexOf("-arab") > 1 ? "rtl" : "ltr";
	}
	static createInstance(options = {}, callback) {
		const instance = new I18n(options, callback);
		instance.createInstance = I18n.createInstance;
		return instance;
	}
	cloneInstance(options = {}, callback = noop) {
		const forkResourceStore = options.forkResourceStore;
		if (forkResourceStore) {
			options = { ...options };
			delete options.forkResourceStore;
		}
		const mergedOptions = {
			...this.options,
			preload: false,
			...options,
			isClone: true
		};
		const clone = new I18n(mergedOptions);
		clone.logger = options.debug !== void 0 || options.prefix !== void 0 ? this.logger.clone(options) : this.logger;
		["store", "language"].forEach((m) => {
			clone[m] = this[m];
		});
		clone.services = { ...this.services };
		clone.services.postProcessors = Object.create(this.services.postProcessors);
		clone.services.utils = {
			...clone.services.utils,
			hasLoadedNamespace: clone.hasLoadedNamespace.bind(clone),
			reloadResources: clone.reloadResources.bind(clone)
		};
		if (forkResourceStore) {
			const copyData = (obj) => {
				const copied = Array.isArray(obj) ? [...obj] : { ...obj };
				Object.keys(copied).forEach((k) => {
					if (copied[k] && typeof copied[k] === "object") copied[k] = copyData(copied[k]);
				});
				return copied;
			};
			clone.store = new ResourceStore(copyData(this.store.data), mergedOptions, this.logger);
			clone.services.resourceStore = clone.store;
		}
		if (options.interpolation) {
			const mergedInterpolation = {
				...get().interpolation,
				...this.options.interpolation,
				...options.interpolation
			};
			const mergedForInterpolator = {
				...mergedOptions,
				interpolation: mergedInterpolation
			};
			clone.services.interpolator = new Interpolator(mergedForInterpolator, this.logger);
		}
		clone.configuredLngs = /* @__PURE__ */ new Set([...this.configuredLngs || [], ...configuredLanguageCodes(options)]);
		clone.translator = new Translator(clone.services, mergedOptions);
		clone.translator.on("*", (event, ...args) => {
			clone.emit(event, ...args);
		});
		clone.init(mergedOptions, callback);
		clone.translator.options = mergedOptions;
		clone.translator.backendConnector.newestCloneHasLoadedNamespace = clone.hasLoadedNamespace.bind(clone);
		return clone;
	}
	toJSON() {
		return {
			options: this.options,
			store: this.store,
			language: this.language,
			languages: this.languages,
			resolvedLanguage: this.resolvedLanguage
		};
	}
}.createInstance();
instance.createInstance;
instance.dir;
instance.init;
instance.loadResources;
instance.reloadResources;
instance.use;
instance.changeLanguage;
instance.getFixedT;
instance.t;
instance.exists;
instance.setDefaultNamespace;
instance.hasLoadedNamespace;
instance.loadNamespaces;
instance.loadLanguages;
// node_modules/react-i18next/dist/es/utils.js
var warn = (i18n, code, msg, rest) => {
	const args = [msg, {
		code,
		...rest || {}
	}];
	if (i18n?.services?.logger?.forward) return i18n.services.logger.forward(args, "warn", "react-i18next::", true);
	if (isString(args[0])) args[0] = `react-i18next:: ${args[0]}`;
	if (i18n?.services?.logger?.warn) i18n.services.logger.warn(...args);
	else if (console?.warn) console.warn(...args);
};
var warnedFor = /* @__PURE__ */ new WeakMap();
var warnedWithoutInstance = /* @__PURE__ */ new Set();
var warnOnce = (i18n, code, msg, rest) => {
	if (isString(msg)) {
		let warned = warnedWithoutInstance;
		const owner = i18n?.services?.logger || i18n;
		if (isObject(owner)) {
			warned = warnedFor.get(owner);
			if (!warned) warnedFor.set(owner, warned = /* @__PURE__ */ new Set());
		}
		if (warned.has(msg)) return;
		warned.add(msg);
	}
	warn(i18n, code, msg, rest);
};
var inDevelopment = () => {
	try {
		return false;
	} catch (e) {
		return false;
	}
};
var loadedClb = (i18n, cb) => () => {
	if (i18n.isInitialized) cb();
	else i18n.once("initialized", () => cb());
};
var loadNamespaces = (i18n, ns, cb) => {
	i18n.loadNamespaces(ns, loadedClb(i18n, cb));
};
var loadLanguages = (i18n, lng, ns, cb) => {
	if (isString(ns)) ns = [ns];
	if (i18n.options.preload && i18n.options.preload.indexOf(lng) > -1) return loadNamespaces(i18n, ns, cb);
	ns.forEach((n) => {
		if (i18n.options.ns.indexOf(n) < 0) i18n.options.ns.push(n);
	});
	i18n.loadLanguages(lng, loadedClb(i18n, cb));
};
var hasLoadedNamespace = (ns, i18n, options = {}) => {
	if (!i18n.languages || !i18n.languages.length) {
		warnOnce(i18n, "NO_LANGUAGES", "i18n.languages were undefined or empty", { languages: i18n.languages });
		return true;
	}
	return i18n.hasLoadedNamespace(ns, {
		lng: options.lng,
		precheck: (i18nInstance, loadNotPending) => {
			if (options.bindI18n && options.bindI18n.indexOf("languageChanging") > -1 && i18nInstance.services.backendConnector.backend && i18nInstance.isLanguageChangingTo && !loadNotPending(i18nInstance.isLanguageChangingTo, ns)) return false;
		}
	});
};
var isString = (obj) => typeof obj === "string";
var isObject = (obj) => typeof obj === "object" && obj !== null;
// node_modules/react-i18next/dist/es/unescape.js
var matchHtmlEntity = /&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34|nbsp|#160|copy|#169|reg|#174|hellip|#8230|#x2F|#47);/g;
var htmlEntities = {
	"&amp;": "&",
	"&#38;": "&",
	"&lt;": "<",
	"&#60;": "<",
	"&gt;": ">",
	"&#62;": ">",
	"&apos;": "'",
	"&#39;": "'",
	"&quot;": "\"",
	"&#34;": "\"",
	"&nbsp;": "\xA0",
	"&#160;": "\xA0",
	"&copy;": "©",
	"&#169;": "©",
	"&reg;": "®",
	"&#174;": "®",
	"&hellip;": "…",
	"&#8230;": "…",
	"&#x2F;": "/",
	"&#47;": "/"
};
var unescapeHtmlEntity = (m) => htmlEntities[m];
var unescape = (text) => text.replace(matchHtmlEntity, unescapeHtmlEntity);
// node_modules/react-i18next/dist/es/defaults.js
var defaultOptions = {
	bindI18n: "languageChanged",
	bindI18nStore: "",
	transEmptyNodeValue: "",
	transSupportBasicHtmlNodes: true,
	transWrapTextNodes: "",
	transKeepBasicHtmlNodesFor: [
		"br",
		"strong",
		"i",
		"p"
	],
	useSuspense: true,
	unescape,
	transDefaultProps: void 0
};
var getDefaults = () => defaultOptions;
// node_modules/react-i18next/dist/es/i18nInstance.js
var i18nInstance;
var setI18n = (instance) => {
	i18nInstance = instance;
};
var getI18n = () => i18nInstance;
// node_modules/react-i18next/dist/es/initReactI18next.js
var initReactI18next = {
	type: "3rdParty",
	init(instance) {
		setI18n(instance);
	}
};
// node_modules/react-i18next/dist/es/context.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var I18nContext = (0, import_react.createContext)();
var ReportNamespaces = class {
	constructor() {
		this.usedNamespaces = {};
	}
	addUsedNamespaces(namespaces) {
		namespaces.forEach((ns) => {
			if (!this.usedNamespaces[ns]) this.usedNamespaces[ns] = true;
		});
	}
	getUsedNamespaces() {
		return Object.keys(this.usedNamespaces);
	}
};
// node_modules/react-i18next/dist/es/useTranslation.js
var notReadyT = (k, optsOrDefaultValue) => {
	if (isString(optsOrDefaultValue)) return optsOrDefaultValue;
	if (isObject(optsOrDefaultValue) && isString(optsOrDefaultValue.defaultValue)) return optsOrDefaultValue.defaultValue;
	if (typeof k === "function") return "";
	if (Array.isArray(k)) {
		const last = k[k.length - 1];
		return typeof last === "function" ? "" : last;
	}
	return k;
};
var languageKey = (inst) => `${inst.language}|${inst.resolvedLanguage}|${inst.languages?.join(",")}`;
var createI18nWrapper = (original) => new Proxy(original, { get: (target, prop) => prop === "__original" ? target : Reflect.get(target, prop) });
var notReadySnapshot = {
	t: notReadyT,
	ready: false
};
var dummySubscribe = () => () => {};
var subscribeToEvents = (i18n, { bindI18n, bindI18nStore }, callback) => {
	if (bindI18n) i18n.on(bindI18n, callback);
	if (bindI18nStore) i18n.store.on(bindI18nStore, callback);
	return () => {
		if (bindI18n) i18n.off(bindI18n, callback);
		if (bindI18nStore) i18n.store.off(bindI18nStore, callback);
	};
};
var eventCounts = /* @__PURE__ */ new WeakMap();
var countEvents = (emitter, events) => {
	if (!events) return 0;
	let counts = eventCounts.get(emitter);
	if (!counts) eventCounts.set(emitter, counts = /* @__PURE__ */ new Map());
	let sum = 0;
	events.split(" ").forEach((event) => {
		if (!counts.has(event)) {
			counts.set(event, 0);
			emitter.on(event, () => counts.set(event, counts.get(event) + 1));
		}
		sum += counts.get(event);
	});
	return sum;
};
var revision = (i18n, { bindI18n, bindI18nStore }) => countEvents(i18n, bindI18n) + countEvents(i18n.store, bindI18nStore);
var useTranslation = (ns, props = {}) => {
	const { i18n: i18nFromProps } = props;
	const { i18n: i18nFromContext, defaultNS: defaultNSFromContext } = (0, import_react.useContext)(I18nContext) || {};
	const i18n = i18nFromProps || i18nFromContext || getI18n();
	if (i18n && !i18n.reportNamespaces) i18n.reportNamespaces = new ReportNamespaces();
	if (!i18n) warnOnce(i18n, "NO_I18NEXT_INSTANCE", "useTranslation: You will need to pass in an i18next instance by using initReactI18next or by passing it via props or context. In monorepo setups, make sure there is only one instance of react-i18next.");
	const i18nOptions = (0, import_react.useMemo)(() => ({
		...getDefaults(),
		...i18n?.options?.react,
		...props
	}), [i18n, props]);
	const { useSuspense, keyPrefix, bindI18n, bindI18nStore } = i18nOptions;
	const nsOrContext = ns || defaultNSFromContext || i18n?.options?.defaultNS;
	const unstableNamespaces = isString(nsOrContext) ? [nsOrContext] : nsOrContext || ["translation"];
	const namespacesKey = JSON.stringify(unstableNamespaces);
	const namespaces = (0, import_react.useMemo)(() => unstableNamespaces, [namespacesKey]);
	i18n?.reportNamespaces?.addUsedNamespaces?.(namespaces);
	const subscribe = (0, import_react.useCallback)((callback) => i18n ? subscribeToEvents(i18n, {
		bindI18n,
		bindI18nStore
	}, callback) : dummySubscribe, [
		i18n,
		bindI18n,
		bindI18nStore
	]);
	const snapshotRef = (0, import_react.useRef)();
	const getSnapshot = (0, import_react.useCallback)(() => {
		if (!i18n) return notReadySnapshot;
		const calculatedReady = !!(i18n.isInitialized || i18n.initializedStoreOnce) && namespaces.every((n) => hasLoadedNamespace(n, i18n, i18nOptions));
		const currentLng = props.lng || i18n.language;
		const currentRevision = revision(i18n, i18nOptions);
		const keyPrefixKey = typeof keyPrefix === "function" ? keysFromSelector(keyPrefix, {
			...i18n.options,
			ns: namespaces
		}) : keyPrefix;
		const lastSnapshot = snapshotRef.current;
		if (lastSnapshot && lastSnapshot.i18n === i18n && lastSnapshot.ready === calculatedReady && lastSnapshot.lng === currentLng && lastSnapshot.namespaces === namespaces && lastSnapshot.keyPrefix === keyPrefixKey && lastSnapshot.revision === currentRevision) return lastSnapshot;
		const newSnapshot = {
			t: i18n.getFixedT(currentLng, i18nOptions.nsMode === "fallback" ? namespaces : namespaces[0], keyPrefix, { scopeNs: namespaces }),
			i18n,
			ready: calculatedReady,
			lng: currentLng,
			namespaces,
			keyPrefix: keyPrefixKey,
			revision: currentRevision
		};
		snapshotRef.current = newSnapshot;
		return newSnapshot;
	}, [
		i18n,
		namespaces,
		keyPrefix,
		i18nOptions,
		props.lng
	]);
	const [loadCount, setLoadCount] = (0, import_react.useState)(0);
	let { t, ready } = (0, import_react.useSyncExternalStore)(subscribe, getSnapshot, getSnapshot);
	let pendingTranslationLoad;
	if (i18n && useSuspense && !ready) {
		pendingTranslationLoad = new Promise((resolve) => {
			const onLoaded = () => resolve();
			if (props.lng) loadLanguages(i18n, props.lng, namespaces, onLoaded);
			else loadNamespaces(i18n, namespaces, onLoaded);
		});
		({t, ready} = getSnapshot());
	}
	(0, import_react.useEffect)(() => {
		if (i18n && !ready && !useSuspense) {
			const onLoaded = () => setLoadCount((c) => c + 1);
			if (props.lng) loadLanguages(i18n, props.lng, namespaces, onLoaded);
			else loadNamespaces(i18n, namespaces, onLoaded);
		}
	}, [
		i18n,
		props.lng,
		namespaces,
		ready,
		useSuspense,
		loadCount
	]);
	const finalI18n = i18n || {};
	const wrapperRef = (0, import_react.useRef)(null);
	const ret = (0, import_react.useMemo)(() => {
		const original = finalI18n;
		const lang = languageKey(original);
		if (wrapperRef.current?.original !== original || wrapperRef.current.lang !== lang) wrapperRef.current = {
			original,
			lang,
			wrapper: createI18nWrapper(original)
		};
		const i18nWrapper = wrapperRef.current.wrapper;
		const effectiveT = !ready && !useSuspense ? (...args) => {
			warnOnce(i18n, "USE_T_BEFORE_READY", "useTranslation: t was called before ready. When using useSuspense: false, make sure to check the ready flag before using t.");
			return t(...args);
		} : t;
		const arr = [
			effectiveT,
			i18nWrapper,
			ready
		];
		arr.t = effectiveT;
		arr.i18n = i18nWrapper;
		arr.ready = ready;
		return arr;
	}, [
		t,
		finalI18n,
		ready,
		finalI18n.resolvedLanguage,
		finalI18n.language,
		finalI18n.languages
	]);
	if (i18n && useSuspense && !ready) {
		if (inDevelopment()) warnOnce(i18n, "SUSPENDED_WHILE_LOADING", "useTranslation: suspended while translations are loading (useSuspense is true by default). Add a <Suspense> boundary above this component, or set react.useSuspense: false in the i18next init options. https://react.i18next.com/latest/usetranslation-hook");
		throw pendingTranslationLoad;
	}
	return ret;
};
// src/i18n/translations.ts
var SUPPORTED_LANGUAGES = [
	{
		code: "en",
		name: "English",
		nativeName: "English",
		shortCode: "EN",
		region: "Global",
		dir: "ltr"
	},
	{
		code: "es",
		name: "Spanish",
		nativeName: "Español",
		shortCode: "ES",
		region: "España & Latinoamérica",
		dir: "ltr"
	},
	{
		code: "ar",
		name: "Arabic",
		nativeName: "العربية",
		shortCode: "AR",
		region: "العالم العربي",
		dir: "rtl"
	},
	{
		code: "zh",
		name: "Mandarin",
		nativeName: "中文 (普通话)",
		shortCode: "中文",
		region: "简体中文",
		dir: "ltr"
	}
];
var resources = {
	en: { translation: {
		nav: {
			home: "HOME",
			party: "PARTY",
			moments: "MOMENTS",
			store: "STORE",
			chat: "CHAT",
			me: "ME",
			mainNavigation: "Main Navigation",
			search: "Search",
			notifications: "Notifications",
			switchToLight: "Switch to Light Mode",
			switchToDark: "Switch to Dark Mode"
		},
		settings: {
			title: "Settings",
			refreshing: "Refreshing settings...",
			identityTitle: "Alpha Mate Identity",
			identitySubtitle: "LIVE • PARTY • SOCIAL",
			logoAsset: "Logo Asset",
			androidSection: "Android Environment (APK & AAB)",
			androidTitle: "Android APK & AAB Hub",
			androidBadge: "Ready",
			androidSubtitle: "Capacitor native setup, build commands & signing",
			offlineSection: "Offline Cache & Web App",
			offlineDescription: "Core UI assets and recently viewed profile snippets are cached locally by the Service Worker for faster startup and offline viewing.",
			clearCacheButton: "Clear Cached Profile Snippets",
			clearCacheSuccess: "Cached profile snippets cleared. Fresh profiles will load automatically.",
			clearCacheError: "Unable to clear cached profiles right now.",
			multiAccountSection: "Multi-Account Switcher",
			idsCount: "{{current}} / {{max}} IDs",
			switchAccount: "Switch Account ({{current}}/{{max}})",
			activeAccountHint: "Active: @{{username}} • 1-tap switch without password",
			addNewAccount: "Add New Account",
			addNewAccountHint: "Sign up or log into another ID ({{free}} slots free)",
			accountSecuritySection: "Account & Security",
			editProfile: "Edit Profile",
			security2fa: "Account Security & 2FA",
			securityToast: "Account security status: Verified 2FA enabled.",
			protected: "Protected",
			preferencesSection: "Preferences & Stream",
			pushHub: "Push Notifications Hub",
			pushOn: "ON",
			pushOff: "OFF",
			pushSubtitle: "Live, Party, Friends, Gifts, Messages & Likes",
			broadcastQuality: "Live Broadcast Quality",
			appearance: "Theme Mode",
			appearanceSubtitle: "Switch between Dark and Light appearance",
			themeDark: "Dark",
			themeLight: "Light",
			themeSwitchedToast: "Switched to {{mode}} mode",
			language: "Language",
			languageSubtitle: "App display language & text direction",
			languageModalTitle: "Select Language",
			languageModalSubtitle: "Choose your preferred display language. Changes apply immediately.",
			languageUpdatedToast: "Language changed to {{language}}",
			rtlBadge: "RTL",
			currentBadge: "Active",
			close: "Close",
			financeSection: "Finance & Safety",
			paymentMethods: "Payment Methods",
			blockedUsers: "Blocked Users",
			noBlockedToast: "No users currently blocked.",
			aboutSection: "About & Community",
			aboutApp: "About Alpha Mate",
			aboutToast: "Alpha Mate v2.4.0 (Build 8849). Official International Release.",
			helpSupport: "Help & Support",
			helpToast: "Alpha Mate 24/7 Creator Support: support@alphamate.app",
			termsConditions: "Terms & Conditions",
			privacyPolicy: "Privacy Policy",
			deleteAccount: "Delete or Deactivate Account",
			deleteAccountSubtitle: "Temporary deactivation (no limit) or OTP 15-day deletion",
			logOut: "Log Out",
			logoModalTitle: "Official Alpha Mate Logo",
			logoModalDescription: "If you have the exact image or SVG file URL from the existing website, paste it below to use it globally.",
			logoReset: "Reset to Default",
			logoApply: "Apply Asset",
			logoAppliedToast: "Custom original logo applied across the entire app!"
		}
	} },
	es: { translation: {
		nav: {
			home: "INICIO",
			party: "FIESTA",
			moments: "MOMENTOS",
			store: "TIENDA",
			chat: "CHAT",
			me: "YO",
			mainNavigation: "Navegación principal",
			search: "Buscar",
			notifications: "Notificaciones",
			switchToLight: "Cambiar a modo claro",
			switchToDark: "Cambiar a modo oscuro"
		},
		settings: {
			title: "Configuración",
			refreshing: "Actualizando configuración...",
			identityTitle: "Identidad de Alpha Mate",
			identitySubtitle: "EN VIVO • FIESTA • SOCIAL",
			logoAsset: "Logotipo",
			androidSection: "Entorno Android (APK y AAB)",
			androidTitle: "Centro Android APK y AAB",
			androidBadge: "Listo",
			androidSubtitle: "Configuración nativa de Capacitor, compilación y firma",
			offlineSection: "Caché sin conexión y app web",
			offlineDescription: "Los recursos principales y los perfiles vistos recientemente se almacenan localmente mediante el Service Worker para un inicio más rápido y uso sin conexión.",
			clearCacheButton: "Borrar caché de perfiles",
			clearCacheSuccess: "Caché de perfiles borrada. Los perfiles actualizados se cargarán automáticamente.",
			clearCacheError: "No se pudo borrar la caché de perfiles en este momento.",
			multiAccountSection: "Selector multicuenta",
			idsCount: "{{current}} / {{max}} IDs",
			switchAccount: "Cambiar de cuenta ({{current}}/{{max}})",
			activeAccountHint: "Activa: @{{username}} • Cambio en 1 toque sin contraseña",
			addNewAccount: "Añadir nueva cuenta",
			addNewAccountHint: "Regístrate o inicia sesión en otra cuenta ({{free}} espacios libres)",
			accountSecuritySection: "Cuenta y seguridad",
			editProfile: "Editar perfil",
			security2fa: "Seguridad de la cuenta y 2FA",
			securityToast: "Estado de seguridad: 2FA verificado activado.",
			protected: "Protegida",
			preferencesSection: "Preferencias y transmisión",
			pushHub: "Centro de notificaciones push",
			pushOn: "ACTIVO",
			pushOff: "INACTIVO",
			pushSubtitle: "En vivo, Fiesta, Amigos, Regalos, Mensajes y Me gusta",
			broadcastQuality: "Calidad de transmisión en vivo",
			appearance: "Tema visual",
			appearanceSubtitle: "Cambiar entre apariencia oscura y clara",
			themeDark: "Oscuro",
			themeLight: "Claro",
			themeSwitchedToast: "Cambiado al modo {{mode}}",
			language: "Idioma",
			languageSubtitle: "Idioma de la aplicación y dirección del texto",
			languageModalTitle: "Seleccionar idioma",
			languageModalSubtitle: "Elige tu idioma preferido. Los cambios se aplican de inmediato.",
			languageUpdatedToast: "Idioma cambiado a {{language}}",
			rtlBadge: "RTL",
			currentBadge: "Activo",
			close: "Cerrar",
			financeSection: "Finanzas y seguridad",
			paymentMethods: "Métodos de pago",
			blockedUsers: "Usuarios bloqueados",
			noBlockedToast: "No hay usuarios bloqueados actualmente.",
			aboutSection: "Información y comunidad",
			aboutApp: "Acerca de Alpha Mate",
			aboutToast: "Alpha Mate v2.4.0 (Compilación 8849). Lanzamiento internacional oficial.",
			helpSupport: "Ayuda y soporte",
			helpToast: "Soporte 24/7 para creadores de Alpha Mate: support@alphamate.app",
			termsConditions: "Términos y condiciones",
			privacyPolicy: "Política de privacidad",
			deleteAccount: "Eliminar o desactivar cuenta",
			deleteAccountSubtitle: "Desactivación temporal (sin límite) o eliminación en 15 días con OTP",
			logOut: "Cerrar sesión",
			logoModalTitle: "Logotipo oficial de Alpha Mate",
			logoModalDescription: "Si tienes la URL exacta de la imagen o archivo SVG del sitio web oficial, pégala abajo para usarla en toda la app.",
			logoReset: "Restablecer",
			logoApply: "Aplicar logotipo",
			logoAppliedToast: "¡Logotipo personalizado aplicado en toda la aplicación!"
		}
	} },
	ar: { translation: {
		nav: {
			home: "الرئيسية",
			party: "حفلة",
			moments: "لحظات",
			store: "المتجر",
			chat: "الدردشة",
			me: "حسابي",
			mainNavigation: "التنقل الرئيسي",
			search: "بحث",
			notifications: "الإشعارات",
			switchToLight: "التبديل إلى الوضع الفاتح",
			switchToDark: "التبديل إلى الوضع الداكن"
		},
		settings: {
			title: "الإعدادات",
			refreshing: "جارٍ تحديث الإعدادات...",
			identityTitle: "هوية ألفا ميت",
			identitySubtitle: "بث مباشر • حفلة • تواصل",
			logoAsset: "ملف الشعار",
			androidSection: "بيئة أندرويد (APK و AAB)",
			androidTitle: "مركز أندرويد APK و AAB",
			androidBadge: "جاهز",
			androidSubtitle: "إعداد Capacitor الأصلي وأوامر البناء والتوقيع",
			offlineSection: "التخزين المؤقت وتطبيق الويب",
			offlineDescription: "يتم تخزين عناصر الواجهة الأساسية ومقتطفات الملفات الشخصية محلياً عبر Service Worker لبدء تشغيل أسرع وتصفح دون اتصال.",
			clearCacheButton: "مسح ذاكرة الملفات الشخصية المؤقتة",
			clearCacheSuccess: "تم مسح الذاكرة المؤقتة للملفات الشخصية. سيتم تحميل البيانات الجديدة تلقائياً.",
			clearCacheError: "تعذر مسح الذاكرة المؤقتة في الوقت الحالي.",
			multiAccountSection: "مبدّل الحسابات المتعددة",
			idsCount: "{{current}} / {{max}} حسابات",
			switchAccount: "تبديل الحساب ({{current}}/{{max}})",
			activeAccountHint: "النشط: @{{username}} • تبديل بلمسة واحدة دون كلمة مرور",
			addNewAccount: "إضافة حساب جديد",
			addNewAccountHint: "أنشئ حساباً أو سجل الدخول بحساب آخر ({{free}} مقاعد متاحة)",
			accountSecuritySection: "الحساب والأمان",
			editProfile: "تعديل الملف الشخصي",
			security2fa: "أمان الحساب والتحقق الثنائي",
			securityToast: "حالة أمان الحساب: التحقق الثنائي مفعّل وموثّق.",
			protected: "محمي",
			preferencesSection: "التفضيلات والبث",
			pushHub: "مركز الإشعارات الفورية",
			pushOn: "مفعّل",
			pushOff: "متوقف",
			pushSubtitle: "البث المباشر، الحفلات، الأصدقاء، الهدايا، الرسائل والإعجابات",
			broadcastQuality: "جودة البث المباشر",
			appearance: "مظهر التطبيق",
			appearanceSubtitle: "التبديل بين الوضع الداكن والفاتح",
			themeDark: "داكن",
			themeLight: "فاتح",
			themeSwitchedToast: "تم التبديل إلى الوضع {{mode}}",
			language: "اللغة",
			languageSubtitle: "لغة عرض التطبيق واتجاه النص",
			languageModalTitle: "اختر اللغة",
			languageModalSubtitle: "اختر لغة العرض المفضلة لديك. يتم تطبيق التغييرات فوراً.",
			languageUpdatedToast: "تم تغيير اللغة إلى {{language}}",
			rtlBadge: "من اليمين لليسار",
			currentBadge: "النشطة",
			close: "إغلاق",
			financeSection: "المالية والسلامة",
			paymentMethods: "طرق الدفع",
			blockedUsers: "المستخدمون المحظورون",
			noBlockedToast: "لا يوجد مستخدمون محظورون حالياً.",
			aboutSection: "حول التطبيق والمجتمع",
			aboutApp: "حول ألفا ميت",
			aboutToast: "Alpha Mate v2.4.0 (الإصدار 8849). الإصدار الدولي الرسمي.",
			helpSupport: "المساعدة والدعم",
			helpToast: "دعم المبدعين في Alpha Mate على مدار الساعة: support@alphamate.app",
			termsConditions: "الشروط والأحكام",
			privacyPolicy: "سياسة الخصوصية",
			deleteAccount: "حذف الحساب أو تعطيله",
			deleteAccountSubtitle: "تعطيل مؤقت (بلا حدود) أو حذف خلال 15 يوماً برمز تحقق",
			logOut: "تسجيل الخروج",
			logoModalTitle: "شعار ألفا ميت الرسمي",
			logoModalDescription: "إذا كان لديك رابط صورة أو ملف SVG الرسمي للموقع، الصقه أدناه لاستخدامه في كامل التطبيق.",
			logoReset: "استعادة الافتراضي",
			logoApply: "تطبيق الشعار",
			logoAppliedToast: "تم تطبيق الشعار المخصص في جميع أنحاء التطبيق!"
		}
	} },
	zh: { translation: {
		nav: {
			home: "首页",
			party: "派对",
			moments: "动态",
			store: "商城",
			chat: "聊天",
			me: "我的",
			mainNavigation: "主导航",
			search: "搜索",
			notifications: "通知",
			switchToLight: "切换到浅色模式",
			switchToDark: "切换到深色模式"
		},
		settings: {
			title: "设置",
			refreshing: "正在刷新设置...",
			identityTitle: "Alpha Mate 品牌标识",
			identitySubtitle: "直播 • 派对 • 社交",
			logoAsset: "标志素材",
			androidSection: "Android 环境 (APK 与 AAB)",
			androidTitle: "Android APK 与 AAB 中心",
			androidBadge: "就绪",
			androidSubtitle: "Capacitor 原生配置、构建命令与签名",
			offlineSection: "离线缓存与 Web 应用",
			offlineDescription: "核心界面资源和最近浏览的个人资料摘要会通过 Service Worker 缓存在本地，以实现更快启动和离线查看。",
			clearCacheButton: "清除个人资料缓存",
			clearCacheSuccess: "个人资料缓存已清除，最新资料将自动加载。",
			clearCacheError: "暂时无法清除缓存的个人资料。",
			multiAccountSection: "多账号切换",
			idsCount: "{{current}} / {{max}} 个账号",
			switchAccount: "切换账号 ({{current}}/{{max}})",
			activeAccountHint: "当前账号：@{{username}} • 一键免密切换",
			addNewAccount: "添加新账号",
			addNewAccountHint: "注册或登录其他账号（剩余 {{free}} 个名额）",
			accountSecuritySection: "账号与安全",
			editProfile: "编辑个人资料",
			security2fa: "账号安全与双重验证",
			securityToast: "账号安全状态：已启用并验证双重保护。",
			protected: "已保护",
			preferencesSection: "偏好设置与直播",
			pushHub: "推送通知中心",
			pushOn: "已开启",
			pushOff: "已关闭",
			pushSubtitle: "直播、派对、好友、礼物、消息与点赞",
			broadcastQuality: "直播画质",
			appearance: "主题模式",
			appearanceSubtitle: "在深色与浅色外观之间切换",
			themeDark: "深色",
			themeLight: "浅色",
			themeSwitchedToast: "已切换为{{mode}}模式",
			language: "语言",
			languageSubtitle: "应用显示语言与排版方向",
			languageModalTitle: "选择语言",
			languageModalSubtitle: "选择您偏好的显示语言，更改将立即生效。",
			languageUpdatedToast: "语言已切换为 {{language}}",
			rtlBadge: "从右到左",
			currentBadge: "当前",
			close: "关闭",
			financeSection: "财务与安全",
			paymentMethods: "支付方式",
			blockedUsers: "黑名单用户",
			noBlockedToast: "当前没有已屏蔽的用户。",
			aboutSection: "关于与社区",
			aboutApp: "关于 Alpha Mate",
			aboutToast: "Alpha Mate v2.4.0 (构建 8849)。官方国际发行版。",
			helpSupport: "帮助与支持",
			helpToast: "Alpha Mate 24/7 创作者支持：support@alphamate.app",
			termsConditions: "服务条款",
			privacyPolicy: "隐私政策",
			deleteAccount: "注销或停用账号",
			deleteAccountSubtitle: "临时停用（不限次数）或通过验证码 15 天注销",
			logOut: "退出登录",
			logoModalTitle: "Alpha Mate 官方标志",
			logoModalDescription: "如果您有官网图片或 SVG 标志的直链，请粘贴到下方以在全局应用中使用。",
			logoReset: "恢复默认",
			logoApply: "应用标志",
			logoAppliedToast: "自定义官方标志已应用至整个应用！"
		}
	} }
};
// src/i18n/index.ts
var LANGUAGE_STORAGE_KEY = "alphamate_language";
var SUPPORTED_CODES = new Set(SUPPORTED_LANGUAGES.map((l) => l.code));
function normalizeLanguageCode(raw) {
	if (!raw) return "en";
	const base = raw.toLowerCase().split(/[-_]/)[0];
	if (SUPPORTED_CODES.has(base)) return base;
	return "en";
}
function getLanguageOption(code) {
	const normalized = normalizeLanguageCode(code);
	return SUPPORTED_LANGUAGES.find((lang) => lang.code === normalized) ?? SUPPORTED_LANGUAGES[0];
}
function detectInitialLanguage() {
	try {
		if (typeof window !== "undefined") {
			const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
			if (stored && SUPPORTED_CODES.has(stored)) return stored;
			if (typeof navigator !== "undefined" && navigator.language) return normalizeLanguageCode(navigator.language);
		}
	} catch {}
	return "en";
}
function applyDocumentLanguage(code) {
	const option = getLanguageOption(code);
	if (typeof document !== "undefined") {
		document.documentElement.lang = option.code;
		document.documentElement.dir = option.dir;
	}
	try {
		if (typeof window !== "undefined") window.localStorage.setItem(LANGUAGE_STORAGE_KEY, option.code);
	} catch {}
}
var initialLanguage = detectInitialLanguage();
instance.use(initReactI18next).init({
	resources,
	lng: initialLanguage,
	fallbackLng: "en",
	supportedLngs: SUPPORTED_LANGUAGES.map((l) => l.code),
	interpolation: { escapeValue: false },
	react: { useSuspense: false }
});
applyDocumentLanguage(initialLanguage);
instance.on("languageChanged", (lng) => {
	applyDocumentLanguage(lng);
});
// src/context/ThemeContext.tsx
var import_jsx_runtime = require_jsx_runtime();
var THEME_STORAGE_KEY = "alphamate_theme";
var CUSTOM_APP_BG_STORAGE_KEY = "alphamate_custom_app_bg_v1";
var CUSTOM_APP_BG_DIM_KEY = "alphamate_custom_app_bg_dim_v1";
var DARK_THEME_COLOR = "#09070F";
var LIGHT_THEME_COLOR = "#F5F3FA";
var ThemeContext = (0, import_react.createContext)(void 0);
function isValidTheme(value) {
	return value === "dark" || value === "light";
}
function getInitialTheme() {
	try {
		if (typeof window !== "undefined") {
			const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
			if (isValidTheme(stored)) return stored;
		}
	} catch {}
	return "dark";
}
function getInitialCustomBg() {
	try {
		if (typeof window !== "undefined") {
			const stored = window.localStorage.getItem(CUSTOM_APP_BG_STORAGE_KEY);
			if (stored && (stored.startsWith("data:image/") || stored.startsWith("https://") || stored.startsWith("http://"))) return stored;
		}
	} catch {}
	return null;
}
function getInitialCustomBgDim() {
	try {
		if (typeof window !== "undefined") {
			const raw = Number(window.localStorage.getItem(CUSTOM_APP_BG_DIM_KEY));
			if (Number.isFinite(raw) && raw >= .15 && raw <= .85) return raw;
		}
	} catch {}
	return .45;
}
function applyThemeToDocument(theme) {
	if (typeof document !== "undefined") {
		const root = document.documentElement;
		root.classList.toggle("dark", theme === "dark");
		root.classList.toggle("light", theme === "light");
		root.dataset.theme = theme;
		root.style.colorScheme = theme;
		const metaThemeColor = document.querySelector("meta[name=\"theme-color\"]");
		if (metaThemeColor) metaThemeColor.setAttribute("content", theme === "dark" ? DARK_THEME_COLOR : LIGHT_THEME_COLOR);
	}
	try {
		if (typeof window !== "undefined") window.localStorage.setItem(THEME_STORAGE_KEY, theme);
	} catch {}
}
var ThemeProvider = ({ children }) => {
	const [theme, setThemeState] = (0, import_react.useState)(() => getInitialTheme());
	const [customAppBackground, setCustomAppBackgroundState] = (0, import_react.useState)(() => getInitialCustomBg());
	const [customAppBackgroundDim, setCustomAppBackgroundDimState] = (0, import_react.useState)(() => getInitialCustomBgDim());
	(0, import_react.useEffect)(() => {
		applyThemeToDocument(theme);
	}, [theme]);
	(0, import_react.useEffect)(() => {
		const handleStorage = (event) => {
			if (event.key === "alphamate_theme" && isValidTheme(event.newValue)) setThemeState(event.newValue);
			else if (event.key === "alphamate_custom_app_bg_v1") setCustomAppBackgroundState(event.newValue || null);
			else if (event.key === "alphamate_custom_app_bg_dim_v1" && event.newValue) {
				const parsed = Number(event.newValue);
				if (Number.isFinite(parsed)) setCustomAppBackgroundDimState(parsed);
			}
		};
		window.addEventListener("storage", handleStorage);
		return () => window.removeEventListener("storage", handleStorage);
	}, []);
	const setTheme = (0, import_react.useCallback)((mode) => {
		setThemeState(mode);
	}, []);
	const toggleTheme = (0, import_react.useCallback)(() => {
		setThemeState((prev) => prev === "dark" ? "light" : "dark");
	}, []);
	const setCustomAppBackground = (0, import_react.useCallback)((dataUrl) => {
		setCustomAppBackgroundState(dataUrl);
		try {
			if (dataUrl) window.localStorage.setItem(CUSTOM_APP_BG_STORAGE_KEY, dataUrl);
			else window.localStorage.removeItem(CUSTOM_APP_BG_STORAGE_KEY);
		} catch {}
	}, []);
	const setCustomAppBackgroundDim = (0, import_react.useCallback)((dim) => {
		const clamped = Math.min(.85, Math.max(.15, dim));
		setCustomAppBackgroundDimState(clamped);
		try {
			window.localStorage.setItem(CUSTOM_APP_BG_DIM_KEY, String(clamped));
		} catch {}
	}, []);
	const value = (0, import_react.useMemo)(() => ({
		theme,
		isDark: theme === "dark",
		isLight: theme === "light",
		setTheme,
		toggleTheme,
		customAppBackground,
		customAppBackgroundDim,
		setCustomAppBackground,
		setCustomAppBackgroundDim
	}), [
		theme,
		setTheme,
		toggleTheme,
		customAppBackground,
		customAppBackgroundDim,
		setCustomAppBackground,
		setCustomAppBackgroundDim
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeContext.Provider, {
		value,
		children
	});
};
function useTheme() {
	const ctx = (0, import_react.useContext)(ThemeContext);
	if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
	return ctx;
}
// src/components/common/PullToRefresh.tsx
var PULL_THRESHOLD = 64;
var MAX_PULL_PX = 96;
function isDescendantOfBlocker(target, root) {
	let node = target;
	while (node && node !== root) {
		if (node.dataset?.noPtr === "true" || node.getAttribute("role") === "dialog" || node.tagName === "INPUT" || node.tagName === "TEXTAREA" || node.tagName === "SELECT") return true;
		const overflowY = window.getComputedStyle(node).overflowY;
		if ((overflowY === "auto" || overflowY === "scroll") && node.scrollHeight > node.clientHeight + 2) {
			if (node.scrollTop > 2) return true;
		}
		node = node.parentElement;
	}
	return false;
}
var PullToRefresh = ({ onRefresh, scrollContainerRef, children, className = "", disabled = false, label = "Refreshing...", overlayMode = false }) => {
	const internalRef = (0, import_react.useRef)(null);
	const [pullDistance, setPullDistance] = (0, import_react.useState)(0);
	const [status, setStatus] = (0, import_react.useState)("idle");
	const [feedbackText, setFeedbackText] = (0, import_react.useState)("");
	const startYRef = (0, import_react.useRef)(null);
	const startXRef = (0, import_react.useRef)(null);
	const isTrackingRef = (0, import_react.useRef)(false);
	const isRefreshingRef = (0, import_react.useRef)(false);
	const pullDistanceRef = (0, import_react.useRef)(0);
	const onRefreshRef = (0, import_react.useRef)(onRefresh);
	onRefreshRef.current = onRefresh;
	const setPullSafe = (px) => {
		pullDistanceRef.current = px;
		setPullDistance(px);
	};
	const triggerRefresh = (0, import_react.useCallback)(async () => {
		if (isRefreshingRef.current || disabled) return;
		isRefreshingRef.current = true;
		setStatus("refreshing");
		setPullSafe(52);
		const startedAt = Date.now();
		let result = {
			ok: true,
			message: "Refreshed"
		};
		try {
			const res = await Promise.race([Promise.resolve(onRefreshRef.current()), new Promise((resolve) => window.setTimeout(() => resolve({
				ok: true,
				message: "Synced"
			}), 1e4))]);
			if (res && typeof res === "object" && typeof res.ok === "boolean") result = res;
		} catch (err) {
			result = {
				ok: false,
				message: err?.message || "Network unavailable. Check connection."
			};
		}
		const elapsed = Date.now() - startedAt;
		if (elapsed < 450) await new Promise((r) => window.setTimeout(r, 450 - elapsed));
		setFeedbackText(result.message || (result.ok ? "Refreshed" : "Connection error"));
		setStatus(result.ok ? "done" : "error");
		setPullSafe(0);
		window.setTimeout(() => {
			isRefreshingRef.current = false;
			setStatus((prev) => prev === "done" || prev === "error" ? "idle" : prev);
		}, 1700);
	}, [disabled]);
	(0, import_react.useEffect)(() => {
		if (disabled) return;
		const container = scrollContainerRef?.current || internalRef.current;
		if (!container) return;
		const getScrollTop = () => {
			if (scrollContainerRef?.current) return scrollContainerRef.current.scrollTop;
			return container.scrollTop;
		};
		const handleTouchStart = (e) => {
			if (isRefreshingRef.current || e.touches.length !== 1) return;
			if (getScrollTop() > 2) return;
			if (isDescendantOfBlocker(e.target, container)) return;
			startYRef.current = e.touches[0].clientY;
			startXRef.current = e.touches[0].clientX;
			isTrackingRef.current = true;
		};
		const handleTouchMove = (e) => {
			if (!isTrackingRef.current || startYRef.current === null || startXRef.current === null) return;
			if (isRefreshingRef.current) return;
			const currentY = e.touches[0].clientY;
			const currentX = e.touches[0].clientX;
			const deltaY = currentY - startYRef.current;
			const deltaX = currentX - startXRef.current;
			if (deltaY <= 0 || getScrollTop() > 2 || Math.abs(deltaX) > Math.abs(deltaY) * 1.1) {
				if (pullDistanceRef.current > 0) {
					setPullSafe(0);
					setStatus("idle");
				}
				if (deltaY < -6 || Math.abs(deltaX) > 14) isTrackingRef.current = false;
				return;
			}
			if (deltaY > 10) {
				const damped = Math.min(MAX_PULL_PX, (deltaY - 10) * .48);
				setPullSafe(damped);
				setStatus(damped >= PULL_THRESHOLD ? "ready" : "pulling");
			}
		};
		const handleTouchEnd = () => {
			if (!isTrackingRef.current) return;
			isTrackingRef.current = false;
			startYRef.current = null;
			startXRef.current = null;
			if (pullDistanceRef.current >= PULL_THRESHOLD && !isRefreshingRef.current) triggerRefresh();
			else if (!isRefreshingRef.current) {
				setPullSafe(0);
				setStatus("idle");
			}
		};
		const handlePointerDown = (e) => {
			if (e.pointerType === "touch" || e.button !== 0 || isRefreshingRef.current) return;
			if (getScrollTop() > 2) return;
			if (isDescendantOfBlocker(e.target, container)) return;
			if (e.target?.closest("button, a, input, textarea, select")) return;
			startYRef.current = e.clientY;
			startXRef.current = e.clientX;
			isTrackingRef.current = true;
		};
		const handlePointerMove = (e) => {
			if (e.pointerType === "touch" || !isTrackingRef.current || startYRef.current === null || startXRef.current === null) return;
			const deltaY = e.clientY - startYRef.current;
			const deltaX = e.clientX - startXRef.current;
			if (deltaY <= 0 || getScrollTop() > 2 || Math.abs(deltaX) > Math.abs(deltaY) * 1.1) {
				if (pullDistanceRef.current > 0) {
					setPullSafe(0);
					setStatus("idle");
				}
				return;
			}
			if (deltaY > 12) {
				const damped = Math.min(MAX_PULL_PX, (deltaY - 12) * .45);
				setPullSafe(damped);
				setStatus(damped >= PULL_THRESHOLD ? "ready" : "pulling");
			}
		};
		const handlePointerUp = (e) => {
			if (e.pointerType === "touch") return;
			handleTouchEnd();
		};
		container.addEventListener("touchstart", handleTouchStart, { passive: true });
		container.addEventListener("touchmove", handleTouchMove, { passive: true });
		container.addEventListener("touchend", handleTouchEnd, { passive: true });
		container.addEventListener("touchcancel", handleTouchEnd, { passive: true });
		container.addEventListener("pointerdown", handlePointerDown, { passive: true });
		window.addEventListener("pointermove", handlePointerMove, { passive: true });
		window.addEventListener("pointerup", handlePointerUp, { passive: true });
		return () => {
			container.removeEventListener("touchstart", handleTouchStart);
			container.removeEventListener("touchmove", handleTouchMove);
			container.removeEventListener("touchend", handleTouchEnd);
			container.removeEventListener("touchcancel", handleTouchEnd);
			container.removeEventListener("pointerdown", handlePointerDown);
			window.removeEventListener("pointermove", handlePointerMove);
			window.removeEventListener("pointerup", handlePointerUp);
		};
	}, [
		disabled,
		scrollContainerRef,
		triggerRefresh
	]);
	const showFloatingIndicator = status !== "idle" || pullDistance > 2;
	const progress = Math.min(1, pullDistance / PULL_THRESHOLD);
	const translateY = status === "refreshing" ? 14 : status === "done" || status === "error" ? 12 : Math.max(-48, pullDistance - 48);
	const indicatorOverlay = showFloatingIndicator ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"aria-live": "polite",
		className: "pointer-events-none fixed left-1/2 top-[calc(var(--app-safe-top,0px)+12px)] z-[85] -translate-x-1/2 transition-[transform,opacity] duration-200 ease-out",
		style: {
			transform: `translateY(${Math.max(0, translateY)}px)`,
			opacity: status === "done" || status === "error" || status === "refreshing" ? 1 : Math.min(1, progress * 1.25)
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-bold shadow-2xl backdrop-blur-md ${status === "error" ? "border-rose-500/50 bg-[#220914]/95 text-rose-200" : status === "done" ? "border-emerald-400/45 bg-[#0C211A]/95 text-emerald-200" : "border-[#A855F7]/45 bg-[#150B29]/95 text-white"}`,
			children: [status === "refreshing" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-3.5 w-3.5 animate-spin text-[#EC4899]" }) : status === "done" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-400" }) : status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "h-3.5 w-3.5 text-rose-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {
				className: "h-3.5 w-3.5 text-[#C084FC] transition-transform duration-150",
				style: { transform: `rotate(${status === "ready" ? 180 : Math.round(progress * 120)}deg)` }
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap",
				children: status === "refreshing" ? label : status === "done" || status === "error" ? feedbackText : status === "ready" ? "Release to refresh" : "Pull to refresh"
			})]
		})
	}) : null;
	if (scrollContainerRef && !children) return indicatorOverlay;
	if (overlayMode) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: internalRef,
		className: className || "relative w-full h-full",
		children: [indicatorOverlay, children]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: internalRef,
		className: `relative ${className || "w-full min-h-full"}`,
		children: [indicatorOverlay, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "transition-transform duration-150 ease-out will-change-transform",
			style: { transform: pullDistance > 0 && status !== "idle" ? `translateY(${Math.round(pullDistance * .35)}px)` : void 0 },
			children
		})]
	});
};
var RefreshScopeButton = ({ scope, onAfterRefresh, onBeforeRefresh, compact = false, label = "Refresh", title = "Refresh current view & reconnect network", className = "" }) => {
	const { refreshScope } = useApp();
	const [isSpinning, setIsSpinning] = (0, import_react.useState)(false);
	const handleClick = async (e) => {
		e.stopPropagation();
		if (isSpinning) return;
		setIsSpinning(true);
		onBeforeRefresh?.();
		const started = Date.now();
		try {
			const res = await refreshScope(scope);
			const elapsed = Date.now() - started;
			if (elapsed < 400) await new Promise((r) => window.setTimeout(r, 400 - elapsed));
			onAfterRefresh?.(res);
		} finally {
			setIsSpinning(false);
		}
	};
	if (compact) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick: handleClick,
		disabled: isSpinning,
		title,
		"aria-label": title,
		className: `flex items-center justify-center rounded-full border border-white/15 bg-black/55 backdrop-blur-md text-zinc-200 hover:text-white hover:border-[#A855F7]/50 active:scale-90 transition-all cursor-pointer disabled:opacity-60 ${className || "w-8 h-8"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${isSpinning ? "animate-spin text-[#EC4899]" : ""}` })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: handleClick,
		disabled: isSpinning,
		title,
		"aria-label": title,
		className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#A855F7]/30 bg-[#180E2C]/90 text-xs font-bold text-purple-100 hover:text-white hover:border-[#EC4899]/60 active:scale-95 transition-all cursor-pointer disabled:opacity-60 ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${isSpinning ? "animate-spin text-[#EC4899]" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "whitespace-nowrap",
			children: isSpinning ? "Refreshing..." : label
		})]
	});
};
// src/utils/partyDeepLink.ts
var DEFAULT_PUBLIC_WEB_ORIGIN = "https://alphamate.app";
/**
* Resolves the canonical shareable origin for web and Capacitor native builds.
*/
function getShareableAppOrigin() {
	if (typeof window !== "undefined" && !Capacitor.isNativePlatform()) {
		const { origin, protocol, hostname } = window.location;
		if (!(protocol === "capacitor:" || protocol === "file:" || hostname === "localhost" || hostname === "127.0.0.1") && origin && /^https?:\/\//i.test(origin)) return origin.replace(/\/+$/, "");
		if (origin && /^https?:\/\//i.test(origin)) return origin.replace(/\/+$/, "");
	}
	return DEFAULT_PUBLIC_WEB_ORIGIN;
}
/**
* Generates a deep link and rich invite copy for a live Party Room.
*/
function buildPartyRoomDeepLink(room, inviter) {
	const origin = getShareableAppOrigin();
	const safeRoomId = String(room.id || "").trim();
	const roomTitle = (room.title || `${room.host?.displayName || "Alpha Mate"}'s Party`).trim();
	const hostName = (room.host?.displayName || "Host").trim();
	const inviterName = (inviter?.displayName || hostName).trim();
	const inviterUsername = (inviter?.username || "").replace(/^@/, "").trim();
	const params = new URLSearchParams();
	params.set("party", safeRoomId);
	if (inviterUsername) params.set("ref", inviterUsername);
	const webUrl = `${origin}/?${params.toString()}`;
	const nativeDeepLink = `alphamate://party/${encodeURIComponent(safeRoomId)}${inviterUsername ? `?ref=${encodeURIComponent(inviterUsername)}` : ""}`;
	const shareTitle = `${roomTitle} • Alpha Mate Party`;
	const shareText = `Join ${inviterName} live in "${roomTitle}" on Alpha Mate! Tap to enter the voice party room:`;
	return {
		roomId: safeRoomId,
		roomTitle,
		hostName,
		inviterName,
		inviterUsername,
		webUrl,
		nativeDeepLink,
		shareTitle,
		shareText,
		fullMessage: `${shareText}\n${webUrl}`
	};
}
/**
* Extracts a Party Room ID from a web URL, hash fragment, or custom alphamate:// deep link.
*/
function extractPartyRoomIdFromUrl(rawUrl) {
	if (!rawUrl || typeof rawUrl !== "string") return null;
	const trimmed = rawUrl.trim();
	if (!trimmed) return null;
	try {
		const customMatch = trimmed.match(/^alphamate:\/\/party\/([^/?#]+)/i);
		if (customMatch?.[1]) return decodeURIComponent(customMatch[1]).trim() || null;
		const parsed = new URL(trimmed, typeof window !== "undefined" ? window.location.origin : DEFAULT_PUBLIC_WEB_ORIGIN);
		const queryRoomId = parsed.searchParams.get("party") || parsed.searchParams.get("partyRoom") || parsed.searchParams.get("room");
		if (queryRoomId && queryRoomId.trim()) return queryRoomId.trim();
		const pathMatch = parsed.pathname.match(/\/party\/([^/?#]+)/i);
		if (pathMatch?.[1]) return decodeURIComponent(pathMatch[1]).trim() || null;
		const hashMatch = parsed.hash.match(/^#\/?party\/([^/?#]+)/i);
		if (hashMatch?.[1]) return decodeURIComponent(hashMatch[1]).trim() || null;
	} catch {
		return null;
	}
	return null;
}
/**
* Checks whether platform-integrated native sharing (Web Share API or Capacitor Share plugin) is available.
*/
function isNativeShareSupported() {
	if (Capacitor.isNativePlatform() && Capacitor.isPluginAvailable("Share")) return true;
	return typeof navigator !== "undefined" && typeof navigator.share === "function";
}
/**
* Invokes platform-integrated sharing (Capacitor Share plugin or Web Share API).
*/
async function triggerNativePartyShare(payload) {
	if (Capacitor.isNativePlatform() && Capacitor.isPluginAvailable("Share")) try {
		const capPlugins = window?.Capacitor?.Plugins;
		if (capPlugins?.Share?.share) {
			await capPlugins.Share.share({
				title: payload.shareTitle,
				text: payload.shareText,
				url: payload.webUrl,
				dialogTitle: "Share Party Room"
			});
			return "shared";
		}
	} catch (err) {
		const msg = String(err?.message || "").toLowerCase();
		if (msg.includes("cancel") || msg.includes("abort")) return "cancelled";
	}
	if (typeof navigator !== "undefined" && typeof navigator.share === "function") try {
		await navigator.share({
			title: payload.shareTitle,
			text: payload.shareText,
			url: payload.webUrl
		});
		return "shared";
	} catch (err) {
		if (err?.name === "AbortError") return "cancelled";
		return "unsupported";
	}
	return "unsupported";
}
/**
* Builds direct external app / social sharing URLs for anchor links (no window.open needed).
*/
function buildSocialShareUrls(payload) {
	const encodedUrl = encodeURIComponent(payload.webUrl);
	const encodedText = encodeURIComponent(payload.shareText);
	const encodedFull = encodeURIComponent(payload.fullMessage);
	const encodedTitle = encodeURIComponent(payload.shareTitle);
	return {
		whatsapp: `https://api.whatsapp.com/send?text=${encodedFull}`,
		telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`,
		twitter: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
		facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`,
		sms: `sms:?&body=${encodedFull}`,
		email: `mailto:?subject=${encodedTitle}&body=${encodedFull}`
	};
}
// src/components/common/ThemeToggle.tsx
var ThemeToggle = ({ variant = "icon", className = "", onChange }) => {
	const { theme, isDark, setTheme, toggleTheme } = useTheme();
	const { t } = useTranslation();
	const handleToggle = () => {
		const next = isDark ? "light" : "dark";
		toggleTheme();
		onChange?.(next);
	};
	const handleSelect = (mode) => {
		if (mode === theme) return;
		setTheme(mode);
		onChange?.(mode);
	};
	if (variant === "segmented") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "group",
		"aria-label": t("settings.appearance"),
		className: `inline-flex items-center p-0.5 rounded-xl bg-[#EFE9FB] dark:bg-[#0F0A20] border border-[#7928CA]/20 dark:border-[#A855F7]/30 shrink-0 ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => handleSelect("light"),
			"aria-pressed": theme === "light",
			className: `flex items-center gap-1 px-2.5 py-1 rounded-[10px] text-[10px] font-bold transition-all cursor-pointer ${theme === "light" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-sm" : "text-[#5E5278] dark:text-zinc-400 hover:text-[#140D26] dark:hover:text-white"}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("settings.themeLight") })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => handleSelect("dark"),
			"aria-pressed": theme === "dark",
			className: `flex items-center gap-1 px-2.5 py-1 rounded-[10px] text-[10px] font-bold transition-all cursor-pointer ${theme === "dark" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-sm" : "text-[#5E5278] dark:text-zinc-400 hover:text-[#140D26] dark:hover:text-white"}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("settings.themeDark") })]
		})]
	});
	if (variant === "pill") {
		const label = isDark ? t("nav.switchToLight") : t("nav.switchToDark");
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: handleToggle,
			title: label,
			"aria-label": label,
			"aria-pressed": !isDark,
			className: `flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold transition-all cursor-pointer border bg-white/90 dark:bg-[#1F1338] text-[#140D26] dark:text-zinc-200 border-[#7928CA]/20 dark:border-[#A855F7]/30 hover:border-[#A855F7]/60 shadow-sm ${className}`,
			children: [isDark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-3.5 h-3.5 text-amber-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-3.5 h-3.5 text-[#7928CA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isDark ? t("settings.themeLight") : t("settings.themeDark") })]
		});
	}
	const label = isDark ? t("nav.switchToLight") : t("nav.switchToDark");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick: handleToggle,
		title: label,
		"aria-label": label,
		"aria-pressed": !isDark,
		className: `w-8.5 h-8.5 sm:w-9 sm:h-9 rounded-full bg-white/90 dark:bg-[#1A1133]/85 backdrop-blur-md border border-[#7928CA]/20 dark:border-white/10 flex items-center justify-center text-[#7928CA] dark:text-amber-300 hover:border-[#A855F7]/60 active:scale-95 transition-all cursor-pointer shadow-md shadow-purple-900/10 dark:shadow-black/30 ${className}`,
		children: isDark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-4 h-4 transition-transform duration-200" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-4 h-4 transition-transform duration-200" })
	});
};
// src/components/layout/DeviceFrame.tsx
var DeviceFrame = ({ children }) => {
	const { deviceMode, setDeviceMode, currentScreen } = useApp();
	const { customAppBackground, customAppBackgroundDim } = useTheme();
	const showCustomBg = Boolean(customAppBackground) && currentScreen !== "splash" && currentScreen !== "party_room" && currentScreen !== "live_stream";
	const customBgLayer = showCustomBg && customAppBackground ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-none absolute inset-0 z-0 overflow-hidden",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: customAppBackground,
			alt: "",
			className: "w-full h-full object-cover object-center"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 bg-[#09070F]",
			style: { opacity: customAppBackgroundDim }
		})]
	}) : null;
	if (currentScreen === "privacy_policy" || currentScreen === "terms_conditions" || currentScreen === "delete_account") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-full h-[var(--app-viewport-height,100dvh)] min-h-[var(--app-viewport-height,100dvh)] bg-[#F5F3FA] dark:bg-[#09070F] pt-[var(--app-safe-top)] pb-[var(--app-safe-bottom)] pl-[var(--app-safe-left)] pr-[var(--app-safe-right)] overflow-hidden flex flex-col transition-colors duration-200",
		children
	});
	if (deviceMode === "admin") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-full h-[var(--app-viewport-height,100dvh)] min-h-0 flex flex-col overflow-hidden bg-[#F5F3FA] dark:bg-[#07040D] pt-[var(--app-safe-top)] pb-[var(--app-safe-bottom)] transition-colors duration-200",
		children
	});
	if (deviceMode === "responsive") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full h-[var(--app-viewport-height,100dvh)] bg-[#F5F3FA] dark:bg-[#09070F] pt-[var(--app-safe-top)] pb-[var(--app-safe-bottom)] pl-[var(--app-safe-left)] pr-[var(--app-safe-right)] flex flex-col overflow-hidden transition-colors duration-200",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "h-10 bg-white/95 dark:bg-[#0E081D] border-b border-[#7928CA]/15 dark:border-[#A855F7]/20 px-4 flex items-center justify-between text-xs text-[#5E5278] dark:text-zinc-400 shrink-0 transition-colors",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-[#140D26] dark:text-white truncate",
					children: "ALPHA MATE Responsive Mobile Shell"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 shrink-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, { variant: "pill" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setDeviceMode("mobile"),
						className: "px-2.5 py-1 rounded-lg bg-[#EFE9FB] dark:bg-[#1F1338] text-[#140D26] dark:text-white hover:bg-[#E4DAF8] dark:hover:bg-[#2C1C4E] flex items-center gap-1.5 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Mobile Frame" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setDeviceMode("admin"),
						className: "px-2.5 py-1 rounded-lg bg-[#7928CA]/15 dark:bg-[#7928CA]/30 text-[#7928CA] dark:text-[#C084FC] hover:bg-[#7928CA]/25 dark:hover:bg-[#7928CA]/50 flex items-center gap-1.5 cursor-pointer font-bold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Admin Web Dashboard" })]
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `flex-1 w-full max-w-[420px] mx-auto overflow-hidden flex flex-col h-full min-h-0 relative ${showCustomBg ? "alphamate-custom-bg-active" : ""}`,
			children: [customBgLayer, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 flex-1 flex flex-col min-h-0 overflow-hidden",
				children
			})]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "h-[var(--app-viewport-height,100dvh)] min-h-[var(--app-viewport-height,100dvh)] w-full bg-[#F5F3FA] sm:bg-[#EAE5F5] dark:bg-[#09070F] dark:sm:bg-[#05030A] flex flex-col items-center justify-center sm:py-4 p-0 overflow-hidden transition-colors duration-200",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "hidden sm:flex items-center gap-2 mb-3 px-3 py-1.5 rounded-full bg-white/90 dark:bg-[#120B24]/90 border border-[#7928CA]/20 dark:border-[#A855F7]/30 shadow-xl backdrop-blur-md transition-colors",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setDeviceMode("mobile"),
					className: `flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${deviceMode === "mobile" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md" : "text-[#5E5278] dark:text-zinc-400 hover:text-[#140D26] dark:hover:text-white"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Mobile Device" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setDeviceMode("responsive"),
					className: "flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer text-[#5E5278] dark:text-zinc-400 hover:text-[#140D26] dark:hover:text-white",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Full Responsive" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setDeviceMode("admin"),
					className: "flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-amber-700 dark:text-amber-300 hover:text-amber-800 dark:hover:text-amber-200 transition-all cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Admin Console" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-px h-4 bg-[#7928CA]/20 dark:bg-white/15 mx-0.5" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, { variant: "pill" })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full sm:w-[412px] h-full sm:h-[844px] sm:max-h-[94vh] sm:rounded-[44px] bg-[#F5F3FA] dark:bg-[#09070F] pt-[var(--app-safe-top)] pb-[var(--app-safe-bottom)] pl-[var(--app-safe-left)] pr-[var(--app-safe-right)] sm:p-0 sm:border-[8px] sm:border-[#D7CEF0] dark:sm:border-[#1E1438] sm:ring-1 sm:ring-[#7928CA]/25 dark:sm:ring-[#A855F7]/40 shadow-[0_20px_60px_-15px_rgba(121,40,202,0.22)] dark:shadow-[0_20px_60px_-15px_rgba(121,40,202,0.4)] flex flex-col overflow-hidden transition-colors duration-200",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hidden sm:flex h-9 shrink-0 w-full bg-[#F5F3FA] dark:bg-[#09070F] px-7 items-center justify-between text-[11px] font-bold text-[#140D26] dark:text-zinc-300 select-none z-50 transition-colors",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "9:41" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-keep-dark": "true",
							className: "w-24 h-4.5 rounded-full bg-black border border-white/10 flex items-center justify-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-[#7928CA]/80 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[8px] text-zinc-400 font-mono",
								children: "AM"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 text-[#5E5278] dark:text-zinc-400",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Signal, { className: "w-3 h-3" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wifi, { className: "w-3 h-3" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Battery, { className: "w-3.5 h-3.5" })
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `flex-1 w-full overflow-hidden relative flex flex-col min-h-0 ${showCustomBg ? "alphamate-custom-bg-active" : ""}`,
					children: [customBgLayer, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative z-10 flex-1 flex flex-col min-h-0 overflow-hidden",
						children
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden sm:flex h-3.5 shrink-0 w-full bg-[#F5F3FA] dark:bg-[#09070F] items-center justify-center pointer-events-none z-50 transition-colors",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-28 h-1 rounded-full bg-[#7928CA]/30 dark:bg-zinc-600/70" })
				})
			]
		})]
	});
};
// src/screens/SplashScreen.tsx
var OFFICIAL_TRANSPARENT_LOGO = "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png";
var SplashScreen = () => {
	const { setCurrentScreen, isAuthenticated, firebaseUser, firebaseAuthLoading, isEmailVerified, customLogoUrl } = useApp();
	const [minDelayElapsed, setMinDelayElapsed] = (0, import_react.useState)(false);
	const [tapPending, setTapPending] = (0, import_react.useState)(false);
	const [logoFallbackIndex, setLogoFallbackIndex] = (0, import_react.useState)(0);
	const canvasRef = (0, import_react.useRef)(null);
	const logoCandidates = [
		customLogoUrl,
		OFFICIAL_TRANSPARENT_LOGO,
		"/alpha-mate-logo-emblem.png",
		"/alpha-mate-logo-emblem.webp"
	].filter(Boolean);
	const logoSrc = logoCandidates[Math.min(logoFallbackIndex, logoCandidates.length - 1)] || OFFICIAL_TRANSPARENT_LOGO;
	const navigateNext = import_react.useCallback(() => {
		if (isAuthenticated && firebaseUser && isEmailVerified) setCurrentScreen("home");
		else setCurrentScreen("welcome");
	}, [
		isAuthenticated,
		firebaseUser,
		isEmailVerified,
		setCurrentScreen
	]);
	(0, import_react.useEffect)(() => {
		const timer = window.setTimeout(() => {
			setMinDelayElapsed(true);
		}, 3e3);
		return () => window.clearTimeout(timer);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!firebaseAuthLoading && (minDelayElapsed || tapPending)) navigateNext();
	}, [
		firebaseAuthLoading,
		minDelayElapsed,
		tapPending,
		navigateNext
	]);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const prefersReduced = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		let rafId = 0;
		let width = 0;
		let height = 0;
		const palette = [
			"rgba(168, 85, 247, 1)",
			"rgba(236, 72, 153, 1)",
			"rgba(251, 191, 36, 1)",
			"rgba(192, 132, 252, 1)",
			"rgba(56, 189, 248, 1)"
		];
		let particles = [];
		const resize = () => {
			const rect = canvas.getBoundingClientRect();
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			width = Math.max(1, rect.width);
			height = Math.max(1, rect.height);
			canvas.width = Math.round(width * dpr);
			canvas.height = Math.round(height * dpr);
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			const count = Math.min(46, Math.max(24, Math.floor(width * height / 14e3)));
			particles = Array.from({ length: count }, (_, idx) => {
				const isBokeh = idx % 5 === 0;
				return {
					x: Math.random() * width,
					y: Math.random() * height,
					radius: isBokeh ? 10 + Math.random() * 24 : 1.1 + Math.random() * 2.4,
					speedY: isBokeh ? .18 + Math.random() * .25 : .32 + Math.random() * .58,
					driftX: (Math.random() - .5) * .35,
					phase: Math.random() * Math.PI * 2,
					alpha: isBokeh ? .06 + Math.random() * .09 : .3 + Math.random() * .55,
					hue: palette[idx % palette.length]
				};
			});
		};
		resize();
		window.addEventListener("resize", resize);
		const drawRibbon = (t, baseY, amp, freq, speed, thickness, colorStart, colorMid, colorEnd) => {
			ctx.save();
			ctx.beginPath();
			const step = Math.max(16, Math.floor(width / 28));
			for (let x = -step; x <= width + step; x += step) {
				const y = baseY + Math.sin(x * freq + t * speed) * amp + Math.cos(x * freq * .55 - t * speed * .7) * (amp * .45);
				if (x === -step) ctx.moveTo(x, y);
				else ctx.lineTo(x, y);
			}
			ctx.lineTo(width + step, baseY + thickness);
			ctx.lineTo(-step, baseY + thickness);
			ctx.closePath();
			const grad = ctx.createLinearGradient(0, baseY - amp, width, baseY + thickness);
			grad.addColorStop(0, colorStart);
			grad.addColorStop(.5, colorMid);
			grad.addColorStop(1, colorEnd);
			ctx.fillStyle = grad;
			ctx.fill();
			ctx.restore();
		};
		const renderFrame = (now) => {
			const t = now * .001;
			ctx.clearRect(0, 0, width, height);
			const bg = ctx.createRadialGradient(width * .5, height * .42, 10, width * .5, height * .45, Math.max(width, height) * .82);
			bg.addColorStop(0, "#1C0B3A");
			bg.addColorStop(.45, "#0D051F");
			bg.addColorStop(1, "#05020C");
			ctx.fillStyle = bg;
			ctx.fillRect(0, 0, width, height);
			drawRibbon(t, height * .34, 32, .0042, .75, height * .28, "rgba(121, 40, 202, 0.0)", "rgba(168, 85, 247, 0.16)", "rgba(236, 72, 153, 0.0)");
			drawRibbon(t + 2.4, height * .48, 38, .0036, -.62, height * .3, "rgba(236, 72, 153, 0.0)", "rgba(236, 72, 153, 0.13)", "rgba(251, 191, 36, 0.0)");
			drawRibbon(t + 4.8, height * .62, 28, .005, .52, height * .24, "rgba(56, 189, 248, 0.0)", "rgba(139, 92, 246, 0.11)", "rgba(236, 72, 153, 0.0)");
			for (let i = 0; i < particles.length; i += 1) {
				const p = particles[i];
				if (!prefersReduced) {
					p.y -= p.speedY;
					p.x += p.driftX + Math.sin(t * .9 + p.phase) * .2;
					if (p.y < -p.radius * 2) {
						p.y = height + p.radius * 2;
						p.x = Math.random() * width;
					}
					if (p.x < -p.radius * 2) p.x = width + p.radius;
					if (p.x > width + p.radius * 2) p.x = -p.radius;
				}
				const twinkle = .65 + .35 * Math.sin(t * 2.2 + p.phase);
				const alpha = p.alpha * twinkle;
				if (p.radius > 6) {
					const orbGrad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
					orbGrad.addColorStop(0, p.hue.replace(", 1)", `, ${alpha.toFixed(3)})`));
					orbGrad.addColorStop(1, p.hue.replace(", 1)", ", 0)"));
					ctx.fillStyle = orbGrad;
					ctx.beginPath();
					ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
					ctx.fill();
				} else {
					ctx.fillStyle = p.hue.replace(", 1)", `, ${alpha.toFixed(3)})`);
					ctx.beginPath();
					ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
					ctx.fill();
				}
			}
			if (!prefersReduced) rafId = window.requestAnimationFrame(renderFrame);
		};
		rafId = window.requestAnimationFrame(renderFrame);
		return () => {
			window.removeEventListener("resize", resize);
			if (rafId) window.cancelAnimationFrame(rafId);
		};
	}, []);
	const handleNextScreen = () => {
		if (!firebaseAuthLoading) navigateNext();
		else setTapPending(true);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		onClick: handleNextScreen,
		"data-keep-dark": "true",
		className: "relative flex h-full w-full cursor-pointer select-none flex-col items-center justify-center overflow-hidden bg-[#06030E] px-6 [-webkit-tap-highlight-color:transparent]",
		role: "button",
		"aria-label": "Continue to Alpha Mate",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
				ref: canvasRef,
				"aria-hidden": "true",
				className: "pointer-events-none absolute inset-0 h-full w-full"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "animate-splash-aurora-a pointer-events-none absolute left-1/2 top-[38%] h-[min(92vw,540px)] w-[min(92vw,540px)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[95px]",
				style: { background: "radial-gradient(circle, rgba(168,85,247,0.34) 0%, rgba(236,72,153,0.18) 46%, transparent 74%)" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "animate-splash-aurora-b pointer-events-none absolute left-1/2 top-[48%] h-[min(74vw,420px)] w-[min(74vw,420px)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[85px]",
				style: { background: "radial-gradient(circle, rgba(251,191,36,0.16) 0%, rgba(236,72,153,0.2) 48%, transparent 74%)" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 flex w-full max-w-sm -translate-y-4 flex-col items-center text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex items-center justify-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"aria-hidden": "true",
							className: "animate-splash-halo pointer-events-none absolute h-[clamp(170px,46vw,230px)] w-[clamp(170px,46vw,230px)] rounded-full border border-[#EC4899]/30",
							style: { boxShadow: "0 0 36px rgba(168, 85, 247, 0.28), inset 0 0 28px rgba(236, 72, 153, 0.16)" }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"aria-hidden": "true",
							className: "pointer-events-none absolute h-[clamp(150px,40vw,210px)] w-[clamp(150px,40vw,210px)] rounded-full blur-2xl",
							style: { background: "radial-gradient(circle, rgba(236,72,153,0.28) 0%, rgba(168,85,247,0.22) 52%, transparent 76%)" }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "animate-splash-logo-float relative z-10 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: logoSrc,
								alt: "Alpha Mate",
								referrerPolicy: "no-referrer",
								onError: () => setLogoFallbackIndex((i) => i + 1),
								className: "animate-splash-logo-flip h-auto w-[clamp(168px,48vw,232px)] max-h-[200px] object-contain select-none",
								style: { filter: "drop-shadow(0 10px 28px rgba(168, 85, 247, 0.42)) drop-shadow(0 0 14px rgba(236, 72, 153, 0.28))" }
							})
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "animate-splash-wordmark mt-6 flex flex-col items-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "text-center text-[clamp(32px,9vw,44px)] font-black leading-none tracking-[0.12em] text-white",
							style: {
								fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
								textShadow: "0 4px 26px rgba(168, 85, 247, 0.45)"
							},
							children: [
								"ALPHA",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "bg-gradient-to-r from-[#F3E8FF] via-[#EC4899] to-[#FBBF24] bg-clip-text text-transparent",
									children: "MATE"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2.5 flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] uppercase text-purple-200/80",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Live" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "text-pink-400/80",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Party" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "text-amber-300/80",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Social" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"aria-hidden": "true",
							className: "mt-8 h-[3px] w-40 overflow-hidden rounded-full bg-white/10",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "animate-splash-progress h-full w-full rounded-full bg-gradient-to-r from-[#A855F7] via-[#EC4899] to-[#FBBF24]" })
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute bottom-8 z-10 text-center text-[11px] font-medium tracking-[0.18em] uppercase text-purple-200/55",
				children: "Tap anywhere to enter"
			})
		]
	});
};
var AlphaMateLogo = ({ size = "md", showText = true, showTagline = false, layout = "horizontal", withGlow = false, className = "", variant, customLogoUrl = null }) => {
	const dimensions = {
		xs: {
			emblem: 26,
			text: "text-xs font-black tracking-wider",
			tagline: "text-[8px]",
			gap: "gap-1.5"
		},
		sm: {
			emblem: 34,
			text: "text-sm font-black tracking-widest",
			tagline: "text-[9px]",
			gap: "gap-2"
		},
		md: {
			emblem: 48,
			text: "text-lg font-black tracking-widest",
			tagline: "text-[10px]",
			gap: "gap-2.5"
		},
		lg: {
			emblem: 76,
			text: "text-2xl font-black tracking-widest",
			tagline: "text-xs",
			gap: "gap-3"
		},
		xl: {
			emblem: 120,
			text: "text-3xl font-black tracking-widest",
			tagline: "text-sm",
			gap: "gap-3.5"
		}
	}[size];
	const emblemSrc = customLogoUrl || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png";
	const isVertical = layout === "vertical" || variant === "full";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `inline-flex select-none [-webkit-tap-highlight-color:transparent] ${isVertical ? "flex-col items-center text-center" : "items-center"} ${dimensions.gap} ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative shrink-0 flex items-center justify-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: emblemSrc,
				alt: "ALPHA MATE",
				referrerPolicy: "no-referrer",
				draggable: false,
				style: {
					height: dimensions.emblem,
					width: "auto",
					maxWidth: Math.round(dimensions.emblem * 1.28),
					filter: withGlow ? "drop-shadow(0 3px 12px rgba(168, 85, 247, 0.34))" : "none"
				},
				className: "relative z-10 object-contain select-none transition-transform duration-200 hover:scale-105"
			})
		}), showText && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `flex flex-col ${isVertical ? "items-center mt-1" : "justify-center"} leading-none`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: `${dimensions.text} uppercase font-black text-[#140D26] dark:text-white whitespace-nowrap`,
				style: { fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" },
				children: [
					"ALPHA",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "bg-gradient-to-r from-[#7928CA] via-[#EC4899] to-[#F43F5E] dark:from-[#E9D5FF] dark:via-[#EC4899] dark:to-[#FBBF24] bg-clip-text text-transparent",
						children: "MATE"
					})
				]
			}), showTagline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `mt-1.5 font-bold tracking-[0.24em] text-[#7928CA] dark:text-[#C084FC] uppercase ${dimensions.tagline}`,
				children: "LIVE • PARTY • SOCIAL"
			})]
		})]
	});
};
// src/screens/WelcomeScreen.tsx
var WelcomeScreen = () => {
	const { setCurrentScreen, customLogoUrl, isAuthenticated, firebaseUser, firebaseAuthLoading, isEmailVerified, savedAccounts, maxSavedAccounts, isAddingAccount, switchAccount } = useApp();
	const [switchingUid, setSwitchingUid] = import_react.useState(null);
	import_react.useEffect(() => {
		if (!firebaseAuthLoading && isAuthenticated && firebaseUser && isEmailVerified && !isAddingAccount) setCurrentScreen("home");
	}, [
		firebaseAuthLoading,
		isAuthenticated,
		firebaseUser,
		isEmailVerified,
		isAddingAccount,
		setCurrentScreen
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative w-full h-full min-h-[660px] flex flex-col justify-between p-4 sm:p-5 overflow-y-auto scrollbar-none bg-[#09070F] select-none text-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-16 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-[#7928CA]/35 blur-[110px] pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1/3 -right-20 w-80 h-80 rounded-full bg-[#EC4899]/25 blur-[100px] pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-1/4 -left-20 w-80 h-80 rounded-full bg-[#9333EA]/20 blur-[100px] pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 opacity-15 pointer-events-none",
				style: {
					backgroundImage: "radial-gradient(circle at 50% 20%, rgba(168, 85, 247, 0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(121, 40, 202, 0.1) 0%, transparent 60%)",
					backgroundSize: "24px 24px, 100% 100%"
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 pt-1 flex flex-col items-center text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative group transition-transform duration-300 hover:scale-105 [-webkit-tap-highlight-color:transparent]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlphaMateLogo, {
						size: "lg",
						showText: false,
						withGlow: true,
						customLogoUrl
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex flex-col items-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-black tracking-[0.22em] uppercase text-purple-300 drop-shadow",
							children: "ALPHA MATE"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "text-xl sm:text-2xl font-black tracking-tight text-white mt-0.5",
							children: [
								"WELCOME TO",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "bg-gradient-to-r from-[#D8B4FE] via-[#EC4899] to-[#F43F5E] bg-clip-text text-transparent drop-shadow-[0_2px_14px_rgba(236,72,153,0.5)]",
									children: "ALPHA MATE"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-1.5 inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-[#1F143D]/90 border border-[#A855F7]/40 shadow-inner",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-[#EC4899] animate-ping" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[9px] sm:text-[10px] font-black tracking-[0.24em] text-[#E9D5FF] uppercase",
									children: "LIVE • PARTY • SOCIAL"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-[#7928CA]" })
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 my-3 w-full max-w-sm mx-auto flex flex-col items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative w-full flex items-center justify-center pt-5 pb-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gradient-to-r from-[#7928CA]/50 via-[#EC4899]/40 to-[#F59E0B]/30 rounded-full blur-2xl pointer-events-none" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-10 w-24 sm:w-26 h-36 rounded-2xl overflow-hidden border-2 border-[#7928CA]/60 bg-[#170E2F] shadow-lg shadow-[#7928CA]/30 transform -rotate-6 -mr-4 hover:rotate-0 hover:z-30 transition-all duration-300",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
									alt: "Party Host",
									className: "w-full h-full object-cover object-center"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-black/60 border border-purple-500/40 text-[8px] font-bold text-purple-200 flex items-center gap-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-2.5 h-2.5 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Party" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute bottom-1.5 left-1.5 right-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-bold text-white block truncate leading-tight",
										children: "Alex Rivers"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[8px] text-zinc-400",
										children: "DJ • 4.8K"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-20 w-32 sm:w-36 h-46 rounded-2xl overflow-hidden border-2 border-[#EC4899] bg-[#1C1236] shadow-2xl shadow-[#EC4899]/40 hover:scale-105 transition-all duration-300",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute -top-3.5 left-1/2 -translate-x-1/2 z-30 flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative flex items-center justify-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute w-6 h-6 bg-amber-400/60 rounded-full blur-md" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-7 h-7 rounded-full bg-gradient-to-b from-amber-300 via-amber-400 to-amber-600 border border-amber-200 flex items-center justify-center shadow-lg shadow-amber-500/50",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-4 h-4 text-amber-950 fill-amber-900 drop-shadow" })
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute top-2 right-2 z-20 px-2 py-0.5 rounded-full bg-red-600/90 border border-red-400 text-[8px] font-black uppercase text-white shadow-lg animate-pulse flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-white animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "LIVE" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
									alt: "Sophia Star",
									className: "w-full h-full object-cover object-top"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute inset-0 bg-gradient-to-t from-black/95 via-black/25 to-transparent flex flex-col justify-end p-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-black text-white truncate",
												children: "Sophia Star"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-3 h-3 text-amber-400 fill-amber-400 shrink-0" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-[9px] text-zinc-300 mt-0.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#C084FC] font-semibold",
												children: "Top Star #1"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-0.5 font-bold text-amber-300",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-2.5 h-2.5 text-red-400 animate-pulse" }), "18.4K"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-0.5 mt-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1 h-2 bg-purple-400 rounded-full animate-pulse" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1 h-3.5 bg-[#EC4899] rounded-full animate-pulse [animation-delay:0.15s]" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1 h-2.5 bg-pink-400 rounded-full animate-pulse [animation-delay:0.3s]" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1 h-4 bg-amber-400 rounded-full animate-pulse [animation-delay:0.2s]" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1 h-2 bg-purple-400 rounded-full animate-pulse [animation-delay:0.1s]" })
											]
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-10 w-24 sm:w-26 h-36 rounded-2xl overflow-hidden border-2 border-[#EC4899]/60 bg-[#170E2F] shadow-lg shadow-[#EC4899]/30 transform rotate-6 -ml-4 hover:rotate-0 hover:z-30 transition-all duration-300",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
									alt: "Elena Ray",
									className: "w-full h-full object-cover object-center"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-md bg-black/60 border border-pink-500/40 text-[8px] font-bold text-pink-200 flex items-center gap-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-2.5 h-2.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PK Battle" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute bottom-1.5 left-1.5 right-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-bold text-white block truncate leading-tight",
										children: "Elena Ray"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[8px] text-zinc-400",
										children: "Singer • 9.8K"
									})]
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative w-full h-6 -mt-3 flex items-center justify-center opacity-70 pointer-events-none",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-48 h-3 bg-gradient-to-r from-transparent via-[#A855F7]/30 to-transparent rounded-full blur-sm" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 my-2 w-full max-w-sm mx-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-4 gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-2 sm:p-2.5 rounded-2xl bg-[#140D27]/85 border border-[#A855F7]/35 backdrop-blur-md flex flex-col items-center text-center shadow-lg shadow-[#7928CA]/10 hover:border-[#EC4899] hover:scale-105 transition-all cursor-default",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-9 h-9 rounded-xl bg-gradient-to-br from-[#7928CA] to-[#A855F7] flex items-center justify-center text-white mb-1.5 shadow-md shadow-[#7928CA]/40",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-4 h-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-black text-white tracking-wider uppercase",
									children: "LIVE"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[8px] text-purple-300 font-medium mt-0.5",
									children: "Broadcast"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-2 sm:p-2.5 rounded-2xl bg-[#140D27]/85 border border-[#EC4899]/35 backdrop-blur-md flex flex-col items-center text-center shadow-lg shadow-[#EC4899]/10 hover:border-[#EC4899] hover:scale-105 transition-all cursor-default",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-9 h-9 rounded-xl bg-gradient-to-br from-[#EC4899] to-[#F43F5E] flex items-center justify-center text-white mb-1.5 shadow-md shadow-[#EC4899]/40",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-4 h-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-black text-white tracking-wider uppercase",
									children: "PARTY"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[8px] text-pink-300 font-medium mt-0.5",
									children: "8-Seats"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-2 sm:p-2.5 rounded-2xl bg-[#140D27]/85 border border-[#A855F7]/35 backdrop-blur-md flex flex-col items-center text-center shadow-lg shadow-[#7928CA]/10 hover:border-[#EC4899] hover:scale-105 transition-all cursor-default",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-9 h-9 rounded-xl bg-gradient-to-br from-[#9333EA] to-[#C026D3] flex items-center justify-center text-white mb-1.5 shadow-md shadow-[#9333EA]/40",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4 fill-white ml-0.5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-black text-white tracking-wider uppercase",
									children: "MOMENTS"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[8px] text-purple-300 font-medium mt-0.5",
									children: "Reels"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-2 sm:p-2.5 rounded-2xl bg-[#140D27]/85 border border-[#EC4899]/35 backdrop-blur-md flex flex-col items-center text-center shadow-lg shadow-[#EC4899]/10 hover:border-[#EC4899] hover:scale-105 transition-all cursor-default",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-9 h-9 rounded-xl bg-gradient-to-br from-[#C026D3] to-[#EC4899] flex items-center justify-center text-white mb-1.5 shadow-md shadow-[#C026D3]/40",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-4 h-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-black text-white tracking-wider uppercase",
									children: "CHAT"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[8px] text-pink-300 font-medium mt-0.5",
									children: "Direct"
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 my-2 w-full max-w-sm mx-auto flex flex-col items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-[#140D27]/90 border border-white/10 backdrop-blur-md shadow-md",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center -space-x-2",
						children: [[
							"https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80",
							"https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80",
							"https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&q=80",
							"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=120&q=80"
						].map((avatarUrl, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-7 h-7 rounded-full overflow-hidden border-2 border-[#120B22] shadow-sm shadow-[#A855F7]/30",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: avatarUrl,
								alt: "Community User",
								className: "w-full h-full object-cover"
							})
						}, i)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-7 h-7 rounded-full bg-gradient-to-tr from-[#7928CA] to-[#EC4899] border-2 border-[#120B22] flex items-center justify-center text-white shadow-sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3 h-3 stroke-[3]" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-emerald-400 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-black text-white tracking-wide",
							children: "1M+ Active Users"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 pt-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-white/20 transition-all" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-6 h-2 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] shadow-sm shadow-[#EC4899]/60 transition-all" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-white/20 transition-all" })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 pb-1 flex flex-col items-center gap-2 w-full max-w-sm mx-auto",
				children: [
					savedAccounts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full p-2.5 rounded-2xl bg-[#140D27]/95 border border-[#A855F7]/35 mb-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-1.5 px-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[10px] font-bold uppercase tracking-wider text-purple-300",
								children: [
									"Saved Accounts (",
									savedAccounts.length,
									"/",
									maxSavedAccounts,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-emerald-400 font-semibold",
								children: "Tap to Enter"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-2 overflow-x-auto pb-0.5",
							children: savedAccounts.map((acc) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: Boolean(switchingUid),
								onClick: async () => {
									setSwitchingUid(acc.uid);
									await switchAccount(acc.uid);
									setSwitchingUid(null);
								},
								className: "min-h-[44px] px-2.5 py-1 rounded-xl bg-[#1F143A] hover:bg-[#2A1B4E] border border-white/10 flex items-center gap-2 shrink-0 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: acc.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80",
									alt: acc.displayName,
									referrerPolicy: "no-referrer",
									className: "w-7 h-7 rounded-full object-cover"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-left",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-bold text-white block leading-tight max-w-[92px] truncate",
										children: acc.displayName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9px] text-zinc-400 block leading-tight",
										children: switchingUid === acc.uid ? "Entering..." : `@${acc.username}`
									})]
								})]
							}, acc.uid))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setCurrentScreen("register"),
						className: "group relative w-full h-13.5 sm:h-14 rounded-full bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] p-[1.5px] shadow-xl shadow-[#7928CA]/40 hover:shadow-[#A855F7]/70 active:scale-[0.98] transition-all cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-full h-full rounded-full bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] flex items-center justify-between px-6 text-white font-extrabold text-base tracking-wide",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tracking-wide",
								children: "Get Started"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1.5 transition-transform shadow-sm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4.5 h-4.5 text-white" })
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center justify-center w-full px-3 text-xs pt-0.5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setCurrentScreen("signin"),
							className: "text-zinc-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 py-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Already have an account?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[#C084FC] font-bold underline underline-offset-4",
								children: "Sign In"
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-center gap-3 text-[11px] text-zinc-400",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setCurrentScreen("terms_conditions"),
								className: "min-h-[44px] px-1.5 text-[#C084FC] hover:text-white underline underline-offset-4 cursor-pointer",
								children: "Terms & Conditions"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-zinc-600",
								children: "•"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setCurrentScreen("privacy_policy"),
								className: "min-h-[44px] px-1.5 text-[#C084FC] hover:text-white underline underline-offset-4 cursor-pointer",
								children: "Privacy Policy"
							})
						]
					})
				]
			})
		]
	});
};
// src/hooks/usePWAInstall.ts
var import_react_dom = require_react_dom();
var listeners = /* @__PURE__ */ new Set();
var globalListenersAttached = false;
function detectIsInstalled() {
	if (typeof window === "undefined") return false;
	if (Capacitor.isNativePlatform()) return true;
	if (window.__alphaMateAppInstalled) return true;
	const isStandaloneDisplay = window.matchMedia?.("(display-mode: standalone)").matches || window.matchMedia?.("(display-mode: fullscreen)").matches || window.matchMedia?.("(display-mode: minimal-ui)").matches;
	const isIOSStandalone = window.navigator.standalone === true;
	const isAndroidTWA = typeof document !== "undefined" && document.referrer.startsWith("android-app://");
	return Boolean(isStandaloneDisplay || isIOSStandalone || isAndroidTWA);
}
var store = {
	deferredPrompt: typeof window !== "undefined" ? window.__alphaMateDeferredInstallPrompt ?? null : null,
	isInstalled: detectIsInstalled()
};
function notifyAll() {
	listeners.forEach((listener) => listener());
}
function setStore(partial) {
	store = {
		...store,
		...partial
	};
	notifyAll();
}
function ensureGlobalListeners() {
	if (globalListenersAttached || typeof window === "undefined") return;
	globalListenersAttached = true;
	if (window.__alphaMateDeferredInstallPrompt && !store.deferredPrompt) store = {
		...store,
		deferredPrompt: window.__alphaMateDeferredInstallPrompt
	};
	if (detectIsInstalled() && !store.isInstalled) store = {
		...store,
		isInstalled: true,
		deferredPrompt: null
	};
	const syncFromWindowPrompt = () => {
		const evt = window.__alphaMateDeferredInstallPrompt ?? null;
		if (evt && evt !== store.deferredPrompt) setStore({ deferredPrompt: evt });
	};
	const handleBeforeInstallPrompt = (e) => {
		e.preventDefault();
		const promptEvent = e;
		window.__alphaMateDeferredInstallPrompt = promptEvent;
		setStore({ deferredPrompt: promptEvent });
	};
	const handleAppInstalled = () => {
		window.__alphaMateDeferredInstallPrompt = null;
		window.__alphaMateAppInstalled = true;
		setStore({
			isInstalled: true,
			deferredPrompt: null
		});
	};
	window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
	window.addEventListener("alphamate:pwa-prompt-ready", syncFromWindowPrompt);
	window.addEventListener("appinstalled", handleAppInstalled);
	window.addEventListener("alphamate:pwa-installed", handleAppInstalled);
	const standaloneMedia = window.matchMedia?.("(display-mode: standalone)");
	if (standaloneMedia) {
		const onDisplayModeChange = (event) => {
			if (event.matches) setStore({
				isInstalled: true,
				deferredPrompt: null
			});
		};
		if (typeof standaloneMedia.addEventListener === "function") standaloneMedia.addEventListener("change", onDisplayModeChange);
	}
}
ensureGlobalListeners();
function detectPlatformFlags() {
	if (typeof window === "undefined") return {
		isAndroid: false,
		isIOS: false,
		isInAppBrowser: false
	};
	const ua = window.navigator.userAgent || "";
	const uaLower = ua.toLowerCase();
	const isAndroid = /android/i.test(ua);
	const isIPadOS = window.navigator.platform === "MacIntel" && (window.navigator.maxTouchPoints || 0) > 1;
	return {
		isAndroid,
		isIOS: /iphone|ipad|ipod/i.test(ua) || isIPadOS,
		isInAppBrowser: /fban|fbav|instagram|whatsapp|tiktok|musical_ly|snapchat|line\/|micromessenger|telegram|twitter|linkedinapp/i.test(uaLower) || isAndroid && /\bwv\b/.test(uaLower)
	};
}
function usePWAInstall() {
	ensureGlobalListeners();
	const [snapshot, setSnapshot] = (0, import_react.useState)(() => ({
		deferredPrompt: store.deferredPrompt ?? (typeof window !== "undefined" ? window.__alphaMateDeferredInstallPrompt ?? null : null),
		isInstalled: store.isInstalled || detectIsInstalled()
	}));
	const [platform] = (0, import_react.useState)(detectPlatformFlags);
	(0, import_react.useEffect)(() => {
		const sync = () => {
			setSnapshot({
				deferredPrompt: store.deferredPrompt ?? window.__alphaMateDeferredInstallPrompt ?? null,
				isInstalled: store.isInstalled || detectIsInstalled()
			});
		};
		listeners.add(sync);
		sync();
		return () => {
			listeners.delete(sync);
		};
	}, []);
	const install = (0, import_react.useCallback)(async () => {
		const activePrompt = store.deferredPrompt ?? (typeof window !== "undefined" ? window.__alphaMateDeferredInstallPrompt ?? null : null);
		if (!activePrompt) return false;
		try {
			await activePrompt.prompt();
			const { outcome } = await activePrompt.userChoice;
			window.__alphaMateDeferredInstallPrompt = null;
			if (outcome === "accepted") {
				window.__alphaMateAppInstalled = true;
				setStore({
					isInstalled: true,
					deferredPrompt: null
				});
				return true;
			}
			setStore({ deferredPrompt: null });
			return false;
		} catch {
			window.__alphaMateDeferredInstallPrompt = null;
			setStore({ deferredPrompt: null });
			return false;
		}
	}, []);
	return {
		isInstallable: Boolean(snapshot.deferredPrompt),
		isInstalled: snapshot.isInstalled,
		isAndroid: platform.isAndroid,
		isIOS: platform.isIOS,
		isInAppBrowser: platform.isInAppBrowser,
		install
	};
}
// src/components/common/PWAInstallButton.tsx
var PWAInstallButton = ({ variant = "compact" }) => {
	const { isInstallable, isInstalled, isAndroid, isIOS, isInAppBrowser, install } = usePWAInstall();
	const [showGuideModal, setShowGuideModal] = (0, import_react.useState)(false);
	const [installing, setInstalling] = (0, import_react.useState)(false);
	const [copiedLink, setCopiedLink] = (0, import_react.useState)(false);
	if (isInstalled) {
		if (variant === "card") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 px-3 py-2 text-xs font-semibold text-emerald-300",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "App installed — Ready on your device" })]
		});
		return null;
	}
	const handleInstallClick = async () => {
		if (installing) return;
		if (isInstallable) {
			setInstalling(true);
			try {
				if (await install()) setShowGuideModal(false);
			} finally {
				setInstalling(false);
			}
			return;
		}
		setShowGuideModal(true);
	};
	const handleCopyAppLink = async () => {
		try {
			await navigator.clipboard.writeText(window.location.origin);
			setCopiedLink(true);
			setTimeout(() => setCopiedLink(false), 2200);
		} catch {
			const input = document.createElement("input");
			input.value = window.location.origin;
			document.body.appendChild(input);
			input.select();
			document.execCommand("copy");
			document.body.removeChild(input);
			setCopiedLink(true);
			setTimeout(() => setCopiedLink(false), 2200);
		}
	};
	const guideModal = showGuideModal && typeof document !== "undefined" ? (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[120] flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-4",
		onClick: () => setShowGuideModal(false),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-sm rounded-3xl bg-[#140D26] border border-[#A855F7]/35 p-5 shadow-2xl text-white space-y-4",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-9 h-9 rounded-2xl bg-gradient-to-br from-[#7928CA] to-[#EC4899] flex items-center justify-center shadow-lg shadow-[#7928CA]/30 shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "w-4.5 h-4.5 text-white" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-extrabold text-white leading-tight",
							children: "Install Alpha Mate"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-400",
							children: "Add to your phone's home screen"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setShowGuideModal(false),
						className: "w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-300 cursor-pointer shrink-0",
						"aria-label": "Close",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				isInstallable ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-300 leading-relaxed",
						children: "Tap the button below to install Alpha Mate directly on your mobile device."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleInstallClick,
						disabled: installing,
						className: "w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] py-2.5 text-xs font-bold text-white shadow-lg shadow-[#7928CA]/30 hover:brightness-110 active:scale-[0.98] transition cursor-pointer disabled:opacity-60",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownToLine, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: installing ? "Installing..." : "Install Alpha Mate Now" })]
					})]
				}) : isInAppBrowser ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 text-xs text-zinc-300 leading-relaxed",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2.5 rounded-2xl bg-white/[0.04] border border-white/10 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EllipsisVertical, { className: "w-4 h-4 text-[#C084FC] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"1. Tap the menu (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-white",
									children: "⋮"
								}),
								" or",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-white",
									children: "⋯"
								}),
								") and choose",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
									className: "text-white",
									children: ["Open in ", isIOS ? "Safari" : "Chrome"]
								}),
								"."
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2.5 rounded-2xl bg-white/[0.04] border border-white/10 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownToLine, { className: "w-4 h-4 text-[#EC4899] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"2. Then tap ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-white",
									children: "Install"
								}),
								" at the top of the Home page to add Alpha Mate to your phone."
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleCopyAppLink,
							className: "w-full flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 py-2.5 text-xs font-bold text-white transition cursor-pointer",
							children: copiedLink ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-emerald-300",
								children: "Link Copied! Open in Browser"
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy App Link" })] })
						})
					]
				}) : isIOS ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2.5 text-xs text-zinc-300 leading-relaxed",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-2.5 rounded-2xl bg-white/[0.04] border border-white/10 p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share, { className: "w-4 h-4 text-[#C084FC] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"1. Tap the ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-white",
								children: "Share"
							}),
							" icon in Safari's bottom bar."
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-2.5 rounded-2xl bg-white/[0.04] border border-white/10 p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquarePlus, { className: "w-4 h-4 text-[#EC4899] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"2. Tap ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-white",
								children: "Add to Home Screen"
							}),
							", then tap",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-white",
								children: "Add"
							}),
							"."
						] })]
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2.5 text-xs text-zinc-300 leading-relaxed",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-2.5 rounded-2xl bg-white/[0.04] border border-white/10 p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EllipsisVertical, { className: "w-4 h-4 text-[#C084FC] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"1. Tap the browser menu (",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-white",
								children: "⋮"
							}),
							") in the top-right corner",
							isAndroid ? " of Chrome" : "",
							"."
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-2.5 rounded-2xl bg-white/[0.04] border border-white/10 p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownToLine, { className: "w-4 h-4 text-[#EC4899] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"2. Tap ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-white",
								children: "Install app"
							}),
							" (or",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-white",
								children: "Add to Home screen"
							}),
							") to install Alpha Mate on your device."
						] })]
					})]
				}),
				!isInstallable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setShowGuideModal(false),
					className: "w-full rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] py-2.5 text-xs font-bold text-white cursor-pointer",
					children: "Got It"
				})
			]
		})
	}), document.body) : null;
	if (variant === "card") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: handleInstallClick,
		disabled: installing,
		className: "w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-[#7928CA]/25 hover:brightness-110 active:scale-[0.98] transition cursor-pointer disabled:opacity-60",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownToLine, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: installing ? "Opening Install..." : "Install Alpha Mate App" })]
	}), guideModal] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: handleInstallClick,
		disabled: installing,
		title: "Install Alpha Mate App",
		"aria-label": "Install Alpha Mate App",
		className: "h-7.5 sm:h-8 px-2.5 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] border border-white/20 flex items-center gap-1 text-[11px] font-bold tracking-tight text-white hover:brightness-110 active:scale-95 transition-all cursor-pointer shadow-sm shadow-[#7928CA]/35 shrink-0 whitespace-nowrap disabled:opacity-60",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownToLine, { className: "w-3.5 h-3.5 shrink-0 stroke-[2.4]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: installing ? "..." : "Install" })]
	}), guideModal] });
};
// src/components/navigation/TopBar.tsx
var TopBar = ({ onSearchClick, onNotificationsClick }) => {
	const { t } = useTranslation();
	const { setCurrentScreen, setActiveTab, unreadNotificationsCount, customLogoUrl } = useApp();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-30 w-full bg-gradient-to-b from-[#F5F3FA]/95 via-[#F5F3FA]/80 to-transparent dark:from-[#09070F]/95 dark:via-[#09070F]/60 dark:to-transparent px-3 sm:px-4 pt-2 pb-1.5 flex items-center justify-between gap-2 min-w-0 pointer-events-auto transition-colors",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => {
				setActiveTab("home");
				setCurrentScreen("home");
			},
			className: "cursor-pointer shrink-0 bg-transparent border-0 p-0 outline-none focus-visible:ring-2 focus-visible:ring-purple-400/60 rounded-lg transition-transform active:scale-95 select-none [-webkit-tap-highlight-color:transparent]",
			"aria-label": "Alpha Mate Home",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlphaMateLogo, {
				size: "sm",
				showText: true,
				withGlow: false,
				customLogoUrl
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-1.5 sm:gap-2 shrink-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PWAInstallButton, { variant: "compact" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, { variant: "icon" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onSearchClick || (() => setCurrentScreen("search")),
					className: "w-8.5 h-8.5 sm:w-9 sm:h-9 rounded-full bg-white/90 dark:bg-[#1A1133]/85 backdrop-blur-md border border-[#7928CA]/20 dark:border-white/10 flex items-center justify-center text-[#5E5278] dark:text-zinc-300 hover:text-[#140D26] dark:hover:text-white hover:border-[#A855F7]/50 active:scale-95 transition-all cursor-pointer shadow-md shadow-purple-900/10 dark:shadow-black/30",
					title: t("nav.search"),
					"aria-label": t("nav.search"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onNotificationsClick || (() => setCurrentScreen("notifications")),
					className: "relative w-8.5 h-8.5 sm:w-9 sm:h-9 rounded-full bg-white/90 dark:bg-[#1A1133]/85 backdrop-blur-md border border-[#7928CA]/20 dark:border-white/10 flex items-center justify-center text-[#5E5278] dark:text-zinc-300 hover:text-[#140D26] dark:hover:text-white hover:border-[#A855F7]/50 active:scale-95 transition-all cursor-pointer shadow-md shadow-purple-900/10 dark:shadow-black/30",
					title: t("nav.notifications"),
					"aria-label": t("nav.notifications"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "relative block h-4 w-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/80" })
					}), unreadNotificationsCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-[#EC4899] ring-2 ring-[#F5F3FA] dark:ring-[#09070F] animate-pulse" })]
				})
			]
		})]
	});
};
// src/components/modals/DailyCheckInModal.tsx
var DAILY_LADDER = [
	{
		day: 1,
		coins: 50,
		bonus: null
	},
	{
		day: 2,
		coins: 100,
		bonus: null
	},
	{
		day: 3,
		coins: 150,
		bonus: "Silver Badge"
	},
	{
		day: 4,
		coins: 250,
		bonus: "2x XP Booster"
	},
	{
		day: 5,
		coins: 400,
		bonus: null
	},
	{
		day: 6,
		coins: 600,
		bonus: "Exclusive Audio Wave"
	},
	{
		day: 7,
		coins: 1500,
		bonus: "👑 Royal VIP Box",
		isGrand: true
	}
];
var DailyCheckInModal = () => {
	const { showDailyCheckInModal, setShowDailyCheckInModal, dailyCheckInState, claimDailyReward, currentUser } = useApp();
	const [isClaiming, setIsClaiming] = (0, import_react.useState)(false);
	const [claimedRewardPopup, setClaimedRewardPopup] = (0, import_react.useState)(null);
	const [timeLeftToReset, setTimeLeftToReset] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const updateCountdown = () => {
			const now = /* @__PURE__ */ new Date();
			const midnight = /* @__PURE__ */ new Date();
			midnight.setHours(24, 0, 0, 0);
			const diffMs = midnight.getTime() - now.getTime();
			const hours = Math.floor(diffMs / 36e5);
			const minutes = Math.floor(diffMs % 36e5 / 6e4);
			const seconds = Math.floor(diffMs % 6e4 / 1e3);
			setTimeLeftToReset(`${String(hours).padStart(2, "0")}h ${String(minutes).padStart(2, "0")}m ${String(seconds).padStart(2, "0")}s`);
		};
		updateCountdown();
		const interval = setInterval(updateCountdown, 1e3);
		return () => clearInterval(interval);
	}, []);
	if (!showDailyCheckInModal) return null;
	const currentStreak = dailyCheckInState.streak;
	const isClaimedToday = dailyCheckInState.isClaimedToday;
	const activeClaimDay = isClaimedToday ? currentStreak === 0 ? 1 : currentStreak : currentStreak === 7 ? 1 : currentStreak + 1;
	const handleClaim = () => {
		if (isClaimedToday || isClaiming) return;
		setIsClaiming(true);
		setTimeout(() => {
			const result = claimDailyReward();
			setIsClaiming(false);
			if (result.success) setClaimedRewardPopup({
				coins: result.coinsAwarded,
				day: result.day
			});
		}, 450);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in select-none",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-gradient-to-tr from-[#7928CA]/50 via-[#EC4899]/30 to-[#F59E0B]/20 blur-3xl pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-sm max-h-[92vh] overflow-y-auto rounded-3xl bg-[#140D27]/95 border-2 border-[#A855F7]/40 p-4 sm:p-5 shadow-2xl shadow-purple-900/60 text-white animate-scale-up",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => {
						setShowDailyCheckInModal(false);
						setClaimedRewardPopup(null);
					},
					className: "absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-300 hover:text-white transition cursor-pointer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center pt-1 pb-3 relative z-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-400 via-amber-500 to-yellow-300 shadow-xl shadow-amber-500/40 p-0.5 mb-2.5 transform -rotate-3 hover:rotate-0 transition-transform",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-full h-full rounded-[14px] bg-[#1A1033]/30 backdrop-blur-sm flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-7 h-7 text-amber-200 fill-amber-300 drop-shadow" })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-xl font-black tracking-tight text-white flex items-center justify-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Daily Check-In Rewards" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-400" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-400 mt-1 max-w-[260px] mx-auto leading-relaxed",
							children: "Log in each consecutive day to claim free Alpha Coins & unlock exclusive VIP bonuses!"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2.5 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#20153D] border border-amber-500/40 shadow-inner",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-4 h-4 text-amber-400 fill-amber-400 animate-pulse" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-black text-amber-300 tracking-wide",
									children: [
										currentStreak,
										" Day",
										currentStreak === 1 ? "" : "s",
										" Streak"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] text-zinc-400",
									children: [
										"(",
										currentStreak,
										"/7 Days)"
									]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-4 gap-2 my-2 relative z-10",
					children: DAILY_LADDER.map((item) => {
						const isCompleted = isClaimedToday ? item.day <= currentStreak : item.day < activeClaimDay;
						const isTodayReady = !isClaimedToday && item.day === activeClaimDay;
						if (item.isGrand) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `col-span-2 relative p-2.5 rounded-2xl border flex items-center justify-between transition-all ${isCompleted ? "bg-[#181131]/60 border-emerald-500/40 opacity-80" : isTodayReady ? "bg-gradient-to-r from-[#2A1654] via-[#451B78] to-[#2B1050] border-amber-400 shadow-xl shadow-amber-500/25 scale-[1.02]" : "bg-[#120B24]/70 border-purple-500/20 opacity-70"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-400 to-yellow-600 flex items-center justify-center text-white shadow-md",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-5 h-5 text-amber-950 fill-amber-300" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-left",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-bold text-amber-300 uppercase tracking-wider block",
											children: "Day 7 • Grand Prize"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-black text-white",
											children: [
												"+",
												item.coins.toLocaleString(),
												" Coins"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[9px] text-pink-300 block font-semibold truncate max-w-[100px]",
											children: item.bonus
										})
									]
								})]
							}), isCompleted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-400",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 stroke-[3]" })
							}) : isTodayReady ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-2 py-0.5 rounded-full bg-amber-400 text-amber-950 text-[9px] font-black animate-pulse",
								children: "READY"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4 text-zinc-500 mr-1" })]
						}, item.day);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `relative p-2 rounded-2xl border flex flex-col items-center text-center transition-all ${isCompleted ? "bg-[#160E2C]/60 border-emerald-500/40" : isTodayReady ? "bg-gradient-to-b from-[#2B1758] to-[#1E0F3D] border-amber-400 shadow-lg shadow-amber-500/20 scale-[1.03]" : "bg-[#110A22]/70 border-white/10 opacity-75"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[9px] font-bold text-zinc-400 uppercase tracking-wider",
									children: ["Day ", item.day]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "my-1.5 relative flex items-center justify-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: `w-6 h-6 ${isCompleted ? "text-emerald-400 fill-emerald-500/30" : isTodayReady ? "text-amber-400 fill-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.8)] animate-bounce" : "text-zinc-500"}` }), isCompleted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute inset-0 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center text-white",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-2.5 h-2.5 stroke-[3]" })
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] font-black text-white",
									children: ["+", item.coins]
								}),
								item.bonus ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[8px] text-[#EC4899] font-bold truncate max-w-[55px] mt-0.5",
									children: item.bonus
								}) : isCompleted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[8px] text-emerald-400 font-bold mt-0.5",
									children: "Claimed"
								}) : isTodayReady ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[8px] text-amber-300 font-extrabold mt-0.5 animate-pulse",
									children: "Today"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[8px] text-zinc-500 mt-0.5",
									children: "Locked"
								})
							]
						}, item.day);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pt-3 relative z-10 flex flex-col gap-2",
					children: [!isClaimedToday ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: handleClaim,
						disabled: isClaiming,
						className: "group relative w-full h-12 rounded-2xl bg-gradient-to-r from-amber-500 via-[#EC4899] to-[#7928CA] p-[1.5px] shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 active:scale-[0.98] transition-all cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-full h-full rounded-[14px] bg-gradient-to-r from-amber-500 via-[#EC4899] to-[#7928CA] flex items-center justify-center gap-2 text-white font-black text-sm tracking-wide",
							children: isClaiming ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Claiming Coins..." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-4 h-4 text-yellow-200" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Claim Day ",
									activeClaimDay,
									" Reward (+",
									DAILY_LADDER.find((r) => r.day === activeClaimDay)?.coins,
									" Coins)"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform" })
							] })
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-full py-2.5 px-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-between text-emerald-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 stroke-[3]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold",
									children: "Claimed Today!"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-mono font-bold text-emerald-200",
								children: [
									"+",
									DAILY_LADDER.find((r) => r.day === currentStreak)?.coins,
									" Coins"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-center gap-1.5 text-[11px] text-zinc-400",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-purple-400" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Next reward resets in:" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono font-bold text-amber-300",
									children: timeLeftToReset
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between px-2 pt-1 text-[11px] text-zinc-400",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Your Wallet Balance:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 text-amber-300 font-bold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-3.5 h-3.5 fill-amber-400 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [currentUser.coins.toLocaleString(), " Coins"] })]
						})]
					})]
				}),
				claimedRewardPopup && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-0 z-30 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center animate-scale-up",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative mb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-20 h-20 rounded-full bg-gradient-to-tr from-amber-400 via-amber-500 to-yellow-300 flex items-center justify-center shadow-2xl shadow-amber-400/60 animate-bounce",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-10 h-10 text-amber-950 fill-amber-200" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "absolute -top-2 -right-2 w-7 h-7 text-yellow-300 animate-spin" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "px-3 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/40 text-[10px] font-black text-amber-300 uppercase tracking-widest mb-1.5",
							children: "CHECK-IN SUCCESS!"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-2xl font-black text-white",
							children: [
								"+",
								claimedRewardPopup.coins.toLocaleString(),
								" Coins!"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-zinc-300 mt-1 max-w-[240px]",
							children: [
								"Day ",
								claimedRewardPopup.day,
								" reward credited to your wallet balance. Come back tomorrow for more!"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => {
								setClaimedRewardPopup(null);
								setShowDailyCheckInModal(false);
							},
							className: "mt-5 w-full h-11 rounded-2xl bg-gradient-to-r from-amber-500 via-[#EC4899] to-[#7928CA] text-white font-extrabold text-xs tracking-wider uppercase shadow-lg shadow-amber-500/30 cursor-pointer",
							children: "Awesome, Let's Go!"
						})
					]
				})
			]
		})]
	});
};
// src/components/brand/LevelBadgeIcon.tsx
var TIER_THEMES = {
	Normal: {
		primary: "#94A3B8",
		secondary: "#64748B",
		accent: "#CBD5E1",
		shieldGradTop: "#475569",
		shieldGradBottom: "#1E293B",
		wingsGradTop: "#94A3B8",
		wingsGradBottom: "#475569",
		bevelLight: "#E2E8F0",
		bevelDark: "#334155",
		centerBg: "#F8FAFC",
		centerText: "#1E293B",
		ringBorder: "#94A3B8",
		glowColor: "rgba(148, 163, 184, 0.4)",
		starColor: "#CBD5E1"
	},
	Bronze: {
		primary: "#CD7F32",
		secondary: "#8C5523",
		accent: "#FBBF24",
		shieldGradTop: "#B45309",
		shieldGradBottom: "#451A03",
		wingsGradTop: "#D97706",
		wingsGradBottom: "#78350F",
		bevelLight: "#FDE68A",
		bevelDark: "#78350F",
		centerBg: "#FFFBEB",
		centerText: "#78350F",
		ringBorder: "#F59E0B",
		glowColor: "rgba(217, 119, 6, 0.45)",
		starColor: "#FDE047"
	},
	Silver: {
		primary: "#E2E8F0",
		secondary: "#94A3B8",
		accent: "#FFFFFF",
		shieldGradTop: "#94A3B8",
		shieldGradBottom: "#334155",
		wingsGradTop: "#E2E8F0",
		wingsGradBottom: "#64748B",
		bevelLight: "#FFFFFF",
		bevelDark: "#475569",
		centerBg: "#FFFFFF",
		centerText: "#0F172A",
		ringBorder: "#CBD5E1",
		glowColor: "rgba(226, 232, 240, 0.5)",
		starColor: "#FFFFFF"
	},
	Gold: {
		primary: "#F59E0B",
		secondary: "#B45309",
		accent: "#FEF08A",
		shieldGradTop: "#F59E0B",
		shieldGradBottom: "#78350F",
		wingsGradTop: "#FBBF24",
		wingsGradBottom: "#92400E",
		bevelLight: "#FEF9C3",
		bevelDark: "#78350F",
		centerBg: "#FFFDF0",
		centerText: "#78350F",
		ringBorder: "#FDE047",
		glowColor: "rgba(245, 158, 11, 0.6)",
		starColor: "#FEF08A"
	},
	Platinum: {
		primary: "#38BDF8",
		secondary: "#0284C7",
		accent: "#E0F2FE",
		shieldGradTop: "#0284C7",
		shieldGradBottom: "#0C4A6E",
		wingsGradTop: "#7DD3FC",
		wingsGradBottom: "#0369A1",
		bevelLight: "#E0F2FE",
		bevelDark: "#075985",
		centerBg: "#F0F9FF",
		centerText: "#0C4A6E",
		ringBorder: "#38BDF8",
		glowColor: "rgba(56, 189, 248, 0.6)",
		starColor: "#BAE6FD"
	},
	Sapphire: {
		primary: "#2563EB",
		secondary: "#1D4ED8",
		accent: "#93C5FD",
		shieldGradTop: "#2563EB",
		shieldGradBottom: "#0F172A",
		wingsGradTop: "#60A5FA",
		wingsGradBottom: "#1E40AF",
		bevelLight: "#BFDBFE",
		bevelDark: "#1E3A8A",
		centerBg: "#EFF6FF",
		centerText: "#1E3A8A",
		ringBorder: "#3B82F6",
		glowColor: "rgba(37, 99, 235, 0.65)",
		starColor: "#93C5FD"
	},
	Emerald: {
		primary: "#10B981",
		secondary: "#059669",
		accent: "#A7F3D0",
		shieldGradTop: "#10B981",
		shieldGradBottom: "#064E3B",
		wingsGradTop: "#34D399",
		wingsGradBottom: "#047857",
		bevelLight: "#D1FAE5",
		bevelDark: "#065F46",
		centerBg: "#ECFDF5",
		centerText: "#064E3B",
		ringBorder: "#10B981",
		glowColor: "rgba(16, 185, 129, 0.65)",
		starColor: "#A7F3D0"
	},
	Ruby: {
		primary: "#EF4444",
		secondary: "#DC2626",
		accent: "#FECACA",
		shieldGradTop: "#EF4444",
		shieldGradBottom: "#450A0A",
		wingsGradTop: "#F87171",
		wingsGradBottom: "#991B1B",
		bevelLight: "#FEE2E2",
		bevelDark: "#7F1D1D",
		centerBg: "#FEF2F2",
		centerText: "#7F1D1D",
		ringBorder: "#EF4444",
		glowColor: "rgba(239, 68, 68, 0.7)",
		starColor: "#FECACA"
	},
	Amethyst: {
		primary: "#9333EA",
		secondary: "#7E22CE",
		accent: "#E9D5FF",
		shieldGradTop: "#9333EA",
		shieldGradBottom: "#3B0764",
		wingsGradTop: "#C084FC",
		wingsGradBottom: "#581C87",
		bevelLight: "#F3E8FF",
		bevelDark: "#4C1D95",
		centerBg: "#FAF5FF",
		centerText: "#3B0764",
		ringBorder: "#A855F7",
		glowColor: "rgba(147, 51, 234, 0.7)",
		starColor: "#E9D5FF"
	},
	Diamond: {
		primary: "#38BDF8",
		secondary: "#0EA5E9",
		accent: "#FFFFFF",
		shieldGradTop: "#38BDF8",
		shieldGradBottom: "#082F49",
		wingsGradTop: "#BAE6FD",
		wingsGradBottom: "#0284C7",
		bevelLight: "#FFFFFF",
		bevelDark: "#0369A1",
		centerBg: "#F0F9FF",
		centerText: "#082F49",
		ringBorder: "#7DD3FC",
		glowColor: "rgba(56, 189, 248, 0.75)",
		starColor: "#FFFFFF"
	},
	Master: {
		primary: "#F59E0B",
		secondary: "#7C3AED",
		accent: "#FEF08A",
		shieldGradTop: "#7C3AED",
		shieldGradBottom: "#2E1065",
		wingsGradTop: "#FBBF24",
		wingsGradBottom: "#B45309",
		bevelLight: "#FEF08A",
		bevelDark: "#4C1D95",
		centerBg: "#FFFDF0",
		centerText: "#3B0764",
		ringBorder: "#F59E0B",
		glowColor: "rgba(245, 158, 11, 0.85)",
		starColor: "#FDE047"
	},
	Legend: {
		primary: "#FBBF24",
		secondary: "#9333EA",
		accent: "#FFFFFF",
		shieldGradTop: "#9333EA",
		shieldGradBottom: "#2E1065",
		wingsGradTop: "#FDE047",
		wingsGradBottom: "#B45309",
		bevelLight: "#FEF08A",
		bevelDark: "#78350F",
		centerBg: "#FFFDF0",
		centerText: "#4C1D95",
		ringBorder: "#FBBF24",
		glowColor: "rgba(251, 191, 36, 0.95)",
		starColor: "#FEF08A"
	}
};
var LevelBadgeIcon = ({ level, size = "md", className = "", showShadow = true }) => {
	const safeLvl = Math.max(0, Math.min(100, Math.floor(level || 0)));
	const theme = TIER_THEMES[getTierGroupForLevel(safeLvl).name] || TIER_THEMES.Normal;
	const dimensions = {
		xs: {
			w: 22,
			h: 18,
			fontSize: 8.5,
			radius: 6
		},
		sm: {
			w: 30,
			h: 24,
			fontSize: 10,
			radius: 7.5
		},
		md: {
			w: 42,
			h: 34,
			fontSize: 13,
			radius: 9.5
		},
		lg: {
			w: 60,
			h: 48,
			fontSize: 17,
			radius: 13
		},
		hero: {
			w: 78,
			h: 62,
			fontSize: 21,
			radius: 16
		}
	}[size];
	const idPrefix = `lvl-${safeLvl}-${size}`;
	const isMaster = safeLvl >= 90 && safeLvl <= 99;
	const isLegend = safeLvl === 100;
	const viewBox = isLegend ? "0 0 130 84" : isMaster ? "0 0 100 86" : "0 0 100 80";
	const centerX = isLegend ? 65 : 50;
	const centerY = isLegend ? 46 : isMaster ? 49 : 42;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		width: isLegend ? Math.round(dimensions.w * 1.3) : dimensions.w,
		height: dimensions.h,
		viewBox,
		fill: "none",
		xmlns: "http://www.w3.org/2000/svg",
		className: `inline-block select-none overflow-visible ${showShadow ? "drop-shadow-sm" : ""} ${className}`,
		style: { filter: showShadow ? `drop-shadow(0 2px 4px ${theme.glowColor})` : void 0 },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: `${idPrefix}-shield`,
					x1: "0",
					y1: "0",
					x2: "0",
					y2: "1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: theme.shieldGradTop
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: theme.shieldGradBottom
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: `${idPrefix}-wings`,
					x1: "0",
					y1: "0",
					x2: "0",
					y2: "1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: theme.wingsGradTop
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: theme.wingsGradBottom
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: `${idPrefix}-bevel`,
					x1: "0",
					y1: "0",
					x2: "1",
					y2: "1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0%",
							stopColor: theme.bevelLight
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "50%",
							stopColor: theme.primary
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: theme.bevelDark
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: `${idPrefix}-crown`,
					x1: "0",
					y1: "0",
					x2: "0",
					y2: "1",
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
							offset: "100%",
							stopColor: "#78350F"
						})
					]
				})
			] }),
			isLegend ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				id: "legend-wings",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M 65,50 C 45,50 30,42 16,30 C 10,24 4,14 2,6 C 10,12 20,20 34,24 C 20,16 12,8 9,2 C 18,8 28,16 42,20 C 30,12 24,6 20,0 C 32,5 45,14 55,24 Z",
						fill: `url(#${idPrefix}-wings)`,
						stroke: theme.bevelLight,
						strokeWidth: "0.8"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M 65,50 C 85,50 100,42 114,30 C 120,24 126,14 128,6 C 120,12 110,20 96,24 C 110,16 118,8 121,2 C 112,8 102,16 88,20 C 100,12 106,6 110,0 C 98,5 85,14 75,24 Z",
						fill: `url(#${idPrefix}-wings)`,
						stroke: theme.bevelLight,
						strokeWidth: "0.8"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M 38,62 C 48,72 82,72 92,62",
						stroke: `url(#${idPrefix}-bevel)`,
						strokeWidth: "2.5",
						strokeLinecap: "round"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				id: "standard-wings",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M 45,45 C 32,45 22,38 12,28 C 7,23 3,15 1,8 C 7,13 15,20 26,24 C 16,17 10,10 7,5 C 14,10 23,17 34,21 C 28,15 22,9 18,3 C 27,8 36,15 44,23 Z",
					fill: `url(#${idPrefix}-wings)`,
					stroke: theme.bevelLight,
					strokeWidth: "0.6"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M 55,45 C 68,45 78,38 88,28 C 93,23 97,15 99,8 C 93,13 85,20 74,24 C 84,17 90,10 93,5 C 86,10 77,17 66,21 C 72,15 78,9 82,3 C 73,8 64,15 56,23 Z",
					fill: `url(#${idPrefix}-wings)`,
					stroke: theme.bevelLight,
					strokeWidth: "0.6"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
				points: isLegend ? "42,16 88,16 97,26 97,55 65,80 33,55 33,26" : isMaster ? "28,21 72,21 80,30 80,59 50,82 20,59 20,30" : "28,15 72,15 80,25 80,54 50,77 20,54 20,25",
				fill: `url(#${idPrefix}-bevel)`,
				stroke: theme.bevelLight,
				strokeWidth: "1.2",
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
				points: isLegend ? "45,19 85,19 93,28 93,53 65,76 37,53 37,28" : isMaster ? "31,24 69,24 76,32 76,56 50,78 24,56 24,32" : "31,18 69,18 76,27 76,51 50,73 24,51 24,27",
				fill: `url(#${idPrefix}-shield)`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
				points: isLegend ? "45,19 85,19 91,26 65,40 39,26" : isMaster ? "31,24 69,24 74,30 50,44 26,30" : "31,18 69,18 74,25 50,39 26,25",
				fill: "white",
				opacity: "0.22"
			}),
			isMaster && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				id: "master-crown",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M 36,22 L 40,11 L 46,16 L 50,7 L 54,16 L 60,11 L 64,22 Z",
						fill: `url(#${idPrefix}-crown)`,
						stroke: "#FEF08A",
						strokeWidth: "0.8",
						strokeLinejoin: "round"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "50",
						cy: "9",
						r: "1.5",
						fill: "#EF4444"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "40",
						cy: "13",
						r: "1.2",
						fill: "#38BDF8"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "60",
						cy: "13",
						r: "1.2",
						fill: "#38BDF8"
					})
				]
			}),
			isLegend && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				id: "legend-crown",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M 48,16 L 53,4 L 60,10 L 65,0 L 70,10 L 77,4 L 82,16 Z",
						fill: `url(#${idPrefix}-crown)`,
						stroke: "#FFFFFF",
						strokeWidth: "1",
						strokeLinejoin: "round"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "65",
						cy: "4",
						r: "2",
						fill: "#EF4444",
						stroke: "#FFF",
						strokeWidth: "0.5"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "54",
						cy: "7",
						r: "1.5",
						fill: "#38BDF8"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "76",
						cy: "7",
						r: "1.5",
						fill: "#38BDF8"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: centerX,
				cy: centerY,
				r: isLegend ? 18 : 16,
				fill: `url(#${idPrefix}-bevel)`,
				stroke: theme.bevelLight,
				strokeWidth: "1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: centerX,
				cy: centerY,
				r: isLegend ? 15 : 13.5,
				fill: theme.centerBg,
				stroke: theme.ringBorder,
				strokeWidth: "0.6"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: centerX,
				y: centerY + (safeLvl === 100 ? .5 : .8),
				textAnchor: "middle",
				dominantBaseline: "central",
				fill: theme.centerText,
				fontSize: safeLvl === 100 ? 12 : safeLvl >= 10 ? 15.5 : 17,
				fontWeight: "900",
				fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
				letterSpacing: safeLvl === 100 ? "-0.8px" : safeLvl >= 10 ? "-0.4px" : "0px",
				style: { fontVariantNumeric: "tabular-nums" },
				children: safeLvl
			}),
			isLegend ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
				points: "65,77 71,83 65,88 59,83",
				fill: "#FEF08A",
				stroke: "#78350F",
				strokeWidth: "0.8"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
				transform: `translate(${centerX - 4}, ${centerY + 29}) scale(0.8)`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
					points: "5,0 6.5,3.2 10,3.6 7.5,6.1 8.2,9.6 5,7.9 1.8,9.6 2.5,6.1 0,3.6 3.5,3.2",
					fill: theme.starColor,
					stroke: theme.bevelDark,
					strokeWidth: "0.6"
				})
			})
		]
	});
};
// src/components/brand/VipFrameSvg.tsx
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
		requiredLevel: 8,
		requiredCoins: 38e4,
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
		requiredLevel: 16,
		requiredCoins: 14e5,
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
		requiredLevel: 24,
		requiredCoins: 6e6,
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
		requiredLevel: 32,
		requiredCoins: 247e5,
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
		requiredLevel: 40,
		requiredCoins: 1019e5,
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
		requiredLevel: 48,
		requiredCoins: 4209e5,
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
		requiredLevel: 56,
		requiredCoins: 693e6,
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
		requiredLevel: 64,
		requiredCoins: 841e6,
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
		requiredLevel: 72,
		requiredCoins: 1019e6,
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
		requiredLevel: 80,
		requiredCoins: 1236e6,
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
		requiredLevel: 88,
		requiredCoins: 1498e6,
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
		requiredLevel: 96,
		requiredCoins: 1816e6,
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
// src/components/story/StoryViewerModal.tsx
function isVideoStory(story) {
	if (!story) return false;
	if (story.mediaType === "video") return true;
	const url = String(story.mediaUrl || "").trim();
	return /^data:video\//i.test(url) || /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(url);
}
var StoryViewerModal = ({ friend, isMyStory = false, currentUser, myStories, allFriends, onClose, onOpenLiveStream, onToggleLike, onReact, onOpenCreateStory }) => {
	const [currentFriendIndex, setCurrentFriendIndex] = (0, import_react.useState)(() => {
		if (isMyStory || !friend) return -1;
		const idx = allFriends.findIndex((f) => f.id === friend.id);
		return idx >= 0 ? idx : 0;
	});
	const activeFriend = currentFriendIndex === -1 ? null : allFriends[currentFriendIndex];
	const activeUser = activeFriend ? activeFriend.user : currentUser;
	const isViewingSelf = currentFriendIndex === -1;
	const currentStoriesList = isViewingSelf ? myStories : activeFriend?.stories || [];
	const [currentStoryIndex, setCurrentStoryIndex] = (0, import_react.useState)(0);
	const [progress, setProgress] = (0, import_react.useState)(0);
	const [isPaused, setIsPaused] = (0, import_react.useState)(false);
	const [isMuted, setIsMuted] = (0, import_react.useState)(false);
	const [autoplayMutedNotice, setAutoplayMutedNotice] = (0, import_react.useState)(false);
	const [isVideoBuffering, setIsVideoBuffering] = (0, import_react.useState)(false);
	const [videoError, setVideoError] = (0, import_react.useState)(false);
	const [videoRetryNonce, setVideoRetryNonce] = (0, import_react.useState)(0);
	const [replyText, setReplyText] = (0, import_react.useState)("");
	const [floatingReactions, setFloatingReactions] = (0, import_react.useState)([]);
	const [sentFeedback, setSentFeedback] = (0, import_react.useState)(null);
	const timerRef = (0, import_react.useRef)(null);
	const stallTimerRef = (0, import_react.useRef)(null);
	const storyVideoRef = (0, import_react.useRef)(null);
	const storyAudioRef = (0, import_react.useRef)(null);
	const STORY_DURATION = 6e3;
	const PROGRESS_INTERVAL = 50;
	const currentStory = currentStoriesList[currentStoryIndex] || currentStoriesList[0];
	const currentIsVideo = isVideoStory(currentStory);
	const hasMusicAudio = Boolean(currentStory?.musicUrl);
	const handleNextStory = (0, import_react.useCallback)(() => {
		if (currentStoryIndex < currentStoriesList.length - 1) setCurrentStoryIndex((prev) => prev + 1);
		else if (currentFriendIndex === -1) {
			const nextFriendIdx = allFriends.findIndex((f) => f.hasStory && f.stories.length > 0);
			if (nextFriendIdx !== -1) {
				setCurrentFriendIndex(nextFriendIdx);
				setCurrentStoryIndex(0);
			} else onClose();
		} else {
			const nextFriendIdx = allFriends.findIndex((f, idx) => idx > currentFriendIndex && f.hasStory && f.stories.length > 0);
			if (nextFriendIdx !== -1) {
				setCurrentFriendIndex(nextFriendIdx);
				setCurrentStoryIndex(0);
			} else onClose();
		}
	}, [
		allFriends,
		currentFriendIndex,
		currentStoriesList.length,
		currentStoryIndex,
		onClose
	]);
	const handlePrevStory = (0, import_react.useCallback)(() => {
		if (currentStoryIndex > 0) setCurrentStoryIndex((prev) => prev - 1);
		else if (currentFriendIndex > 0) {
			setCurrentFriendIndex((prev) => prev - 1);
			setCurrentStoryIndex(0);
		} else if (currentFriendIndex === 0 && myStories.length > 0) {
			setCurrentFriendIndex(-1);
			setCurrentStoryIndex(0);
		}
	}, [
		currentFriendIndex,
		currentStoryIndex,
		myStories.length
	]);
	(0, import_react.useEffect)(() => {
		setProgress(0);
		setIsVideoBuffering(false);
		setVideoError(false);
		setAutoplayMutedNotice(false);
		if (stallTimerRef.current) {
			clearTimeout(stallTimerRef.current);
			stallTimerRef.current = null;
		}
	}, [
		currentStoryIndex,
		currentFriendIndex,
		currentStory?.id
	]);
	(0, import_react.useEffect)(() => {
		if (isPaused || !currentStory || currentIsVideo) return;
		timerRef.current = setInterval(() => {
			setProgress((prev) => {
				const next = prev + PROGRESS_INTERVAL / STORY_DURATION * 100;
				if (next >= 100) {
					handleNextStory();
					return 0;
				}
				return next;
			});
		}, PROGRESS_INTERVAL);
		return () => {
			if (timerRef.current) clearInterval(timerRef.current);
		};
	}, [
		isPaused,
		currentStory,
		currentIsVideo,
		handleNextStory
	]);
	(0, import_react.useEffect)(() => {
		const vEl = storyVideoRef.current;
		if (!currentIsVideo || !vEl) return;
		vEl.muted = isMuted || hasMusicAudio;
		vEl.volume = 1;
		if (isPaused) {
			if (!vEl.paused) vEl.pause();
			return;
		}
		const playPromise = vEl.play();
		if (playPromise && typeof playPromise.catch === "function") playPromise.catch(() => {
			vEl.muted = true;
			if (!isMuted && !hasMusicAudio) setAutoplayMutedNotice(true);
			vEl.play().catch(() => {});
		});
	}, [
		currentIsVideo,
		currentStory?.id,
		isPaused,
		isMuted,
		hasMusicAudio,
		videoRetryNonce
	]);
	(0, import_react.useEffect)(() => {
		const audio = storyAudioRef.current;
		if (!audio) return;
		if (!currentStory?.musicUrl) {
			audio.pause();
			audio.removeAttribute("src");
			audio.load();
			return;
		}
		if (audio.src !== currentStory.musicUrl) {
			audio.src = currentStory.musicUrl;
			audio.currentTime = 0;
		}
		audio.muted = isMuted;
		audio.volume = .9;
		audio.loop = true;
		if (isPaused) {
			audio.pause();
			return;
		}
		const p = audio.play();
		if (p && typeof p.catch === "function") p.catch(() => {
			if (!isMuted) setAutoplayMutedNotice(true);
		});
	}, [
		currentStory?.id,
		currentStory?.musicUrl,
		isPaused,
		isMuted
	]);
	(0, import_react.useEffect)(() => {
		return () => {
			if (timerRef.current) clearInterval(timerRef.current);
			if (stallTimerRef.current) clearTimeout(stallTimerRef.current);
			if (storyAudioRef.current) {
				storyAudioRef.current.pause();
				storyAudioRef.current.removeAttribute("src");
			}
			if (storyVideoRef.current) storyVideoRef.current.pause();
		};
	}, []);
	const unlockSoundNow = () => {
		setIsMuted(false);
		setAutoplayMutedNotice(false);
		const vEl = storyVideoRef.current;
		if (vEl && currentIsVideo) {
			vEl.muted = hasMusicAudio;
			vEl.volume = 1;
			if (vEl.paused && !isPaused) vEl.play().catch(() => {});
		}
		const audio = storyAudioRef.current;
		if (audio && currentStory?.musicUrl) {
			audio.muted = false;
			audio.volume = .9;
			if (audio.paused && !isPaused) audio.play().catch(() => {});
		}
	};
	const handleToggleMute = (e) => {
		e.stopPropagation();
		if (autoplayMutedNotice) {
			unlockSoundNow();
			return;
		}
		const nextMuted = !isMuted;
		setIsMuted(nextMuted);
		setAutoplayMutedNotice(false);
		if (storyVideoRef.current) storyVideoRef.current.muted = nextMuted || hasMusicAudio;
		if (storyAudioRef.current) {
			storyAudioRef.current.muted = nextMuted;
			if (!nextMuted && currentStory?.musicUrl && storyAudioRef.current.paused && !isPaused) storyAudioRef.current.play().catch(() => {});
		}
	};
	const triggerReaction = (emoji) => {
		if (!currentStory) return;
		onReact(isViewingSelf ? "me" : activeFriend?.id || "", currentStory.id, emoji);
		const newId = Date.now() + Math.random();
		setFloatingReactions((prev) => [...prev, {
			id: newId,
			emoji,
			x: 60 + Math.random() * 25,
			y: 80
		}]);
		setTimeout(() => {
			setFloatingReactions((prev) => prev.filter((r) => r.id !== newId));
		}, 1500);
	};
	const handleSendReply = (e) => {
		e.preventDefault();
		if (!replyText.trim()) return;
		setSentFeedback("Reply sent to chat! 💌");
		setReplyText("");
		setTimeout(() => setSentFeedback(null), 2500);
	};
	if (!currentStory) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center select-none overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
			ref: storyAudioRef,
			playsInline: true,
			preload: "auto",
			className: "hidden"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-md h-full max-h-[100dvh] bg-[#0A0714] flex flex-col justify-between overflow-hidden sm:rounded-3xl sm:border sm:border-[#A855F7]/30 shadow-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-0 z-0 bg-black flex items-center justify-center",
					children: [currentIsVideo && currentStory.mediaUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							ref: storyVideoRef,
							src: currentStory.mediaUrl,
							playsInline: true,
							autoPlay: true,
							preload: "auto",
							muted: isMuted || hasMusicAudio,
							className: "w-full h-full object-cover",
							onCanPlay: (e) => {
								setIsVideoBuffering(false);
								setVideoError(false);
								if (stallTimerRef.current) {
									clearTimeout(stallTimerRef.current);
									stallTimerRef.current = null;
								}
								if (!isPaused && e.currentTarget.paused) e.currentTarget.play().catch(() => {});
							},
							onPlaying: () => {
								setIsVideoBuffering(false);
								setVideoError(false);
								if (stallTimerRef.current) {
									clearTimeout(stallTimerRef.current);
									stallTimerRef.current = null;
								}
							},
							onWaiting: () => {
								setIsVideoBuffering(true);
								if (stallTimerRef.current) clearTimeout(stallTimerRef.current);
								stallTimerRef.current = setTimeout(() => {
									const vEl = storyVideoRef.current;
									if (vEl && !isPaused) {
										try {
											vEl.currentTime = Math.max(0, vEl.currentTime + .05);
										} catch {}
										vEl.play().catch(() => {});
									}
								}, 3500);
							},
							onStalled: () => {
								setIsVideoBuffering(true);
								if (stallTimerRef.current) clearTimeout(stallTimerRef.current);
								stallTimerRef.current = setTimeout(() => {
									const vEl = storyVideoRef.current;
									if (vEl && !isPaused) {
										vEl.load();
										vEl.play().catch(() => {});
									}
								}, 4e3);
							},
							onTimeUpdate: (e) => {
								const vEl = e.currentTarget;
								if (Number.isFinite(vEl.duration) && vEl.duration > 0) setProgress(Math.min(100, vEl.currentTime / vEl.duration * 100));
							},
							onEnded: () => {
								handleNextStory();
							},
							onError: () => {
								setIsVideoBuffering(false);
								setVideoError(true);
							}
						}, `${currentStory.id}_${videoRetryNonce}`),
						isVideoBuffering && !videoError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute z-20 pointer-events-none flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-12 h-12 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-6 h-6 text-[#EC4899] animate-spin" })
							})
						}),
						videoError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: (e) => {
								e.stopPropagation();
								setVideoError(false);
								setVideoRetryNonce((n) => n + 1);
							},
							className: "absolute z-30 flex flex-col items-center gap-2 px-5 py-3 rounded-2xl bg-black/75 backdrop-blur-md border border-white/20 text-white shadow-xl cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-5 h-5 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold",
								children: "Tap to Retry Video"
							})]
						})
					] }) : safeImageSrc(currentStory.mediaUrl) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: safeImageSrc(currentStory.mediaUrl),
						alt: "Story",
						className: "w-full h-full object-cover"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-full h-full bg-gradient-to-br ${currentStory.backgroundColor || "from-[#7928CA] via-[#1A0B2E] to-[#EC4899]"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-black/85 pointer-events-none" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 pointer-events-none z-30 overflow-hidden",
					children: floatingReactions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute text-4xl animate-float-fade",
						style: {
							left: `${item.x}%`,
							bottom: "12%"
						},
						children: item.emoji
					}, item.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-20 pt-3 px-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1.5 w-full",
							children: currentStoriesList.map((story, idx) => {
								let fillPercent = 0;
								if (idx < currentStoryIndex) fillPercent = 100;
								else if (idx === currentStoryIndex) fillPercent = progress;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-1 flex-1 bg-white/25 rounded-full overflow-hidden backdrop-blur-sm",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full bg-white rounded-full transition-all duration-75",
										style: { width: `${fillPercent}%` }
									})
								}, story.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mt-3 px-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "relative w-10 h-10 shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
										vipTier: activeUser.vipTier || 0,
										size: "sm",
										avatarUrl: activeUser.avatar
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-white font-bold text-xs tracking-tight drop-shadow-md",
											children: isViewingSelf ? "Your Story" : activeUser.displayName
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
											level: activeUser.level || 1,
											size: "xs"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-zinc-300 font-medium drop-shadow-sm",
										children: currentStory.createdAt
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [
									(currentIsVideo || hasMusicAudio) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handleToggleMute,
										className: `h-8 px-2.5 rounded-full backdrop-blur-md text-white flex items-center gap-1 transition-all cursor-pointer ${autoplayMutedNotice ? "bg-[#EC4899]/90 animate-pulse" : "bg-black/45 hover:bg-black/65"}`,
										title: isMuted || autoplayMutedNotice ? "Unmute Sound" : "Mute Sound",
										children: [isMuted || autoplayMutedNotice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4 text-emerald-300" }), autoplayMutedNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-bold",
											children: "Tap Sound"
										})]
									}),
									isViewingSelf && onOpenCreateStory && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: (e) => {
											e.stopPropagation();
											onOpenCreateStory();
										},
										className: "px-2.5 py-1 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: (e) => {
											e.stopPropagation();
											onClose();
										},
										className: "w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md text-white flex items-center justify-center transition-all cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
									})
								]
							})]
						}),
						activeFriend?.isLive && activeFriend.liveStreamId && onOpenLiveStream && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2.5 flex justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: (e) => {
									e.stopPropagation();
									onOpenLiveStream(activeFriend.liveStreamId);
									onClose();
								},
								className: "px-3 py-1 rounded-full bg-gradient-to-r from-red-600 via-[#EC4899] to-[#7928CA] text-white text-[11px] font-extrabold flex items-center gap-1.5 shadow-lg shadow-red-500/30 animate-pulse hover:scale-105 transition-transform cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-3.5 h-3.5 text-white" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Broadcasting LIVE Now • Watch Stream" })]
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 flex-1 flex",
					onPointerDown: () => setIsPaused(true),
					onPointerUp: () => setIsPaused(false),
					onPointerCancel: () => setIsPaused(false),
					onPointerLeave: () => setIsPaused(false),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-1/3 h-full cursor-pointer",
						onClick: (e) => {
							e.stopPropagation();
							if (autoplayMutedNotice) {
								unlockSoundNow();
								return;
							}
							handlePrevStory();
						}
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-2/3 h-full cursor-pointer",
						onClick: (e) => {
							e.stopPropagation();
							if (autoplayMutedNotice) {
								unlockSoundNow();
								return;
							}
							handleNextStory();
						}
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-20 px-4 pb-3 space-y-3",
					children: [
						currentStory.musicTitle && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleToggleMute,
							className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white text-[11px] font-medium shadow-md cursor-pointer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-3.5 h-3.5 text-[#C084FC]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate max-w-[220px]",
									children: currentStory.musicTitle
								}),
								hasMusicAudio && (isMuted || autoplayMutedNotice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-3 h-3 text-rose-300 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3 h-3 text-emerald-300 shrink-0" }))
							]
						}),
						currentStory.caption && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "bg-black/40 backdrop-blur-md p-3 rounded-2xl border border-white/10",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-white text-sm font-medium leading-relaxed drop-shadow-sm",
								children: currentStory.caption
							})
						}),
						sentFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "py-1 px-3 rounded-xl bg-emerald-500/90 text-white text-xs font-bold text-center shadow-lg animate-fade-in",
							children: sentFeedback
						}),
						isViewingSelf ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between p-2.5 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4 text-xs font-semibold text-zinc-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1 text-white",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4 text-[#A855F7]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [currentStory.viewsCount || 128, " Views"] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1 text-white",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-4 h-4 text-pink-500 fill-pink-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [currentStory.likes || 0, " Likes"] })]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-[#C084FC] font-bold",
								children: "24h Alpha Story"
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center justify-between px-1",
								children: [
									"❤️",
									"🔥",
									"👏",
									"😂",
									"😮",
									"💜"
								].map((emoji) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: (e) => {
										e.stopPropagation();
										triggerReaction(emoji);
									},
									className: "w-10 h-10 rounded-full bg-black/40 hover:bg-white/20 backdrop-blur-md flex items-center justify-center text-xl transition-transform active:scale-125 cursor-pointer",
									children: emoji
								}, emoji))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSendReply,
								className: "flex items-center gap-2 pt-1",
								onClick: (e) => e.stopPropagation(),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1 relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: replyText,
										onChange: (e) => setReplyText(e.target.value),
										onFocus: () => setIsPaused(true),
										onBlur: () => setIsPaused(false),
										placeholder: `Reply to ${activeUser.displayName}...`,
										className: "w-full py-2.5 px-4 pr-10 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white text-xs placeholder:text-zinc-400 focus:outline-none focus:border-[#A855F7]"
									}), replyText.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										className: "absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3.5 h-3.5" })
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										onToggleLike(activeFriend?.id || "", currentStory.id);
										triggerReaction("❤️");
									},
									className: `w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md border transition-all cursor-pointer ${currentStory.isLiked ? "bg-pink-600/30 border-pink-500 text-pink-500" : "bg-black/50 border-white/20 text-white hover:text-pink-400"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `w-5 h-5 ${currentStory.isLiked ? "fill-pink-500" : ""}` })
								})]
							})]
						})
					]
				})
			]
		})]
	});
};
// src/services/httpClient.ts
var MAX_MEMORY_ENTRIES = 200;
var memoryCache = /* @__PURE__ */ new Map();
var inflightGetRequests = /* @__PURE__ */ new Map();
var metrics = {
	totalCalls: 0,
	networkRequests: 0,
	cacheHits: 0,
	dedupedHits: 0,
	offlineFallbacks: 0,
	retries: 0,
	failures: 0
};
function readPersistedCache(storageKey) {
	if (typeof localStorage === "undefined") return null;
	try {
		const raw = localStorage.getItem(`am_http_${storageKey}`);
		if (!raw) return null;
		return JSON.parse(raw)?.data ?? null;
	} catch {
		return null;
	}
}
function writePersistedCache(storageKey, data) {
	if (typeof localStorage === "undefined") return;
	try {
		localStorage.setItem(`am_http_${storageKey}`, JSON.stringify({
			storedAt: Date.now(),
			data
		}));
	} catch {}
}
function setMemoryCache(key, data, ttlMs) {
	if (ttlMs <= 0) return;
	if (memoryCache.size >= MAX_MEMORY_ENTRIES && !memoryCache.has(key)) {
		const oldest = memoryCache.keys().next().value;
		if (oldest !== void 0) memoryCache.delete(oldest);
	}
	const now = Date.now();
	memoryCache.set(key, {
		data,
		expiresAt: now + ttlMs,
		storedAt: now
	});
}
function isRetryableStatus(status) {
	return status === 408 || status === 429 || status === 502 || status === 503 || status === 504 || status >= 520 && status <= 526;
}
async function smartFetchJson(url, options = {}) {
	const method = String(options.method || "GET").toUpperCase();
	const isGet = method === "GET";
	const cacheTtlMs = isGet ? Math.max(0, Number(options.cacheTtlMs ?? 0)) : 0;
	const timeoutMs = Math.max(1500, Number(options.timeoutMs ?? 8e3));
	const maxRetries = Math.max(0, Number(options.retries ?? (isGet ? 1 : 0)));
	const cacheKey = `${method}:${url}`;
	metrics.totalCalls += 1;
	if (isGet && cacheTtlMs > 0) {
		const cached = memoryCache.get(cacheKey);
		if (cached && Date.now() < cached.expiresAt) {
			metrics.cacheHits += 1;
			return cached.data;
		}
	}
	if (isGet && smartNetworkService.getTier() === "offline") {
		const staleMem = memoryCache.get(cacheKey)?.data;
		if (staleMem !== void 0) {
			metrics.offlineFallbacks += 1;
			metrics.cacheHits += 1;
			return staleMem;
		}
		if (options.persistOfflineKey) {
			const persisted = readPersistedCache(options.persistOfflineKey);
			if (persisted !== null) {
				metrics.offlineFallbacks += 1;
				metrics.cacheHits += 1;
				return persisted;
			}
		}
	}
	if (isGet && !options.skipDedupe) {
		const inflight = inflightGetRequests.get(cacheKey);
		if (inflight) {
			metrics.dedupedHits += 1;
			return inflight;
		}
	}
	const execute = async () => {
		let lastError = null;
		for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
			if (attempt > 0) {
				metrics.retries += 1;
				const backoffMs = Math.min(2400, 350 * Math.pow(2, attempt - 1) + Math.floor(Math.random() * 150));
				await new Promise((r) => setTimeout(r, backoffMs));
			}
			const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
			const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
			const startedAt = typeof performance !== "undefined" ? performance.now() : Date.now();
			try {
				metrics.networkRequests += 1;
				const { cacheTtlMs: _ttl, persistOfflineKey: _pk, timeoutMs: _to, retries: _rt, skipDedupe: _sd, ...fetchInit } = options;
				const response = await fetch(url, {
					...fetchInit,
					method,
					headers: {
						Accept: "application/json",
						...fetchInit.headers || {}
					},
					signal: controller?.signal ?? fetchInit.signal
				});
				const rawText = await response.text();
				const elapsedMs = (typeof performance !== "undefined" ? performance.now() : Date.now()) - startedAt;
				if (!response.ok) {
					if (isRetryableStatus(response.status) && attempt < maxRetries) {
						lastError = /* @__PURE__ */ new Error(`HTTP ${response.status}`);
						continue;
					}
					smartNetworkService.reportMeasuredTransfer({
						durationMs: elapsedMs,
						failed: response.status >= 500
					});
					const err = /* @__PURE__ */ new Error(`HTTP ${response.status}`);
					err.status = response.status;
					err.body = rawText;
					throw err;
				}
				smartNetworkService.reportMeasuredTransfer({
					durationMs: elapsedMs,
					bytes: rawText.length,
					failed: false
				});
				const parsed = rawText ? JSON.parse(rawText) : {};
				if (isGet && cacheTtlMs > 0) setMemoryCache(cacheKey, parsed, cacheTtlMs);
				if (isGet && options.persistOfflineKey) writePersistedCache(options.persistOfflineKey, parsed);
				return parsed;
			} catch (err) {
				lastError = err;
				const elapsedMs = (typeof performance !== "undefined" ? performance.now() : Date.now()) - startedAt;
				smartNetworkService.reportMeasuredTransfer({
					durationMs: elapsedMs,
					failed: true
				});
				if (!(err?.name === "AbortError" || err instanceof TypeError || isRetryableStatus(Number(err?.status))) || attempt >= maxRetries) break;
			} finally {
				if (timer) clearTimeout(timer);
			}
		}
		if (isGet) {
			const stale = memoryCache.get(cacheKey)?.data;
			if (stale !== void 0) {
				metrics.offlineFallbacks += 1;
				return stale;
			}
			if (options.persistOfflineKey) {
				const persisted = readPersistedCache(options.persistOfflineKey);
				if (persisted !== null) {
					metrics.offlineFallbacks += 1;
					return persisted;
				}
			}
		}
		metrics.failures += 1;
		throw lastError || /* @__PURE__ */ new Error("Network request failed.");
	};
	const promise = execute();
	if (isGet && !options.skipDedupe) {
		inflightGetRequests.set(cacheKey, promise);
		promise.finally(() => {
			inflightGetRequests.delete(cacheKey);
		});
	}
	return promise;
}
// src/services/localMusicStore.ts
var DB_NAME = "alphamate_gallery_music_v1";
var STORE_NAME = "tracks";
var DB_VERSION = 1;
var activeBlobUrls = /* @__PURE__ */ new Map();
function openMusicDb() {
	return new Promise((resolve, reject) => {
		if (typeof indexedDB === "undefined") {
			reject(/* @__PURE__ */ new Error("IndexedDB unavailable"));
			return;
		}
		const req = indexedDB.open(DB_NAME, DB_VERSION);
		req.onupgradeneeded = () => {
			const db = req.result;
			if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME, { keyPath: "id" });
		};
		req.onsuccess = () => resolve(req.result);
		req.onerror = () => reject(req.error || /* @__PURE__ */ new Error("Could not open local music DB"));
	});
}
function getBlobUrlForRecord(rec) {
	const existing = activeBlobUrls.get(rec.id);
	if (existing) return existing;
	const url = URL.createObjectURL(rec.blob);
	activeBlobUrls.set(rec.id, url);
	return url;
}
var MAX_LOCAL_AUDIO_BYTES = 83886080;
var AUDIO_EXT_REGEX = /\.(mp3|m4a|wav|ogg|oga|aac|flac|opus|webm|amr|3gp|mp4|m4r|wma)$/i;
function guessAudioMimeType(file) {
	if (file.type && (file.type.startsWith("audio/") || file.type === "video/mp4" || file.type === "video/webm")) return file.type;
	const lower = (file.name || "").toLowerCase();
	if (lower.endsWith(".m4a") || lower.endsWith(".mp4") || lower.endsWith(".m4r")) return "audio/mp4";
	if (lower.endsWith(".wav")) return "audio/wav";
	if (lower.endsWith(".ogg") || lower.endsWith(".oga")) return "audio/ogg";
	if (lower.endsWith(".aac")) return "audio/aac";
	if (lower.endsWith(".flac")) return "audio/flac";
	if (lower.endsWith(".opus") || lower.endsWith(".webm")) return "audio/webm";
	return "audio/mpeg";
}
function probeAudioDuration(blob) {
	return new Promise((resolve) => {
		try {
			const url = URL.createObjectURL(blob);
			const audio = new Audio();
			let settled = false;
			const finish = (durationSec) => {
				if (settled) return;
				settled = true;
				clearTimeout(timer);
				try {
					audio.removeAttribute("src");
					URL.revokeObjectURL(url);
				} catch {}
				resolve(durationSec);
			};
			const timer = setTimeout(() => finish(0), 2200);
			audio.preload = "metadata";
			audio.onloadedmetadata = () => {
				const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? Math.round(audio.duration) : 0;
				finish(dur);
			};
			audio.onerror = () => finish(0);
			audio.src = url;
		} catch {
			resolve(0);
		}
	});
}
function cleanFileTitle(filename) {
	return filename.replace(/\.[^/.]+$/, "").replace(/[_-]+/g, " ").trim() || "My Audio Track";
}
function formatLocalMusicDuration(sec) {
	const safe = Math.max(0, Math.round(Number(sec) || 0));
	if (safe === 0) return "Audio";
	const m = Math.floor(safe / 60);
	const s = safe % 60;
	return `${m}:${String(s).padStart(2, "0")}`;
}
async function addGalleryAudioFilesDetailed(files) {
	const inputFiles = Array.from(files || []);
	const skippedNames = [];
	const validCandidates = inputFiles.filter((f) => {
		if (!f || f.size <= 0 || f.size > MAX_LOCAL_AUDIO_BYTES) {
			if (f?.name) skippedNames.push(f.name);
			return false;
		}
		const mime = (f.type || "").toLowerCase();
		const isLikelyAudio = !(mime.startsWith("image/") || mime.startsWith("text/") || mime === "application/pdf" || mime === "application/zip") && (mime.startsWith("audio/") || mime === "video/mp4" || mime === "video/webm" || mime === "" || mime === "application/octet-stream" || AUDIO_EXT_REGEX.test(f.name || ""));
		if (!isLikelyAudio && f.name) skippedNames.push(f.name);
		return isLikelyAudio;
	});
	if (validCandidates.length === 0) return {
		added: [],
		skippedNames
	};
	const createdTracks = [];
	let db = null;
	try {
		db = await openMusicDb();
	} catch {
		db = null;
	}
	for (const file of validCandidates) {
		const resolvedMime = guessAudioMimeType(file);
		let persistentBlob = file;
		try {
			const buffer = await file.arrayBuffer();
			if (buffer.byteLength > 0) persistentBlob = new Blob([buffer], { type: resolvedMime });
		} catch {
			persistentBlob = file;
		}
		const durationSec = await probeAudioDuration(persistentBlob);
		const rec = {
			id: `local_audio_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
			title: cleanFileTitle(file.name || "Device Song"),
			artist: "My Device Gallery",
			durationSec,
			mimeType: resolvedMime,
			sizeBytes: persistentBlob.size || file.size,
			addedAtMs: Date.now(),
			blob: persistentBlob
		};
		if (db) await new Promise((resolve) => {
			try {
				const tx = db.transaction(STORE_NAME, "readwrite");
				tx.objectStore(STORE_NAME).put(rec);
				tx.oncomplete = () => resolve();
				tx.onerror = () => resolve();
			} catch {
				resolve();
			}
		});
		const blobUrl = getBlobUrlForRecord(rec);
		createdTracks.push({
			id: rec.id,
			title: rec.title,
			artist: rec.artist,
			artworkUrl: "",
			streamUrl: blobUrl,
			durationSec: rec.durationSec || 0,
			source: "local",
			isFullTrack: true
		});
	}
	return {
		added: createdTracks,
		skippedNames
	};
}
async function getLocalMusicBlob(trackId) {
	if (!trackId) return null;
	try {
		const db = await openMusicDb();
		const rec = await new Promise((resolve) => {
			const req = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get(trackId);
			req.onsuccess = () => resolve(req.result || null);
			req.onerror = () => resolve(null);
		});
		if (!rec || !rec.blob) return null;
		return {
			blob: rec.blob,
			mimeType: rec.mimeType || rec.blob.type || "audio/mpeg"
		};
	} catch {
		return null;
	}
}
async function getLocalMusicBlobUrl(trackId) {
	if (!trackId) return null;
	const cached = activeBlobUrls.get(trackId);
	if (cached) return cached;
	try {
		const db = await openMusicDb();
		const rec = await new Promise((resolve) => {
			const req = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get(trackId);
			req.onsuccess = () => resolve(req.result || null);
			req.onerror = () => resolve(null);
		});
		if (!rec || !rec.blob) return null;
		return getBlobUrlForRecord(rec);
	} catch {
		return null;
	}
}
async function loadSavedGalleryAudioTracks() {
	try {
		const db = await openMusicDb();
		const records = await new Promise((resolve) => {
			const req = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).getAll();
			req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
			req.onerror = () => resolve([]);
		});
		records.sort((a, b) => (b.addedAtMs || 0) - (a.addedAtMs || 0));
		return records.map((rec) => ({
			id: rec.id,
			title: rec.title,
			artist: rec.artist || "My Device Gallery",
			artworkUrl: "",
			streamUrl: getBlobUrlForRecord(rec),
			durationSec: rec.durationSec || 0,
			source: "local",
			isFullTrack: true
		}));
	} catch {
		return [];
	}
}
async function removeSavedGalleryAudioTrack(trackId) {
	const existingUrl = activeBlobUrls.get(trackId);
	if (existingUrl) {
		try {
			URL.revokeObjectURL(existingUrl);
		} catch {}
		activeBlobUrls.delete(trackId);
	}
	try {
		const db = await openMusicDb();
		await new Promise((resolve) => {
			const tx = db.transaction(STORE_NAME, "readwrite");
			tx.objectStore(STORE_NAME).delete(trackId);
			tx.oncomplete = () => resolve();
			tx.onerror = () => resolve();
		});
	} catch {}
}
// src/services/partyMusicService.ts
var PRODUCTION_API_URL = "https://api.alphamate.app";
var AUDIUS_PUBLIC_API = "https://api.audius.co/v1";
var AUDIUS_APP_NAME = "AlphaMateLive";
var ITUNES_PUBLIC_API = "https://itunes.apple.com";
var clientSearchCache = /* @__PURE__ */ new Map();
var uploadedLocalStreamCache = /* @__PURE__ */ new Map();
var CLIENT_CACHE_TTL_MS = 18e4;
var MAX_ROOM_UPLOAD_BYTES = 15728640;
function getMusicApiBase() {
	const envUrl = "".trim().replace(/\/$/, "");
	if (typeof window !== "undefined") {
		if (Capacitor.isNativePlatform()) return envUrl || PRODUCTION_API_URL;
		const host = window.location.hostname.toLowerCase();
		if (host === "localhost" || host === "127.0.0.1" || host.endsWith(".run.app") || host.endsWith("alphamate.app")) return "";
	}
	return envUrl || "";
}
function resolvePlayableStreamUrls(track) {
	const apiBase = getMusicApiBase();
	const rawStream = String(track.streamUrl || "").trim();
	const rawDirect = String(track.directStreamUrl || "").trim();
	let primaryUrl = rawStream;
	if (primaryUrl.startsWith("/api/")) primaryUrl = `${apiBase}${primaryUrl}`;
	else if (!primaryUrl && rawDirect) primaryUrl = rawDirect;
	let fallbackUrl = rawDirect || null;
	if (!fallbackUrl && track.source === "audius" && track.sourceTrackId) fallbackUrl = `${AUDIUS_PUBLIC_API}/tracks/${encodeURIComponent(track.sourceTrackId)}/stream?app_name=${AUDIUS_APP_NAME}`;
	if (fallbackUrl === primaryUrl) fallbackUrl = null;
	return {
		primaryUrl,
		fallbackUrl
	};
}
function formatMusicDuration(seconds) {
	const safe = Math.max(0, Math.floor(Number(seconds) || 0));
	const mins = Math.floor(safe / 60);
	const secs = safe % 60;
	return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}
function sanitizePartyMusicTrackForFirestore(track, requestedBy) {
	if (!track || !track.id || !track.title) return null;
	const isLocal = track.source === "local";
	const rawStream = String(track.streamUrl || "").trim();
	const isPlayableSharedStream = rawStream.startsWith("/api/music/") || rawStream.startsWith("https://");
	const cleanStreamUrl = rawStream.startsWith("blob:") ? "" : isPlayableSharedStream ? rawStream.slice(0, 1400) : isLocal ? "" : rawStream.slice(0, 1400);
	return {
		id: String(track.id).slice(0, 96),
		sourceTrackId: track.sourceTrackId ? String(track.sourceTrackId).slice(0, 64) : void 0,
		title: String(track.title).slice(0, 110),
		artist: String(track.artist || (isLocal ? "My Device Gallery" : "Unknown Artist")).slice(0, 80),
		album: track.album ? String(track.album).slice(0, 80) : void 0,
		artworkUrl: typeof track.artworkUrl === "string" && track.artworkUrl.startsWith("https://") ? track.artworkUrl.slice(0, 1024) : void 0,
		durationSec: Math.max(1, Math.min(7200, Math.round(Number(track.durationSec) || 30))),
		fullDurationSec: track.fullDurationSec ? Math.max(1, Math.min(7200, Math.round(Number(track.fullDurationSec)))) : void 0,
		streamUrl: cleanStreamUrl,
		directStreamUrl: typeof track.directStreamUrl === "string" && track.directStreamUrl.startsWith("https://") ? track.directStreamUrl.slice(0, 1400) : void 0,
		source: track.source === "local" || track.source === "audius" || track.source === "deezer" || track.source === "itunes" || track.source === "jamendo" ? track.source : "audius",
		isFullTrack: isLocal ? true : Boolean(track.isFullTrack),
		requestedBy: (requestedBy || track.requestedBy || "").slice(0, 64) || void 0
	};
}
/**
* Uploads a local/gallery DJ audio track to the backend room-stream endpoint so ALL viewers
* inside the Party Room receive a streamable URL and hear the track in sync.
*/
async function uploadLocalPartyMusicTrack(track) {
	if (!track || track.source !== "local") return track;
	const existingStream = String(track.streamUrl || "").trim();
	if (existingStream.startsWith("/api/music/room-stream/") || existingStream.startsWith("https://")) return track;
	const cachedUrl = uploadedLocalStreamCache.get(track.id);
	if (cachedUrl) return {
		...track,
		streamUrl: cachedUrl
	};
	try {
		const idToken = await auth.currentUser?.getIdToken().catch(() => null);
		if (!idToken) return track;
		let audioBlob = null;
		let mimeType = "audio/mpeg";
		const stored = await getLocalMusicBlob(track.id);
		if (stored?.blob) {
			audioBlob = stored.blob;
			mimeType = stored.mimeType || stored.blob.type || "audio/mpeg";
		} else if (existingStream.startsWith("blob:")) {
			const resp = await fetch(existingStream);
			if (resp.ok) {
				audioBlob = await resp.blob();
				mimeType = audioBlob.type || "audio/mpeg";
			}
		}
		if (!audioBlob || audioBlob.size <= 0 || audioBlob.size > MAX_ROOM_UPLOAD_BYTES) return track;
		const apiBase = getMusicApiBase();
		const res = await fetch(`${apiBase}/api/music/room-upload`, {
			method: "POST",
			headers: {
				Authorization: `Bearer ${idToken}`,
				"Content-Type": mimeType
			},
			body: audioBlob
		});
		if (!res.ok) return track;
		const data = await res.json().catch(() => null);
		if (data?.success && typeof data.streamUrl === "string" && data.streamUrl.startsWith("/api/music/room-stream/")) {
			uploadedLocalStreamCache.set(track.id, data.streamUrl);
			return {
				...track,
				streamUrl: data.streamUrl
			};
		}
	} catch (err) {
		console.warn("[PartyMusic] Local track upload skipped:", err);
	}
	return track;
}
async function fetchJsonWithTimeout(url, timeoutMs = 7e3) {
	return smartFetchJson(url, {
		timeoutMs,
		cacheTtlMs: CLIENT_CACHE_TTL_MS,
		retries: 1,
		persistOfflineKey: url.includes("/api/music/trending") ? `music_${url.slice(-32)}` : void 0
	});
}
async function fallbackClientAudiusSearch(query, limit) {
	try {
		const json = await fetchJsonWithTimeout(query ? `${AUDIUS_PUBLIC_API}/tracks/search?query=${encodeURIComponent(query)}&app_name=${AUDIUS_APP_NAME}` : `${AUDIUS_PUBLIC_API}/tracks/trending?app_name=${AUDIUS_APP_NAME}&time=week`, 6500);
		return (Array.isArray(json?.data) ? json.data : []).filter((t) => t && t.id && t.is_streamable !== false).slice(0, limit).map((t) => {
			const trackId = String(t.id);
			const directUrl = `${AUDIUS_PUBLIC_API}/tracks/${encodeURIComponent(trackId)}/stream?app_name=${AUDIUS_APP_NAME}`;
			const dur = Math.max(15, Math.min(7200, Math.round(Number(t.duration) || 180)));
			return {
				id: `audius:${trackId}`,
				sourceTrackId: trackId,
				title: String(t.title || "Untitled Track").slice(0, 110),
				artist: String(t.user?.name || t.user?.handle || "Artist").slice(0, 80),
				album: t.genre ? String(t.genre).slice(0, 60) : void 0,
				artworkUrl: t.artwork?.["480x480"] || t.artwork?.["150x150"] || "",
				durationSec: dur,
				fullDurationSec: dur,
				streamUrl: directUrl,
				directStreamUrl: directUrl,
				source: "audius",
				isFullTrack: true
			};
		});
	} catch {
		return [];
	}
}
async function fallbackClientItunesSearch(query, limit) {
	try {
		const json = await fetchJsonWithTimeout(`${ITUNES_PUBLIC_API}/search?term=${encodeURIComponent(query)}&media=music&entity=song&limit=${limit}`, 6e3);
		return (Array.isArray(json?.results) ? json.results : []).filter((t) => t && t.trackId && typeof t.previewUrl === "string" && t.previewUrl.startsWith("https://")).slice(0, limit).map((t) => ({
			id: `itunes:${t.trackId}`,
			sourceTrackId: String(t.trackId),
			title: String(t.trackName || "Untitled Track").slice(0, 110),
			artist: String(t.artistName || "Unknown Artist").slice(0, 80),
			album: t.collectionName ? String(t.collectionName).slice(0, 80) : void 0,
			artworkUrl: String(t.artworkUrl100 || "").replace(/100x100bb/i, "300x300bb"),
			durationSec: 30,
			fullDurationSec: Math.max(30, Math.round((Number(t.trackTimeMillis) || 21e4) / 1e3)),
			streamUrl: String(t.previewUrl),
			directStreamUrl: String(t.previewUrl),
			source: "itunes",
			isFullTrack: false
		}));
	} catch {
		return [];
	}
}
async function searchPartyMusic(query, mode = "all", limit = 20) {
	const cleanQuery = query.trim();
	if (!cleanQuery) return [];
	const cacheKey = `search:${mode}:${limit}:${cleanQuery.toLowerCase()}`;
	const cached = clientSearchCache.get(cacheKey);
	if (cached && Date.now() < cached.expiresAt) return cached.tracks;
	const apiBase = getMusicApiBase();
	try {
		const json = await fetchJsonWithTimeout(`${apiBase}/api/music/search?q=${encodeURIComponent(cleanQuery)}&mode=${encodeURIComponent(mode)}&limit=${limit}`, 7500);
		if (json?.success && Array.isArray(json.tracks)) {
			const tracks = json.tracks;
			clientSearchCache.set(cacheKey, {
				tracks,
				expiresAt: Date.now() + CLIENT_CACHE_TTL_MS
			});
			return tracks;
		}
	} catch {}
	const [audius, itunes] = await Promise.all([mode === "popular" ? Promise.resolve([]) : fallbackClientAudiusSearch(cleanQuery, Math.ceil(limit * .6)), mode === "full" ? Promise.resolve([]) : fallbackClientItunesSearch(cleanQuery, Math.ceil(limit * .6))]);
	const merged = [];
	const maxLen = Math.max(audius.length, itunes.length);
	for (let i = 0; i < maxLen && merged.length < limit; i++) {
		if (audius[i]) merged.push(audius[i]);
		if (itunes[i] && merged.length < limit) merged.push(itunes[i]);
	}
	if (merged.length > 0) clientSearchCache.set(cacheKey, {
		tracks: merged,
		expiresAt: Date.now() + CLIENT_CACHE_TTL_MS
	});
	return merged;
}
var FALLBACK_CATEGORY_QUERIES = {
	all: "Atif Aslam Arijit Singh",
	urdu: "Atif Aslam Coke Studio Pakistan",
	bollywood: "Arijit Singh Bollywood",
	punjabi: "AP Dhillon Diljit Dosanjh",
	lofi: "lofi chill beats",
	pop: "The Weeknd Dua Lipa",
	full: "bollywood remix lofi"
};
async function fetchTrendingPartyMusic(category = "all", limit = 18) {
	const cacheKey = `trending:${category}:${limit}`;
	const cached = clientSearchCache.get(cacheKey);
	if (cached && Date.now() < cached.expiresAt) return cached.tracks;
	const apiBase = getMusicApiBase();
	try {
		const json = await fetchJsonWithTimeout(`${apiBase}/api/music/trending?category=${encodeURIComponent(category)}&limit=${limit}`, 7500);
		if (json?.success && Array.isArray(json.tracks) && json.tracks.length > 0) {
			const tracks = json.tracks;
			clientSearchCache.set(cacheKey, {
				tracks,
				expiresAt: Date.now() + CLIENT_CACHE_TTL_MS
			});
			return tracks;
		}
	} catch {}
	const q = FALLBACK_CATEGORY_QUERIES[category] || "Atif Aslam";
	const [audius, itunes] = await Promise.all([fallbackClientAudiusSearch(category === "all" || category === "full" ? "" : q, Math.ceil(limit * .55)), category === "full" ? Promise.resolve([]) : fallbackClientItunesSearch(q, Math.ceil(limit * .55))]);
	const merged = [];
	const maxLen = Math.max(audius.length, itunes.length);
	for (let i = 0; i < maxLen && merged.length < limit; i++) {
		if (audius[i]) merged.push(audius[i]);
		if (itunes[i] && merged.length < limit) merged.push(itunes[i]);
	}
	if (merged.length > 0) clientSearchCache.set(cacheKey, {
		tracks: merged,
		expiresAt: Date.now() + CLIENT_CACHE_TTL_MS
	});
	return merged;
}
// src/components/story/CreateStoryModal.tsx
var SAMPLE_STORY_IMAGES = [
	{
		title: "Neon Chill",
		url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80"
	},
	{
		title: "Party Lights",
		url: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80"
	},
	{
		title: "City Sunset",
		url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80"
	},
	{
		title: "Stage Concert",
		url: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=80"
	},
	{
		title: "Coffee & Books",
		url: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80"
	},
	{
		title: "Cyber Studio",
		url: "https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=800&q=80"
	}
];
var BACKGROUND_GRADIENTS = [
	"from-[#7928CA] via-[#1A0B2E] to-[#EC4899]",
	"from-[#06B6D4] via-[#0F172A] to-[#3B82F6]",
	"from-[#F59E0B] via-[#451A03] to-[#EF4444]",
	"from-[#10B981] via-[#064E3B] to-[#047857]",
	"from-[#8B5CF6] via-[#2E1065] to-[#D946EF]"
];
var MUSIC_CATEGORIES = [
	{
		id: "all",
		label: "Trending"
	},
	{
		id: "urdu",
		label: "Urdu"
	},
	{
		id: "bollywood",
		label: "Bollywood"
	},
	{
		id: "punjabi",
		label: "Punjabi"
	},
	{
		id: "lofi",
		label: "Lo-Fi"
	},
	{
		id: "pop",
		label: "Pop"
	}
];
var STICKER_PRESETS = [
	"🔥 VIBE",
	"✨ MOOD",
	"👑 VIP",
	"🎉 PARTY",
	"💖 LOVE",
	"⚡ ALPHA"
];
var CreateStoryModal = ({ currentUser, onClose, onSubmit }) => {
	const [selectedMedia, setSelectedMedia] = (0, import_react.useState)(SAMPLE_STORY_IMAGES[0].url);
	const [mediaType, setMediaType] = (0, import_react.useState)("image");
	const [caption, setCaption] = (0, import_react.useState)("");
	const [selectedGradient] = (0, import_react.useState)(BACKGROUND_GRADIENTS[0]);
	const [activeSticker, setActiveSticker] = (0, import_react.useState)("🔥 VIBE");
	const [customImageUrl, setCustomImageUrl] = (0, import_react.useState)("");
	const [showUrlInput, setShowUrlInput] = (0, import_react.useState)(false);
	const [musicQuery, setMusicQuery] = (0, import_react.useState)("");
	const [musicCategory, setMusicCategory] = (0, import_react.useState)("all");
	const [musicTracks, setMusicTracks] = (0, import_react.useState)([]);
	const [isLoadingMusic, setIsLoadingMusic] = (0, import_react.useState)(false);
	const [selectedTrack, setSelectedTrack] = (0, import_react.useState)(null);
	const [previewTrackId, setPreviewTrackId] = (0, import_react.useState)(null);
	const previewAudioRef = (0, import_react.useRef)(null);
	const fileInputRef = (0, import_react.useRef)(null);
	const stopPreviewAudio = () => {
		const audio = previewAudioRef.current;
		if (audio) {
			audio.pause();
			audio.removeAttribute("src");
			audio.load();
		}
		setPreviewTrackId(null);
	};
	(0, import_react.useEffect)(() => {
		return () => {
			stopPreviewAudio();
		};
	}, []);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		const trimmed = musicQuery.trim();
		const timer = setTimeout(async () => {
			setIsLoadingMusic(true);
			try {
				const results = trimmed ? await searchPartyMusic(trimmed, "all", 16) : await fetchTrendingPartyMusic(musicCategory, 14);
				if (!cancelled) setMusicTracks(results);
			} catch {
				if (!cancelled) setMusicTracks([]);
			} finally {
				if (!cancelled) setIsLoadingMusic(false);
			}
		}, trimmed ? 320 : 60);
		return () => {
			cancelled = true;
			clearTimeout(timer);
		};
	}, [musicQuery, musicCategory]);
	const handleTogglePreview = (track) => {
		if (previewTrackId === track.id) {
			stopPreviewAudio();
			return;
		}
		const { primaryUrl, fallbackUrl } = resolvePlayableStreamUrls(track);
		if (!primaryUrl && !fallbackUrl) return;
		if (!previewAudioRef.current) {
			previewAudioRef.current = new Audio();
			previewAudioRef.current.crossOrigin = "anonymous";
		}
		const audio = previewAudioRef.current;
		audio.pause();
		audio.src = primaryUrl || fallbackUrl || "";
		audio.currentTime = 0;
		audio.volume = .9;
		audio.onended = () => setPreviewTrackId(null);
		audio.onerror = () => {
			if (fallbackUrl && audio.src !== fallbackUrl) {
				audio.src = fallbackUrl;
				audio.play().catch(() => setPreviewTrackId(null));
			} else setPreviewTrackId(null);
		};
		setPreviewTrackId(track.id);
		audio.play().catch(() => {
			if (fallbackUrl && audio.src !== fallbackUrl) {
				audio.src = fallbackUrl;
				audio.play().catch(() => setPreviewTrackId(null));
			} else setPreviewTrackId(null);
		});
	};
	const handleDeviceMediaPick = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		if (file.type.startsWith("video/")) {
			const url = URL.createObjectURL(file);
			setSelectedMedia(url);
			setMediaType("video");
			setCustomImageUrl("");
			setShowUrlInput(false);
			return;
		}
		if (file.type.startsWith("image/")) try {
			const compressed = await compressImage(file, 1080, 1920, .82);
			setSelectedMedia(compressed);
			setMediaType("image");
			setCustomImageUrl("");
			setShowUrlInput(false);
		} catch {
			const url = URL.createObjectURL(file);
			setSelectedMedia(url);
			setMediaType("image");
			setCustomImageUrl("");
		}
	};
	const handleClose = () => {
		stopPreviewAudio();
		onClose();
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		stopPreviewAudio();
		const finalMediaUrl = customImageUrl.trim() || selectedMedia;
		const isVideo = mediaType === "video" || /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(finalMediaUrl);
		const resolvedMusic = selectedTrack ? resolvePlayableStreamUrls(selectedTrack) : null;
		const playableMusicUrl = resolvedMusic?.primaryUrl || resolvedMusic?.fallbackUrl || void 0;
		onSubmit({
			mediaUrl: finalMediaUrl,
			mediaType: isVideo ? "video" : "image",
			caption: caption.trim() || void 0,
			musicTitle: selectedTrack ? `${selectedTrack.title}${selectedTrack.artist ? ` - ${selectedTrack.artist}` : ""}` : void 0,
			musicArtist: selectedTrack?.artist || void 0,
			musicUrl: playableMusicUrl,
			backgroundColor: selectedGradient,
			stickers: activeSticker ? [activeSticker] : void 0
		});
		onClose();
	};
	const previewUrl = customImageUrl.trim() || selectedMedia;
	const isPreviewVideo = mediaType === "video" || /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(previewUrl);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-md bg-[#130E26] border border-[#A855F7]/30 rounded-3xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: fileInputRef,
					type: "file",
					accept: "image/*,video/*",
					className: "hidden",
					onChange: handleDeviceMediaPick
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 border-b border-[#A855F7]/15 flex items-center justify-between shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-8 h-8 rounded-full bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-white" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-white font-bold text-sm",
							children: "Add New Story"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] text-zinc-400",
							children: "Share a photo or video with your favorite music"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleClose,
						className: "w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmit,
					className: "p-4 space-y-4 overflow-y-auto scrollbar-none",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-full h-52 rounded-2xl overflow-hidden border border-white/10 shadow-lg bg-black",
							children: [
								isPreviewVideo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
									src: previewUrl,
									autoPlay: true,
									loop: true,
									muted: true,
									playsInline: true,
									className: "w-full h-full object-cover"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: safeImageSrc(previewUrl, DEFAULT_AVATAR_URL),
									alt: "Story Preview",
									className: "w-full h-full object-cover"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute top-3 left-3 flex items-center gap-2 z-10",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: safeImageSrc(currentUser.avatar, DEFAULT_AVATAR_URL),
											alt: currentUser.displayName,
											className: "w-7 h-7 rounded-full object-cover border border-white/40"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-white text-xs font-bold drop-shadow",
											children: "You"
										}),
										isPreviewVideo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "px-2 py-0.5 rounded-full bg-pink-600/80 text-white text-[9px] font-bold flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, { className: "w-2.5 h-2.5" }), " Video"]
										})
									]
								}),
								activeSticker && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-xs font-extrabold shadow",
									children: activeSticker
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute bottom-3 left-3 right-3 z-10 space-y-1",
									children: [caption.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-white text-xs font-semibold leading-tight drop-shadow line-clamp-2",
										children: caption
									}), selectedTrack && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-[#EC4899]/40 text-[10px] text-white max-w-full",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-3 h-3 text-[#EC4899] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "truncate font-semibold",
											children: [
												selectedTrack.title,
												" • ",
												selectedTrack.artist
											]
										})]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-bold uppercase tracking-wider text-zinc-400",
								children: "Photo or Video"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => fileInputRef.current?.click(),
									className: "px-2.5 py-1 rounded-lg bg-[#7928CA]/30 hover:bg-[#7928CA]/50 border border-[#A855F7]/40 text-[10px] text-purple-200 font-bold flex items-center gap-1 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "From Device" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowUrlInput(!showUrlInput),
									className: "text-[10px] text-[#C084FC] hover:underline font-semibold cursor-pointer",
									children: showUrlInput ? "Presets" : "Paste URL"
								})]
							})]
						}), showUrlInput ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "url",
							value: customImageUrl,
							onChange: (e) => {
								setCustomImageUrl(e.target.value);
								setMediaType(/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(e.target.value) ? "video" : "image");
							},
							placeholder: "Paste photo or video URL (https://...)",
							className: "w-full py-2 px-3 rounded-xl bg-[#1A1233] border border-[#A855F7]/20 text-white text-xs placeholder:text-zinc-500 focus:outline-none focus:border-[#A855F7]"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-6 gap-2",
							children: SAMPLE_STORY_IMAGES.map((img, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setSelectedMedia(img.url);
									setMediaType("image");
									setCustomImageUrl("");
								},
								className: `relative aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${selectedMedia === img.url && !customImageUrl && mediaType === "image" ? "border-[#EC4899] scale-105 shadow-md shadow-pink-500/30" : "border-transparent opacity-70 hover:opacity-100"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: img.url,
									alt: img.title,
									className: "w-full h-full object-cover"
								})
							}, i))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-1.5 block",
							children: "Story Caption"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: caption,
							onChange: (e) => setCaption(e.target.value),
							placeholder: "What's happening? (e.g. Live party tonight! 💜)",
							maxLength: 120,
							className: "w-full py-2.5 px-3.5 rounded-xl bg-[#1A1233] border border-[#A855F7]/20 text-white text-xs placeholder:text-zinc-500 focus:outline-none focus:border-[#A855F7]"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-1.5 block",
							children: "Add Badge / Sticker"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1.5 flex-wrap",
							children: STICKER_PRESETS.map((stk) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setActiveSticker(activeSticker === stk ? null : stk),
								className: `px-2.5 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${activeSticker === stk ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md" : "bg-[#1A1233] text-zinc-400 hover:text-white border border-[#A855F7]/15"}`,
								children: stk
							}, stk))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-[#1A1233] border border-[#A855F7]/25 space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-[11px] font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-3.5 h-3.5 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add Music (Search Any Song)" })]
									}), selectedTrack && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setSelectedTrack(null);
											stopPreviewAudio();
										},
										className: "text-[10px] font-bold text-rose-400 hover:text-rose-300 cursor-pointer",
										children: "Remove"
									})]
								}),
								selectedTrack && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl bg-gradient-to-r from-[#7928CA]/30 to-[#EC4899]/25 border border-[#EC4899]/40",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => handleTogglePreview(selectedTrack),
											className: "w-7 h-7 rounded-full bg-[#EC4899] text-white flex items-center justify-center shrink-0 cursor-pointer",
											title: "Preview selected song",
											children: previewTrackId === selectedTrack.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-3.5 h-3.5 fill-current" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5 fill-current ml-0.5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold text-white truncate",
												children: selectedTrack.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] text-purple-200 truncate",
												children: selectedTrack.artist
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-emerald-400 shrink-0" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: musicQuery,
											onChange: (e) => setMusicQuery(e.target.value),
											placeholder: "Search song name, singer, movie...",
											className: "w-full py-2 pl-8 pr-8 rounded-xl bg-[#110B22] border border-[#A855F7]/25 text-white text-xs placeholder:text-zinc-500 focus:outline-none focus:border-[#EC4899]"
										}),
										musicQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setMusicQuery(""),
											className: "absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
										})
									]
								}),
								!musicQuery.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5",
									children: MUSIC_CATEGORIES.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setMusicCategory(cat.id),
										className: `px-2.5 py-1 rounded-full text-[10px] font-bold shrink-0 transition-all cursor-pointer ${musicCategory === cat.id ? "bg-[#EC4899] text-white" : "bg-[#110B22] text-zinc-400 hover:text-white border border-white/10"}`,
										children: cat.label
									}, cat.id))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "max-h-44 overflow-y-auto scrollbar-none space-y-1.5 pr-0.5",
									children: isLoadingMusic ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-6 flex items-center justify-center gap-2 text-xs text-zinc-400",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Searching songs..." })]
									}) : musicTracks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "py-5 text-center text-[11px] text-zinc-400",
										children: "No songs found. Try another song name or artist."
									}) : musicTracks.map((track) => {
										const isSelected = selectedTrack?.id === track.id;
										const isPreviewing = previewTrackId === track.id;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											onClick: () => setSelectedTrack(track),
											className: `p-2 rounded-xl border flex items-center justify-between gap-2 cursor-pointer transition-all ${isSelected ? "bg-[#7928CA]/25 border-[#EC4899]/60" : "bg-[#110B22]/80 border-white/5 hover:border-[#A855F7]/35"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: (e) => {
														e.stopPropagation();
														handleTogglePreview(track);
													},
													className: "relative w-8 h-8 rounded-lg overflow-hidden bg-gradient-to-tr from-[#7928CA] to-[#EC4899] flex items-center justify-center shrink-0 cursor-pointer",
													title: isPreviewing ? "Pause preview" : "Play preview",
													children: [track.artworkUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: track.artworkUrl,
														alt: "",
														className: "w-full h-full object-cover opacity-80"
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-3.5 h-3.5 text-white/60" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "absolute inset-0 bg-black/40 flex items-center justify-center",
														children: isPreviewing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-3.5 h-3.5 text-white fill-white" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5 text-white fill-white ml-0.5" })
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] font-bold text-white truncate",
														children: track.title
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[9.5px] text-zinc-400 truncate",
														children: [
															track.artist,
															" • ",
															formatMusicDuration(track.durationSec)
														]
													})]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `px-2 py-0.5 rounded-full text-[9.5px] font-bold shrink-0 ${isSelected ? "bg-[#EC4899] text-white" : "bg-white/10 text-zinc-300"}`,
												children: isSelected ? "Added" : "Use"
											})]
										}, track.id);
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pt-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								className: "w-full py-3 rounded-2xl bg-gradient-to-r from-[#7928CA] via-[#A855F7] to-[#EC4899] text-white font-extrabold text-sm shadow-lg shadow-[#7928CA]/40 hover:opacity-95 transition-opacity flex items-center justify-center gap-2 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Share to Story" })]
							})
						})
					]
				})
			]
		})
	});
};
// src/utils/clipboard.ts
/**
* Safe clipboard copy utility that handles iframe permissions,
* unfocused documents, and browser security constraints without throwing unhandled errors.
*/
var copyToClipboard = async (text) => {
	try {
		if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
			await navigator.clipboard.writeText(text);
			return true;
		}
	} catch {}
	try {
		const textArea = document.createElement("textarea");
		textArea.value = text;
		textArea.style.position = "fixed";
		textArea.style.left = "-999999px";
		textArea.style.top = "-999999px";
		textArea.style.opacity = "0";
		textArea.setAttribute("readonly", "");
		document.body.appendChild(textArea);
		textArea.focus();
		textArea.select();
		const successful = document.execCommand("copy");
		document.body.removeChild(textArea);
		return successful;
	} catch {
		return false;
	}
};
// src/components/agency/CreateCoinOrderModal.tsx
var SAMPLE_PACKAGES = [
	{
		amount: 1e4,
		bonus: 1500,
		price: "Rs. 2,500"
	},
	{
		amount: 5e4,
		bonus: 8e3,
		price: "Rs. 11,900"
	},
	{
		amount: 1e5,
		bonus: 18e3,
		price: "Rs. 22,500"
	},
	{
		amount: 5e5,
		bonus: 1e5,
		price: "Rs. 105,000"
	}
];
var PAYMENT_METHODS = [
	"JazzCash",
	"EasyPaisa",
	"Bank Transfer / Raast",
	"USDT / Crypto"
];
var CreateCoinOrderModal = ({ isOpen, onClose, agencyName = "Alpha Mate Official Exchange" }) => {
	const { currentUser, createBuyerCoinOrder } = useApp();
	const [selectedPackIndex, setSelectedPackIndex] = (0, import_react.useState)(1);
	const [paymentMethod, setPaymentMethod] = (0, import_react.useState)(PAYMENT_METHODS[0]);
	const [buyerUniqueId, setBuyerUniqueId] = (0, import_react.useState)(currentUser.uniqueId);
	const [note, setNote] = (0, import_react.useState)("");
	const [receiptImage, setReceiptImage] = (0, import_react.useState)("");
	const [isUploading, setIsUploading] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [isSuccess, setIsSuccess] = (0, import_react.useState)(false);
	const fileInputRef = (0, import_react.useRef)(null);
	if (!isOpen) return null;
	const selectedPack = SAMPLE_PACKAGES[selectedPackIndex];
	const handleFileUpload = async (e) => {
		const file = e.target.files?.[0];
		if (file) {
			setIsUploading(true);
			try {
				const compressed = await compressImage(file, 800, 600, .8);
				setReceiptImage(compressed);
			} catch {
				setErrorMsg("Could not process receipt image. Using standard verification preview.");
			} finally {
				setIsUploading(false);
			}
		}
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		setErrorMsg(null);
		if (!buyerUniqueId.trim()) {
			setErrorMsg("Please confirm your Alpha Mate Unique ID");
			return;
		}
		if (!receiptImage) {
			setErrorMsg("Please attach your payment receipt / slip image");
			return;
		}
		createBuyerCoinOrder({
			buyerId: currentUser.id,
			buyerUniqueId: buyerUniqueId.trim(),
			buyerName: currentUser.displayName,
			buyerAvatar: currentUser.avatar,
			coins: selectedPack.amount,
			bonusCoins: selectedPack.bonus,
			price: selectedPack.price,
			paymentMethod,
			receiptUrl: receiptImage,
			note: note.trim() || `Order for ${selectedPack.amount.toLocaleString()} Coins via ${paymentMethod}`
		});
		setIsSuccess(true);
		setTimeout(() => {
			setIsSuccess(false);
			onClose();
		}, 2e3);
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
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-5 h-5 text-black fill-current" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm sm:text-base font-black text-white",
								children: "Order Coins In-App"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-1.5 py-0.2 rounded bg-amber-400/20 text-amber-300 text-[8.5px] font-black border border-amber-400/40",
								children: "OFFICIAL"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] text-zinc-400",
							children: agencyName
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
							children: "Order Submitted Successfully!"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-300 max-w-xs mx-auto",
							children: "Your payment receipt and order details have been delivered to the official agency. Coins will be credited to your ID shortly."
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmit,
					className: "px-5 py-4 overflow-y-auto space-y-4 scrollbar-none flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 block mb-1.5",
							children: "1. Select Coin Package"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-2",
							children: SAMPLE_PACKAGES.map((pkg, idx) => {
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setSelectedPackIndex(idx),
									className: `p-2.5 rounded-2xl border text-left transition-all cursor-pointer ${selectedPackIndex === idx ? "bg-gradient-to-r from-amber-500/25 to-pink-500/25 border-amber-400 shadow-md scale-[1.02]" : "bg-white/5 border-white/10 hover:bg-white/10"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono font-bold text-amber-300 text-xs",
											children: [pkg.amount.toLocaleString(), " Coins"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[9px] px-1 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-bold",
											children: ["+", pkg.bonus.toLocaleString()]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-black text-white mt-1",
										children: pkg.price
									})]
								}, pkg.amount);
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 block mb-1",
							children: "2. Recipient Alpha Mate Unique ID"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: buyerUniqueId,
							onChange: (e) => setBuyerUniqueId(e.target.value),
							placeholder: "e.g. AM_884920",
							className: "w-full h-11 px-3.5 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-xs font-mono font-bold text-amber-300"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 block mb-1",
							children: "3. Payment Method Used"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: paymentMethod,
							onChange: (e) => setPaymentMethod(e.target.value),
							className: "w-full h-11 px-3.5 rounded-xl bg-[#1B0E33] border border-white/15 focus:border-amber-400 focus:outline-none text-xs text-white",
							children: PAYMENT_METHODS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: m,
								className: "bg-[#1B0E33]",
								children: m
							}, m))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-black uppercase tracking-wider text-zinc-300",
									children: "4. Attach Payment Slip / Receipt Screenshot"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => fileInputRef.current?.click(),
									className: "text-[10.5px] text-amber-300 hover:text-amber-200 font-bold cursor-pointer",
									children: "Upload New Slip"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: fileInputRef,
								type: "file",
								accept: "image/*",
								onChange: handleFileUpload,
								className: "hidden"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: () => fileInputRef.current?.click(),
								className: "rounded-2xl border border-dashed border-amber-400/50 bg-black/30 p-2.5 flex items-center gap-3 cursor-pointer hover:bg-black/40 transition-colors",
								children: [
									receiptImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: receiptImage,
										alt: "Receipt Preview",
										className: "w-16 h-12 rounded-xl object-cover border border-white/10 shrink-0"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-16 h-12 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center shrink-0 text-amber-300",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-5 h-5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-bold text-white block truncate",
											children: isUploading ? "Compressing Slip..." : receiptImage ? "Payment Slip Attached" : "Attach Transfer Receipt Image"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-zinc-400",
											children: receiptImage ? "Click to replace with another transfer screenshot" : "Required: upload screenshot of your payment slip"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-8 h-8 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4" })
									})
								]
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-black uppercase tracking-wider text-zinc-300 block mb-1",
							children: "Transaction ID / Reference Note (Optional)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: note,
							onChange: (e) => setNote(e.target.value),
							placeholder: "e.g. TID: 994820124 or sender phone number",
							className: "w-full h-10 px-3.5 rounded-xl bg-white/5 border border-white/15 focus:border-amber-400 focus:outline-none text-xs text-white"
						})] }),
						errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-2.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMsg })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pt-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								className: "w-full h-12 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-black font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-amber-500/30 hover:brightness-110 active:scale-95 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Submit Order (",
									selectedPack.price,
									")"
								] })]
							})
						})
					]
				})
			]
		})
	});
};
// src/components/modals/AgencyContactModal.tsx
var getAgencyInitials$1 = (name) => {
	const words = name.trim().split(/\s+/).filter(Boolean);
	if (words.length >= 2) return `${words[0][0]}${words[1][0]}`.toUpperCase();
	return name.slice(0, 2).toUpperCase() || "AM";
};
var AgencyContactModal = ({ isOpen, onClose, agency }) => {
	const { contactAgencyInApp } = useApp();
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [copiedCode, setCopiedCode] = (0, import_react.useState)(false);
	const [selectedPack, setSelectedPack] = (0, import_react.useState)(null);
	const [showOrderModal, setShowOrderModal] = (0, import_react.useState)(false);
	const [contactLoading, setContactLoading] = (0, import_react.useState)(false);
	const [contactError, setContactError] = (0, import_react.useState)(null);
	if (!isOpen || !agency) return null;
	const hasWhatsApp = Boolean(agency.hasValidWhatsApp && agency.whatsappNumber);
	const canContactInApp = Boolean(agency.ownerUserId);
	const handleCopyWhatsApp = () => {
		if (!hasWhatsApp) return;
		copyToClipboard(agency.whatsappDisplay || agency.whatsappNumber);
		setCopied(true);
		setTimeout(() => setCopied(false), 2e3);
	};
	const handleCopyCode = () => {
		if (!agency.agencyCode) return;
		copyToClipboard(agency.agencyCode);
		setCopiedCode(true);
		setTimeout(() => setCopiedCode(false), 2e3);
	};
	const handleOpenWhatsApp = (packCoins) => {
		if (!hasWhatsApp) return;
		const packText = packCoins ? ` for the ${packCoins.toLocaleString()} Coins package` : "";
		const url = buildWhatsAppUrl(agency.whatsappNumber, `Hello ${agency.name} (Code: ${agency.agencyCode})! I am an Alpha Mate user and I want to purchase coins directly from your Official Coin Seller Agency${packText}. Please share payment details.`);
		if (url) openExternalWhatsApp(url);
	};
	const handleContactInApp = async () => {
		setContactError(null);
		setContactLoading(true);
		try {
			const res = await contactAgencyInApp({
				agencyId: agency.id,
				agencyName: agency.name,
				agencyCode: agency.agencyCode,
				ownerUserId: agency.ownerUserId,
				ownerName: agency.ownerName,
				ownerAvatar: agency.ownerAvatar
			});
			if (res.success) onClose();
			else setContactError(res.message);
		} finally {
			setContactLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in select-none",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-md rounded-3xl bg-gradient-to-b from-[#1C0E34] via-[#120822] to-[#0A0414] border border-amber-400/40 shadow-2xl overflow-hidden text-white flex flex-col max-h-[90vh]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1.5 w-full bg-gradient-to-r from-amber-400 via-[#EC4899] to-amber-400" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 pt-4 pb-3 flex items-center justify-between gap-2 border-b border-white/10 bg-[#160A2C]/80",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative shrink-0",
							children: [agency.logo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: agency.logo,
								alt: agency.name,
								className: "w-11 h-11 rounded-2xl object-cover border-2 border-amber-400/80 shadow-md"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 via-[#EC4899] to-[#7928CA] border-2 border-amber-300/80 shadow-md flex items-center justify-center text-white font-black text-sm",
								children: getAgencyInitials$1(agency.name)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border border-black flex items-center justify-center text-[8px] text-white font-bold",
								children: "✓"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 flex-wrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm sm:text-base font-black text-white truncate",
									children: agency.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-1.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-[8.5px] font-extrabold border border-emerald-500/40 uppercase",
									children: "ACTIVE"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 text-[10px] text-amber-300 font-bold mt-0.5 flex-wrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Official Coin Seller Agency" }), agency.agencyCode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-zinc-500",
									children: "•"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleCopyCode,
									className: "inline-flex items-center gap-1 font-mono text-zinc-200 hover:text-amber-300 cursor-pointer",
									title: "Copy Agency Code",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hash, { className: "w-2.5 h-2.5 text-amber-400" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: agency.agencyCode }),
										copiedCode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-2.5 h-2.5 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-2.5 h-2.5 opacity-70" })
									]
								})] })]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center cursor-pointer transition-colors shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-4 overflow-y-auto space-y-3.5 scrollbar-none flex-1",
					children: [
						contactError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 text-rose-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: contactError })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-gradient-to-r from-amber-500/15 via-purple-500/10 to-pink-500/15 border border-amber-400/30 flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-5 h-5 text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[11px] leading-snug",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-amber-200 block",
									children: "Be Alpha Mate — Official Coin Seller Agency"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-zinc-300 text-[10px]",
									children: "Activated and verified by Alpha Mate Super Admin. Contact directly in-app or via official WhatsApp for safe coin top-ups."
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-2.5 rounded-2xl bg-white/5 border border-white/10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[9.5px] uppercase font-bold text-zinc-400 block",
									children: "Agency Code"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-mono font-black text-amber-300 mt-0.5 block truncate",
									children: agency.agencyCode || "OFFICIAL"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-2.5 rounded-2xl bg-white/5 border border-white/10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[9.5px] uppercase font-bold text-zinc-400 block",
									children: "Status"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-black text-emerald-400 mt-0.5 flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Active Official" })]
								})]
							})]
						}),
						agency.ownerName && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-4 h-4 text-purple-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9.5px] text-zinc-400 uppercase font-bold block",
										children: "Authorized Agency Owner"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold text-white truncate block",
										children: agency.ownerName
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-2 py-0.5 rounded-md bg-purple-500/20 border border-purple-400/30 text-[9px] font-bold text-purple-200 shrink-0",
								children: "In-App Ready"
							})]
						}),
						agency.bonusOffer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-2.5 rounded-xl bg-[#231240] border border-[#EC4899]/30 flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-[#EC4899] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-white truncate",
									children: "Agency Status"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-2 py-0.5 rounded-md bg-[#EC4899] text-white text-[10px] font-black uppercase shadow shrink-0",
								children: agency.bonusOffer
							})]
						}),
						agency.rates.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-black uppercase tracking-wider text-zinc-300",
								children: "Official Agency Rates"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-amber-400 font-bold",
								children: "Tap a pack to select"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-2",
							children: agency.rates.map((pack) => {
								const isSelected = selectedPack === pack.amount;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => setSelectedPack(pack.amount),
									className: `p-2.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${isSelected ? "bg-gradient-to-r from-amber-500/25 to-pink-500/25 border-amber-400 shadow-md shadow-amber-500/20 scale-[1.02]" : "bg-white/5 border-white/10 hover:border-amber-400/40 hover:bg-white/10"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 text-amber-300 font-mono font-bold text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-3.5 h-3.5 fill-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pack.amount.toLocaleString() })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-black",
											children: [
												"+",
												pack.bonus.toLocaleString(),
												" Extra"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-2 flex items-center justify-between pt-1 border-t border-white/5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-zinc-400",
											children: "Direct Price"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-black text-white",
											children: pack.price
										})]
									})]
								}, pack.amount);
							})
						})] }),
						hasWhatsApp && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl bg-[#0F2018]/90 border border-emerald-500/40 flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-md shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-5 h-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9.5px] text-emerald-400 font-bold uppercase tracking-wider block",
										children: "Official WhatsApp Contact"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs sm:text-sm font-mono font-bold text-white truncate block",
										children: agency.whatsappDisplay || agency.whatsappNumber
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleCopyWhatsApp,
								className: "px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-colors shrink-0",
								children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copied ? "Copied" : "Copy" })]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 border-t border-white/10 bg-[#0F071B]/95 space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `grid gap-2 ${hasWhatsApp ? "grid-cols-2" : "grid-cols-1"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: !canContactInApp || contactLoading,
							onClick: handleContactInApp,
							className: "h-12 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 disabled:opacity-50 text-black font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-lg shadow-amber-500/25 hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: contactLoading ? "Opening..." : "Contact In-App" })]
						}), hasWhatsApp && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => handleOpenWhatsApp(selectedPack || void 0),
							className: "h-12 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-600/30 hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-4 h-4 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WhatsApp" })]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setShowOrderModal(true),
						className: "w-full py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 font-bold text-[11px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Submit Coin Order Slip In-App" })]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreateCoinOrderModal, {
			isOpen: showOrderModal,
			onClose: () => setShowOrderModal(false),
			agencyName: agency.name
		})]
	});
};
// src/components/home/CoinSellerAgenciesCarousel.tsx
var getAgencyInitials = (name) => {
	const words = name.trim().split(/\s+/).filter(Boolean);
	if (words.length >= 2) return `${words[0][0]}${words[1][0]}`.toUpperCase();
	return name.slice(0, 2).toUpperCase() || "AM";
};
var cardDeckVariants = {
	enter: (direction) => ({
		opacity: 0,
		x: direction >= 0 ? 28 : -28,
		scale: .97
	}),
	center: {
		opacity: 1,
		x: 0,
		scale: 1,
		transition: {
			duration: .34,
			ease: [
				.22,
				1,
				.36,
				1
			],
			when: "beforeChildren",
			staggerChildren: .065
		}
	},
	exit: (direction) => ({
		opacity: 0,
		x: direction >= 0 ? -24 : 24,
		scale: .97,
		transition: {
			duration: .22,
			ease: [
				.4,
				0,
				1,
				1
			]
		}
	})
};
var staggeredItemVariants = {
	enter: {
		opacity: 0,
		y: 12
	},
	center: {
		opacity: 1,
		y: 0,
		transition: {
			duration: .3,
			ease: [
				.22,
				1,
				.36,
				1
			]
		}
	},
	exit: {
		opacity: 0,
		y: -6,
		transition: { duration: .14 }
	}
};
var CoinSellerAgenciesCarousel = () => {
	const { officialCoinSellerAgencies, contactAgencyInApp } = useApp();
	const agencies = officialCoinSellerAgencies;
	const [currentIndex, setCurrentIndex] = (0, import_react.useState)(0);
	const [slideDirection, setSlideDirection] = (0, import_react.useState)(1);
	const [isPaused, setIsPaused] = (0, import_react.useState)(false);
	const [selectedAgency, setSelectedAgency] = (0, import_react.useState)(null);
	const [chatNotice, setChatNotice] = (0, import_react.useState)(null);
	const [openingChatId, setOpeningChatId] = (0, import_react.useState)(null);
	const touchStartX = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (currentIndex >= agencies.length && agencies.length > 0) setCurrentIndex(0);
	}, [agencies.length, currentIndex]);
	(0, import_react.useEffect)(() => {
		if (isPaused || agencies.length <= 1) return;
		const timer = setInterval(() => {
			setSlideDirection(1);
			setCurrentIndex((prev) => (prev + 1) % agencies.length);
		}, 4500);
		return () => clearInterval(timer);
	}, [isPaused, agencies.length]);
	if (agencies.length === 0) return null;
	const handleNext = () => {
		setSlideDirection(1);
		setCurrentIndex((prev) => (prev + 1) % agencies.length);
	};
	const handlePrev = () => {
		setSlideDirection(-1);
		setCurrentIndex((prev) => (prev - 1 + agencies.length) % agencies.length);
	};
	const handleTouchStart = (e) => {
		touchStartX.current = e.touches[0].clientX;
	};
	const handleTouchEnd = (e) => {
		if (touchStartX.current === null) return;
		const touchEndX = e.changedTouches[0].clientX;
		const diff = touchStartX.current - touchEndX;
		if (diff > 45) handleNext();
		else if (diff < -45) handlePrev();
		touchStartX.current = null;
	};
	const currentAgency = agencies[currentIndex] || agencies[0];
	const hasValidWhatsApp = Boolean(currentAgency.hasValidWhatsApp && currentAgency.whatsappNumber);
	const canContactInApp = Boolean(currentAgency.ownerUserId);
	const handleDirectWhatsApp = (agency, e) => {
		if (e) e.stopPropagation();
		if (!agency.hasValidWhatsApp || !agency.whatsappNumber) return;
		const url = buildWhatsAppUrl(agency.whatsappNumber, `Hello ${agency.name} (Code: ${agency.agencyCode})! I want to purchase coins directly from your Official Coin Seller Agency on Alpha Mate. Please share your current packages and payment details.`);
		if (url) openExternalWhatsApp(url);
	};
	const handleDirectInAppChat = async (agency, e) => {
		if (e) e.stopPropagation();
		setChatNotice(null);
		if (!agency.ownerUserId) {
			setSelectedAgency(agency);
			return;
		}
		setOpeningChatId(agency.id);
		try {
			const res = await contactAgencyInApp({
				agencyId: agency.id,
				agencyName: agency.name,
				agencyCode: agency.agencyCode,
				ownerUserId: agency.ownerUserId,
				ownerName: agency.ownerName,
				ownerAvatar: agency.ownerAvatar
			});
			if (!res.success) {
				setChatNotice(res.message);
				setTimeout(() => setChatNotice(null), 3200);
			}
		} finally {
			setOpeningChatId(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pt-2 pb-3 px-4 select-none",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-2 mb-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 flex-wrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-5 h-5 rounded-full bg-gradient-to-tr from-amber-400 to-[#EC4899] flex items-center justify-center text-white shadow-sm shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-3 h-3 fill-current" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-[11px] sm:text-xs font-black tracking-wide uppercase text-amber-300 leading-tight",
							children: "Be Alpha Mate — Official Coin Seller Agencies"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] text-zinc-400 mt-0.5 leading-snug pl-6",
						children: "These are the officially activated Coin Seller Agencies of Alpha Mate."
					})]
				}), agencies.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1 text-[10px] text-zinc-400 font-mono shrink-0 pt-0.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							currentIndex + 1,
							"/",
							agencies.length
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handlePrev,
							className: "w-5 h-5 rounded-full bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors ml-0.5",
							title: "Previous Agency",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-3.5 h-3.5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleNext,
							className: "w-5 h-5 rounded-full bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors",
							title: "Next Agency",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })
						})
					]
				})]
			}),
			chatNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-2 px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-200 text-[10.5px] font-semibold",
				children: chatNotice
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				onMouseEnter: () => setIsPaused(true),
				onMouseLeave: () => setIsPaused(false),
				onTouchStart: handleTouchStart,
				onTouchEnd: handleTouchEnd,
				onClick: () => setSelectedAgency(currentAgency),
				className: "relative group rounded-3xl overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-[1.01] active:scale-[0.99]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative rounded-3xl p-[1.5px] bg-gradient-to-r from-amber-400 via-[#EC4899] to-[#7928CA] shadow-[0_0_25px_rgba(245,158,11,0.25)] overflow-hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
						mode: "wait",
						initial: false,
						custom: slideDirection,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							custom: slideDirection,
							variants: cardDeckVariants,
							initial: "enter",
							animate: "center",
							exit: "exit",
							className: "relative rounded-[22px] bg-gradient-to-b from-[#1C0D33] via-[#120722] to-[#0B0415] p-3.5 sm:p-4 text-white overflow-hidden",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-12 -right-12 w-36 h-36 rounded-full bg-amber-500/15 blur-2xl pointer-events-none" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-12 -left-12 w-36 h-36 rounded-full bg-[#EC4899]/15 blur-2xl pointer-events-none" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
									variants: staggeredItemVariants,
									className: "flex items-start justify-between gap-2.5 mb-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative shrink-0",
											children: [currentAgency.logo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: currentAgency.logo,
												alt: currentAgency.name,
												className: "w-11 h-11 rounded-2xl object-cover border-2 border-amber-400/90 shadow-md group-hover:scale-105 transition-transform"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 via-[#EC4899] to-[#7928CA] border-2 border-amber-300/90 shadow-md flex items-center justify-center text-white font-black text-sm group-hover:scale-105 transition-transform",
												children: getAgencyInitials(currentAgency.name)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border border-[#0B0415] flex items-center justify-center text-[8px] text-white font-black",
												children: "✓"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex items-center gap-1.5 flex-wrap",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "text-xs sm:text-sm font-black text-white truncate group-hover:text-amber-300 transition-colors",
													children: currentAgency.name
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 flex-wrap mt-0.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "px-1.5 py-0.5 rounded-md bg-amber-400/20 text-amber-300 text-[8.5px] font-extrabold border border-amber-400/30 inline-flex items-center gap-0.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-2.5 h-2.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Official Coin Seller Agency" })]
												}), currentAgency.agencyCode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-0.5 text-[9.5px] font-mono text-zinc-300 bg-white/5 px-1.5 py-0.5 rounded border border-white/10",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hash, { className: "w-2.5 h-2.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentAgency.agencyCode })]
												})]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "shrink-0 text-right",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-extrabold text-[9px] inline-flex items-center gap-1 uppercase",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Active" })]
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
									variants: staggeredItemVariants,
									className: "mb-3 px-3 py-2 rounded-2xl bg-gradient-to-r from-amber-500/20 via-pink-500/15 to-purple-500/20 border border-amber-400/30 flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-6 h-6 rounded-lg bg-amber-400/30 flex items-center justify-center text-amber-300 shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-3.5 h-3.5 fill-current" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "leading-tight min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-black text-white block truncate",
												children: "Get coins from official agency direct"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[9.5px] text-amber-200 font-semibold block truncate",
												children: currentAgency.ownerName ? `Managed by ${currentAgency.ownerName} • ${currentAgency.bonusOffer}` : currentAgency.bonusOffer
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[8.5px] px-2 py-0.5 rounded-full bg-amber-400 text-black font-black uppercase shadow tracking-wider shrink-0",
										children: "OFFICIAL"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
									variants: staggeredItemVariants,
									className: "pt-2 border-t border-white/10",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `grid gap-2 ${hasValidWhatsApp ? "grid-cols-2" : "grid-cols-1"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: !canContactInApp || openingChatId === currentAgency.id,
											onClick: (e) => handleDirectInAppChat(currentAgency, e),
											className: "min-h-[36px] px-2.5 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-300 hover:to-amber-500 disabled:opacity-50 text-black font-black text-[10px] uppercase tracking-wide flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/25 active:scale-95 transition-all cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: openingChatId === currentAgency.id ? "Opening Chat..." : "Contact In-App"
											})]
										}), hasValidWhatsApp && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: (e) => handleDirectWhatsApp(currentAgency, e),
											className: "min-h-[36px] px-2.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-black text-[10px] uppercase tracking-wide flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/30 active:scale-95 transition-all cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3.5 h-3.5 fill-current shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: "Contact on WhatsApp"
											})]
										})]
									})
								})
							]
						}, currentAgency.id)
					})
				}), agencies.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center justify-center gap-1.5 mt-2",
					children: agencies.map((ag, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: (e) => {
							e.stopPropagation();
							setCurrentIndex(idx);
						},
						className: `h-1.5 rounded-full transition-all cursor-pointer ${idx === currentIndex ? "w-6 bg-gradient-to-r from-amber-400 to-[#EC4899] shadow-sm" : "w-1.5 bg-white/20 hover:bg-white/40"}`,
						title: `View ${ag.name}`
					}, ag.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgencyContactModal, {
				isOpen: !!selectedAgency,
				onClose: () => setSelectedAgency(null),
				agency: selectedAgency
			})
		]
	});
};
// src/components/party/PartyRoomAtmosphere.tsx
var DEFAULT_PARTY_BACKGROUND_THEME = "moon_express";
var PARTY_BACKGROUND_CATALOG = [
	{
		id: "moon_express",
		name: "Moon Express",
		subtitle: "Midnight cosmic train under silver moon",
		imageUrl: "/assets/party-backgrounds/moon_express.webp",
		fallbackGradient: "from-[#111938] via-[#12102C] to-[#060613]",
		imageClass: "brightness-[0.90] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/15 via-transparent to-[#050411]/80",
		ambientGlowClass: "from-indigo-500/20 via-purple-500/12 to-transparent",
		eqGradientClass: "from-indigo-400 via-purple-400 to-sky-300",
		particleColors: [
			"bg-indigo-300",
			"bg-purple-300",
			"bg-sky-200",
			"bg-amber-200"
		],
		accentHex: "#818CF8"
	},
	{
		id: "sakura_love",
		name: "Sakura Love",
		subtitle: "Glowing rose couple & cherry blossoms",
		imageUrl: "/assets/party-backgrounds/sakura_love.webp",
		fallbackGradient: "from-[#2B1023] via-[#180A19] to-[#09030A]",
		imageClass: "brightness-[0.90] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/15 via-transparent to-[#08030A]/80",
		ambientGlowClass: "from-rose-500/20 via-pink-400/12 to-transparent",
		eqGradientClass: "from-rose-500 via-pink-400 to-amber-200",
		particleColors: [
			"bg-pink-300",
			"bg-rose-200",
			"bg-amber-200",
			"bg-white"
		],
		accentHex: "#F472B6"
	},
	{
		id: "golden_ride",
		name: "Golden Ride",
		subtitle: "Warm golden hearts & twilight stroll",
		imageUrl: "/assets/party-backgrounds/golden_ride.webp",
		fallbackGradient: "from-[#281B0E] via-[#17100A] to-[#080504]",
		imageClass: "brightness-[0.88] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/15 via-transparent to-[#080503]/80",
		ambientGlowClass: "from-amber-400/20 via-yellow-300/10 to-transparent",
		eqGradientClass: "from-amber-500 via-yellow-300 to-orange-300",
		particleColors: [
			"bg-amber-200",
			"bg-yellow-200",
			"bg-orange-200",
			"bg-white"
		],
		accentHex: "#FBBF24"
	},
	{
		id: "sunset_lantern",
		name: "Sunset Lantern",
		subtitle: "Beach lantern & pink bougainvillea glow",
		imageUrl: "/assets/party-backgrounds/sunset_lantern.webp",
		fallbackGradient: "from-[#2E1720] via-[#18101C] to-[#09060E]",
		imageClass: "brightness-[0.88] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/20 via-transparent to-[#09060D]/80",
		ambientGlowClass: "from-orange-400/20 via-pink-500/12 to-transparent",
		eqGradientClass: "from-orange-400 via-rose-400 to-teal-300",
		particleColors: [
			"bg-orange-200",
			"bg-pink-300",
			"bg-teal-200",
			"bg-amber-200"
		],
		accentHex: "#FB923C"
	},
	{
		id: "pearl_shore",
		name: "Pearl Shore",
		subtitle: "Pink starfish, sea turtle & ocean pearls",
		imageUrl: "/assets/party-backgrounds/pearl_shore.webp",
		fallbackGradient: "from-[#182B36] via-[#1B1824] to-[#0A0810]",
		imageClass: "brightness-[0.86] contrast-[1.04] scale-[1.02]",
		overlayGradient: "from-black/20 via-black/10 to-[#08070F]/82",
		ambientGlowClass: "from-cyan-300/18 via-pink-300/12 to-transparent",
		eqGradientClass: "from-cyan-400 via-pink-300 to-amber-100",
		particleColors: [
			"bg-cyan-200",
			"bg-pink-200",
			"bg-white",
			"bg-sky-200"
		],
		accentHex: "#38BDF8"
	},
	{
		id: "rose_bicycle",
		name: "Rose Bicycle",
		subtitle: "Crimson roses in misty blue pine woods",
		imageUrl: "/assets/party-backgrounds/rose_bicycle.webp",
		fallbackGradient: "from-[#102232] via-[#101826] to-[#060910]",
		imageClass: "brightness-[0.88] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/18 via-transparent to-[#060910]/82",
		ambientGlowClass: "from-rose-500/20 via-sky-400/12 to-transparent",
		eqGradientClass: "from-rose-500 via-red-400 to-sky-300",
		particleColors: [
			"bg-rose-300",
			"bg-red-300",
			"bg-sky-200",
			"bg-white"
		],
		accentHex: "#F43F5E"
	},
	{
		id: "alpine_stag",
		name: "Alpine Stag",
		subtitle: "Majestic mountain deer on snowy peak",
		imageUrl: "/assets/party-backgrounds/alpine_stag.webp",
		fallbackGradient: "from-[#10293B] via-[#0C1B29] to-[#050B12]",
		imageClass: "brightness-[0.86] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/20 via-black/10 to-[#050B12]/82",
		ambientGlowClass: "from-sky-400/20 via-amber-200/10 to-transparent",
		eqGradientClass: "from-sky-400 via-cyan-300 to-amber-200",
		particleColors: [
			"bg-sky-200",
			"bg-white",
			"bg-cyan-200",
			"bg-amber-200"
		],
		accentHex: "#60A5FA"
	},
	{
		id: "royal_peacock",
		name: "Royal Peacock",
		subtitle: "Sapphire feathers by sunlit window",
		imageUrl: "/assets/party-backgrounds/royal_peacock.webp",
		fallbackGradient: "from-[#0B1E3D] via-[#0A182E] to-[#050A14]",
		imageClass: "brightness-[0.88] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/20 via-transparent to-[#050914]/82",
		ambientGlowClass: "from-blue-500/20 via-emerald-400/12 to-transparent",
		eqGradientClass: "from-blue-500 via-cyan-400 to-emerald-300",
		particleColors: [
			"bg-blue-300",
			"bg-cyan-200",
			"bg-emerald-300",
			"bg-amber-200"
		],
		accentHex: "#3B82F6"
	},
	{
		id: "shell_bloom",
		name: "Shell Bloom",
		subtitle: "Floral seashell floating on sunset water",
		imageUrl: "/assets/party-backgrounds/shell_bloom.webp",
		fallbackGradient: "from-[#2A162C] via-[#191124] to-[#090610]",
		imageClass: "brightness-[0.88] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/18 via-transparent to-[#090510]/82",
		ambientGlowClass: "from-pink-400/20 via-amber-300/12 to-transparent",
		eqGradientClass: "from-pink-400 via-rose-300 to-amber-200",
		particleColors: [
			"bg-pink-200",
			"bg-amber-200",
			"bg-rose-200",
			"bg-white"
		],
		accentHex: "#EC4899"
	},
	{
		id: "floral_rain",
		name: "Floral Rain",
		subtitle: "Pastel umbrella romance in soft rain",
		imageUrl: "/assets/party-backgrounds/floral_rain.webp",
		fallbackGradient: "from-[#1F182F] via-[#141024] to-[#070511]",
		imageClass: "brightness-[0.86] contrast-[1.04] scale-[1.02]",
		overlayGradient: "from-black/20 via-black/10 to-[#070511]/82",
		ambientGlowClass: "from-fuchsia-400/20 via-sky-300/12 to-transparent",
		eqGradientClass: "from-fuchsia-400 via-pink-300 to-sky-300",
		particleColors: [
			"bg-pink-200",
			"bg-purple-200",
			"bg-sky-200",
			"bg-white"
		],
		accentHex: "#D946EF"
	},
	{
		id: "meadow_bunny",
		name: "Meadow Bunny",
		subtitle: "Golden bunny with butterfly & petals",
		imageUrl: "/assets/party-backgrounds/meadow_bunny.webp",
		fallbackGradient: "from-[#2A2014] via-[#1C1414] to-[#0B080A]",
		imageClass: "brightness-[0.86] contrast-[1.04] scale-[1.02]",
		overlayGradient: "from-black/20 via-black/10 to-[#0B080A]/82",
		ambientGlowClass: "from-amber-300/20 via-pink-400/12 to-transparent",
		eqGradientClass: "from-amber-400 via-pink-400 to-fuchsia-300",
		particleColors: [
			"bg-amber-200",
			"bg-pink-300",
			"bg-yellow-200",
			"bg-white"
		],
		accentHex: "#F59E0B"
	},
	{
		id: "blossom_bunnies",
		name: "Blossom Bunnies",
		subtitle: "Cute pair under soft pink sakura sky",
		imageUrl: "/assets/party-backgrounds/blossom_bunnies.webp",
		fallbackGradient: "from-[#2A1424] via-[#1B0E1D] to-[#0A050D]",
		imageClass: "brightness-[0.86] contrast-[1.04] scale-[1.02]",
		overlayGradient: "from-black/20 via-black/10 to-[#09040C]/82",
		ambientGlowClass: "from-pink-400/20 via-rose-300/12 to-transparent",
		eqGradientClass: "from-pink-500 via-rose-300 to-purple-300",
		particleColors: [
			"bg-pink-200",
			"bg-rose-200",
			"bg-white",
			"bg-fuchsia-200"
		],
		accentHex: "#F472B6"
	},
	{
		id: "azure_wing",
		name: "Azure Wing",
		subtitle: "Blue morpho butterfly on white blossom",
		imageUrl: "/assets/party-backgrounds/azure_wing.webp",
		fallbackGradient: "from-[#0D213B] via-[#0B172A] to-[#050A14]",
		imageClass: "brightness-[0.88] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/18 via-transparent to-[#050914]/82",
		ambientGlowClass: "from-sky-400/22 via-blue-500/12 to-transparent",
		eqGradientClass: "from-blue-500 via-sky-400 to-cyan-200",
		particleColors: [
			"bg-sky-300",
			"bg-blue-300",
			"bg-cyan-200",
			"bg-white"
		],
		accentHex: "#0EA5E9"
	},
	{
		id: "sweet_tea",
		name: "Sweet Tea",
		subtitle: "Pastel teacup with floating pink heart",
		imageUrl: "/assets/party-backgrounds/sweet_tea.webp",
		fallbackGradient: "from-[#221A30] via-[#171224] to-[#090710]",
		imageClass: "brightness-[0.85] contrast-[1.04] scale-[1.02]",
		overlayGradient: "from-black/22 via-black/10 to-[#08060F]/82",
		ambientGlowClass: "from-pink-400/20 via-violet-400/12 to-transparent",
		eqGradientClass: "from-pink-400 via-purple-400 to-indigo-300",
		particleColors: [
			"bg-pink-200",
			"bg-purple-200",
			"bg-violet-200",
			"bg-white"
		],
		accentHex: "#C084FC"
	},
	{
		id: "sunset_roar",
		name: "Sunset Roar",
		subtitle: "Majestic roaring lion at fiery sunset peak",
		imageUrl: "/assets/party-backgrounds/sunset_roar.webp",
		fallbackGradient: "from-[#3B180E] via-[#1E0C0A] to-[#090405]",
		imageClass: "brightness-[0.88] contrast-[1.06] scale-[1.02]",
		overlayGradient: "from-black/18 via-transparent to-[#090405]/82",
		ambientGlowClass: "from-orange-500/22 via-amber-400/12 to-transparent",
		eqGradientClass: "from-orange-500 via-amber-400 to-yellow-300",
		particleColors: [
			"bg-orange-300",
			"bg-amber-200",
			"bg-red-300",
			"bg-yellow-200"
		],
		accentHex: "#F97316"
	},
	{
		id: "galaxy_unicorn",
		name: "Galaxy Unicorn",
		subtitle: "Glowing nebula unicorn in cosmic stardust",
		imageUrl: "/assets/party-backgrounds/galaxy_unicorn.webp",
		fallbackGradient: "from-[#1D1142] via-[#190D33] to-[#080414]",
		imageClass: "brightness-[0.90] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/15 via-transparent to-[#070312]/80",
		ambientGlowClass: "from-fuchsia-500/22 via-cyan-400/14 to-transparent",
		eqGradientClass: "from-fuchsia-400 via-purple-400 to-cyan-300",
		particleColors: [
			"bg-fuchsia-300",
			"bg-cyan-200",
			"bg-violet-300",
			"bg-white"
		],
		accentHex: "#E879F9"
	},
	{
		id: "crimson_muscle",
		name: "Crimson Muscle",
		subtitle: "Classic red muscle car under autumn maples",
		imageUrl: "/assets/party-backgrounds/crimson_muscle.webp",
		fallbackGradient: "from-[#360E0E] via-[#1C0A0C] to-[#080405]",
		imageClass: "brightness-[0.88] contrast-[1.06] scale-[1.02]",
		overlayGradient: "from-black/20 via-transparent to-[#070405]/84",
		ambientGlowClass: "from-red-500/22 via-orange-500/12 to-transparent",
		eqGradientClass: "from-red-500 via-rose-500 to-orange-400",
		particleColors: [
			"bg-red-300",
			"bg-orange-300",
			"bg-rose-200",
			"bg-amber-200"
		],
		accentHex: "#EF4444"
	},
	{
		id: "cheetah_drift",
		name: "Cheetah Drift",
		subtitle: "Wild cheetah racing sports coupe in dust",
		imageUrl: "/assets/party-backgrounds/cheetah_drift.webp",
		fallbackGradient: "from-[#301E0C] via-[#1A1109] to-[#090604]",
		imageClass: "brightness-[0.86] contrast-[1.06] scale-[1.02]",
		overlayGradient: "from-black/22 via-black/10 to-[#080503]/84",
		ambientGlowClass: "from-amber-500/22 via-orange-400/12 to-transparent",
		eqGradientClass: "from-amber-500 via-orange-400 to-yellow-300",
		particleColors: [
			"bg-amber-300",
			"bg-orange-300",
			"bg-yellow-200",
			"bg-white"
		],
		accentHex: "#F59E0B"
	},
	{
		id: "sunset_stallion",
		name: "Sunset Stallion",
		subtitle: "Wild stallion running through golden surf",
		imageUrl: "/assets/party-backgrounds/sunset_stallion.webp",
		fallbackGradient: "from-[#341E12] via-[#1B1210] to-[#090607]",
		imageClass: "brightness-[0.86] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/20 via-black/10 to-[#080506]/82",
		ambientGlowClass: "from-amber-400/22 via-orange-300/12 to-transparent",
		eqGradientClass: "from-amber-400 via-orange-300 to-sky-200",
		particleColors: [
			"bg-amber-200",
			"bg-orange-200",
			"bg-sky-100",
			"bg-white"
		],
		accentHex: "#FB923C"
	},
	{
		id: "emerald_jaguar",
		name: "Emerald Jaguar",
		subtitle: "Stealth panther prowling emerald bamboo pool",
		imageUrl: "/assets/party-backgrounds/emerald_jaguar.webp",
		fallbackGradient: "from-[#0B2914] via-[#07180D] to-[#030A05]",
		imageClass: "brightness-[0.90] contrast-[1.06] scale-[1.02]",
		overlayGradient: "from-black/16 via-transparent to-[#030905]/82",
		ambientGlowClass: "from-emerald-500/22 via-lime-400/12 to-transparent",
		eqGradientClass: "from-emerald-500 via-green-400 to-lime-300",
		particleColors: [
			"bg-emerald-300",
			"bg-lime-300",
			"bg-green-200",
			"bg-white"
		],
		accentHex: "#22C55E"
	},
	{
		id: "golden_stag",
		name: "Golden Stag",
		subtitle: "Shimmering gold deer in midnight stardust",
		imageUrl: "/assets/party-backgrounds/golden_stag.webp",
		fallbackGradient: "from-[#241B0A] via-[#121118] to-[#05060C]",
		imageClass: "brightness-[0.90] contrast-[1.06] scale-[1.03]",
		overlayGradient: "from-black/18 via-transparent to-[#05050B]/82",
		ambientGlowClass: "from-amber-400/22 via-yellow-300/12 to-transparent",
		eqGradientClass: "from-amber-400 via-yellow-300 to-amber-200",
		particleColors: [
			"bg-amber-200",
			"bg-yellow-200",
			"bg-orange-200",
			"bg-white"
		],
		accentHex: "#EAB308"
	},
	{
		id: "crimson_petal",
		name: "Crimson Petal",
		subtitle: "Red flower umbrella at golden ocean sunset",
		imageUrl: "/assets/party-backgrounds/crimson_petal.webp",
		fallbackGradient: "from-[#36111B] via-[#1D0B14] to-[#090408]",
		imageClass: "brightness-[0.88] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/18 via-transparent to-[#090408]/82",
		ambientGlowClass: "from-rose-500/22 via-amber-400/12 to-transparent",
		eqGradientClass: "from-red-500 via-rose-400 to-amber-300",
		particleColors: [
			"bg-rose-300",
			"bg-red-300",
			"bg-amber-200",
			"bg-pink-200"
		],
		accentHex: "#F43F5E"
	},
	{
		id: "royal_taj",
		name: "Royal Taj",
		subtitle: "Glowing crimson palace mirrored at dusk",
		imageUrl: "/assets/party-backgrounds/royal_taj.webp",
		fallbackGradient: "from-[#0C2636] via-[#121628] to-[#060710]",
		imageClass: "brightness-[0.90] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/16 via-transparent to-[#050710]/82",
		ambientGlowClass: "from-cyan-400/20 via-orange-400/14 to-transparent",
		eqGradientClass: "from-cyan-400 via-orange-400 to-rose-400",
		particleColors: [
			"bg-cyan-200",
			"bg-orange-300",
			"bg-amber-200",
			"bg-sky-200"
		],
		accentHex: "#06B6D4"
	},
	{
		id: "clockwork_shore",
		name: "Clockwork Shore",
		subtitle: "Mystic jewel butterflies at crimson sunset",
		imageUrl: "/assets/party-backgrounds/clockwork_shore.webp",
		fallbackGradient: "from-[#30141B] via-[#1B0F1A] to-[#09050B]",
		imageClass: "brightness-[0.88] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/18 via-transparent to-[#08050A]/82",
		ambientGlowClass: "from-orange-400/20 via-teal-400/12 to-transparent",
		eqGradientClass: "from-orange-400 via-rose-400 to-teal-300",
		particleColors: [
			"bg-orange-200",
			"bg-teal-300",
			"bg-rose-200",
			"bg-amber-200"
		],
		accentHex: "#F97316"
	},
	{
		id: "wild_cheetah",
		name: "Wild Cheetah",
		subtitle: "Sprinting cheetah on dark teal storm backdrop",
		imageUrl: "/assets/party-backgrounds/wild_cheetah.webp",
		fallbackGradient: "from-[#0D2530] via-[#101820] to-[#06090D]",
		imageClass: "brightness-[0.88] contrast-[1.06] scale-[1.02]",
		overlayGradient: "from-black/18 via-transparent to-[#06090D]/82",
		ambientGlowClass: "from-amber-400/22 via-teal-400/12 to-transparent",
		eqGradientClass: "from-amber-400 via-orange-300 to-teal-300",
		particleColors: [
			"bg-amber-300",
			"bg-orange-200",
			"bg-teal-200",
			"bg-white"
		],
		accentHex: "#F59E0B"
	},
	{
		id: "golden_mustang",
		name: "Golden Mustang",
		subtitle: "Noble brown stallion under amber storm sky",
		imageUrl: "/assets/party-backgrounds/golden_mustang.webp",
		fallbackGradient: "from-[#2D1C12] via-[#19110E] to-[#080605]",
		imageClass: "brightness-[0.86] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/20 via-black/10 to-[#080605]/82",
		ambientGlowClass: "from-amber-500/20 via-orange-400/12 to-transparent",
		eqGradientClass: "from-amber-500 via-yellow-400 to-orange-300",
		particleColors: [
			"bg-amber-200",
			"bg-orange-200",
			"bg-yellow-200",
			"bg-white"
		],
		accentHex: "#D97706"
	},
	{
		id: "lotus_magic",
		name: "Lotus Magic",
		subtitle: "Glowing twilight lotus & mystic butterflies",
		imageUrl: "/assets/party-backgrounds/lotus_magic.webp",
		fallbackGradient: "from-[#181B36] via-[#141026] to-[#060511]",
		imageClass: "brightness-[0.90] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/16 via-transparent to-[#060510]/82",
		ambientGlowClass: "from-amber-400/22 via-cyan-400/12 to-transparent",
		eqGradientClass: "from-amber-400 via-pink-400 to-cyan-300",
		particleColors: [
			"bg-amber-200",
			"bg-cyan-200",
			"bg-pink-200",
			"bg-yellow-200"
		],
		accentHex: "#FBBF24"
	},
	{
		id: "amber_butterflies",
		name: "Amber Butterflies",
		subtitle: "Glowing golden wings in twilight wildflowers",
		imageUrl: "/assets/party-backgrounds/amber_butterflies.webp",
		fallbackGradient: "from-[#0E1E2B] via-[#131420] to-[#06080E]",
		imageClass: "brightness-[0.90] contrast-[1.06] scale-[1.02]",
		overlayGradient: "from-black/16 via-transparent to-[#06080E]/82",
		ambientGlowClass: "from-amber-400/22 via-sky-400/12 to-transparent",
		eqGradientClass: "from-amber-400 via-orange-400 to-sky-300",
		particleColors: [
			"bg-amber-300",
			"bg-orange-200",
			"bg-sky-200",
			"bg-yellow-200"
		],
		accentHex: "#F59E0B"
	},
	{
		id: "violet_wave",
		name: "Violet Wave",
		subtitle: "Golden sunset crest & deep purple tide",
		imageUrl: "/assets/party-backgrounds/violet_wave.webp",
		fallbackGradient: "from-[#28153E] via-[#180E30] to-[#080514]",
		imageClass: "brightness-[0.88] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/18 via-transparent to-[#080514]/82",
		ambientGlowClass: "from-violet-500/22 via-orange-400/12 to-transparent",
		eqGradientClass: "from-violet-400 via-purple-400 to-amber-300",
		particleColors: [
			"bg-violet-300",
			"bg-amber-200",
			"bg-purple-300",
			"bg-white"
		],
		accentHex: "#8B5CF6"
	},
	{
		id: "sparkle_beach",
		name: "Sparkle Beach",
		subtitle: "Glittering pink sand trail to turquoise sea",
		imageUrl: "/assets/party-backgrounds/sparkle_beach.webp",
		fallbackGradient: "from-[#182936] via-[#1F1729] to-[#090711]",
		imageClass: "brightness-[0.84] contrast-[1.04] scale-[1.02]",
		overlayGradient: "from-black/22 via-black/12 to-[#090710]/84",
		ambientGlowClass: "from-pink-400/20 via-cyan-300/14 to-transparent",
		eqGradientClass: "from-pink-400 via-rose-300 to-cyan-300",
		particleColors: [
			"bg-pink-200",
			"bg-cyan-200",
			"bg-rose-200",
			"bg-white"
		],
		accentHex: "#EC4899"
	},
	{
		id: "prism_lion",
		name: "Prism Lion",
		subtitle: "Geometric crystal lion on mountain summit",
		imageUrl: "/assets/party-backgrounds/prism_lion.webp",
		fallbackGradient: "from-[#17283D] via-[#1B1829] to-[#080812]",
		imageClass: "brightness-[0.86] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/22 via-black/10 to-[#080812]/84",
		ambientGlowClass: "from-amber-400/20 via-sky-400/14 to-transparent",
		eqGradientClass: "from-amber-400 via-sky-400 to-purple-400",
		particleColors: [
			"bg-amber-200",
			"bg-sky-200",
			"bg-purple-200",
			"bg-white"
		],
		accentHex: "#38BDF8"
	},
	{
		id: "aurora_unicorn",
		name: "Aurora Unicorn",
		subtitle: "Starlight unicorn beneath violet aurora sky",
		imageUrl: "/assets/party-backgrounds/aurora_unicorn.webp",
		fallbackGradient: "from-[#281345] via-[#1A0D30] to-[#090414]",
		imageClass: "brightness-[0.88] contrast-[1.05] scale-[1.02]",
		overlayGradient: "from-black/18 via-transparent to-[#080412]/82",
		ambientGlowClass: "from-purple-500/22 via-emerald-300/12 to-transparent",
		eqGradientClass: "from-purple-400 via-pink-400 to-emerald-300",
		particleColors: [
			"bg-purple-200",
			"bg-pink-200",
			"bg-emerald-200",
			"bg-white"
		],
		accentHex: "#A855F7"
	},
	{
		id: "lilac_fairy",
		name: "Lilac Fairy",
		subtitle: "Pastel unicorn & lavender fairy dream",
		imageUrl: "/assets/party-backgrounds/lilac_fairy.webp",
		fallbackGradient: "from-[#2A1B3D] via-[#1C122B] to-[#0A0614]",
		imageClass: "brightness-[0.82] contrast-[1.04] scale-[1.02]",
		overlayGradient: "from-black/24 via-black/12 to-[#090612]/84",
		ambientGlowClass: "from-purple-400/20 via-pink-300/14 to-transparent",
		eqGradientClass: "from-purple-400 via-fuchsia-300 to-pink-300",
		particleColors: [
			"bg-purple-200",
			"bg-pink-200",
			"bg-violet-200",
			"bg-white"
		],
		accentHex: "#C084FC"
	},
	{
		id: "moonlight_teddy",
		name: "Moonlight Teddy",
		subtitle: "Cozy plush bear under twilight crescent moon",
		imageUrl: "/assets/party-backgrounds/moonlight_teddy.webp",
		fallbackGradient: "from-[#2F1B2E] via-[#1C1124] to-[#0A0611]",
		imageClass: "brightness-[0.84] contrast-[1.04] scale-[1.02]",
		overlayGradient: "from-black/22 via-black/10 to-[#090610]/84",
		ambientGlowClass: "from-pink-400/20 via-amber-300/12 to-transparent",
		eqGradientClass: "from-pink-400 via-purple-300 to-amber-200",
		particleColors: [
			"bg-pink-200",
			"bg-amber-200",
			"bg-purple-200",
			"bg-white"
		],
		accentHex: "#F472B6"
	},
	{
		id: "bubble_bears",
		name: "Bubble Bears",
		subtitle: "Sweet bear couple in glowing blue bubbles",
		imageUrl: "/assets/party-backgrounds/bubble_bears.webp",
		fallbackGradient: "from-[#102B42] via-[#101C33] to-[#060B17]",
		imageClass: "brightness-[0.84] contrast-[1.04] scale-[1.02]",
		overlayGradient: "from-black/24 via-black/12 to-[#060B16]/84",
		ambientGlowClass: "from-sky-400/22 via-pink-300/14 to-transparent",
		eqGradientClass: "from-sky-400 via-cyan-300 to-pink-300",
		particleColors: [
			"bg-sky-200",
			"bg-pink-200",
			"bg-cyan-200",
			"bg-white"
		],
		accentHex: "#38BDF8"
	},
	{
		id: "mint_kittens",
		name: "Mint Kittens",
		subtitle: "Three fluffy white kittens on mint teal",
		imageUrl: "/assets/party-backgrounds/mint_kittens.webp",
		fallbackGradient: "from-[#123032] via-[#0E1E24] to-[#060D11]",
		imageClass: "brightness-[0.83] contrast-[1.04] scale-[1.02]",
		overlayGradient: "from-black/24 via-black/12 to-[#060D11]/84",
		ambientGlowClass: "from-teal-300/20 via-cyan-300/12 to-transparent",
		eqGradientClass: "from-teal-300 via-cyan-300 to-emerald-200",
		particleColors: [
			"bg-teal-200",
			"bg-cyan-200",
			"bg-pink-200",
			"bg-white"
		],
		accentHex: "#2DD4BF"
	},
	{
		id: "daisy_kitten",
		name: "Daisy Kitten",
		subtitle: "Soft white kitten with pink bow & daisy",
		imageUrl: "/assets/party-backgrounds/daisy_kitten.webp",
		fallbackGradient: "from-[#16302B] via-[#101E20] to-[#060C0E]",
		imageClass: "brightness-[0.83] contrast-[1.04] scale-[1.02]",
		overlayGradient: "from-black/24 via-black/12 to-[#060C0E]/84",
		ambientGlowClass: "from-emerald-300/20 via-pink-300/12 to-transparent",
		eqGradientClass: "from-emerald-300 via-teal-300 to-pink-300",
		particleColors: [
			"bg-emerald-200",
			"bg-pink-200",
			"bg-yellow-200",
			"bg-white"
		],
		accentHex: "#34D399"
	}
];
var VALID_PARTY_BACKGROUND_THEMES = new Set(PARTY_BACKGROUND_CATALOG.map((item) => item.id));
function isValidPartyBackgroundTheme(value) {
	return typeof value === "string" && VALID_PARTY_BACKGROUND_THEMES.has(value);
}
var FLOATING_PARTICLES = [
	{
		top: "16%",
		left: "12%",
		size: "w-1 h-1",
		dur: "4.4s"
	},
	{
		top: "24%",
		left: "84%",
		size: "w-1.5 h-1.5",
		dur: "5.4s"
	},
	{
		top: "38%",
		left: "9%",
		size: "w-1 h-1",
		dur: "3.9s"
	},
	{
		top: "44%",
		left: "91%",
		size: "w-1.5 h-1.5",
		dur: "6.2s"
	},
	{
		top: "58%",
		left: "16%",
		size: "w-1 h-1",
		dur: "4.8s"
	},
	{
		top: "67%",
		left: "82%",
		size: "w-1 h-1",
		dur: "5.6s"
	}
];
var PartyRoomAtmosphere = ({ isMusicPlaying = true, theme = DEFAULT_PARTY_BACKGROUND_THEME, customBackgroundUrl }) => {
	const [customImageError, setCustomImageError] = (0, import_react.useState)(false);
	const [themeImageError, setThemeImageError] = (0, import_react.useState)(false);
	const { tier: networkTier } = useSmartNetworkMode();
	const isLightMode = networkTier === "weak_4g" || networkTier === "very_weak" || networkTier === "offline";
	const activeConfig = PARTY_BACKGROUND_CATALOG.find((item) => item.id === theme) || PARTY_BACKGROUND_CATALOG[0];
	const trimmedCustomUrl = typeof customBackgroundUrl === "string" ? customBackgroundUrl.trim() : "";
	const isCustomActive = Boolean(trimmedCustomUrl) && !customImageError;
	const resolvedImageSrc = isCustomActive ? trimmedCustomUrl : activeConfig.imageUrl;
	(0, import_react.useEffect)(() => {
		setCustomImageError(false);
	}, [trimmedCustomUrl]);
	(0, import_react.useEffect)(() => {
		setThemeImageError(false);
	}, [theme, activeConfig.imageUrl]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-keep-dark": "true",
		className: "absolute inset-0 pointer-events-none overflow-hidden z-0 select-none bg-[#070311]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute inset-0 bg-gradient-to-b ${activeConfig.fallbackGradient} transition-colors duration-700` }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 overflow-hidden",
				children: [
					resolvedImageSrc && !(isCustomActive ? customImageError : themeImageError) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: resolvedImageSrc,
						alt: isCustomActive ? "Custom Party Room Background" : activeConfig.name,
						decoding: "async",
						fetchPriority: "high",
						referrerPolicy: "no-referrer",
						onError: () => {
							if (isCustomActive) setCustomImageError(true);
							else setThemeImageError(true);
						},
						className: `absolute inset-0 w-full h-full object-cover transition-all duration-700 ${isCustomActive ? "brightness-[0.88] contrast-[1.04]" : activeConfig.imageClass}`
					}, `${isCustomActive ? "custom" : activeConfig.id}-${resolvedImageSrc.slice(0, 80)}`),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute inset-0 bg-gradient-to-b ${isCustomActive ? "from-black/35 via-black/15 to-black/80" : activeConfig.overlayGradient} transition-all duration-700` }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/70 via-black/25 to-transparent" })
				]
			}),
			!isLightMode && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-72 bg-gradient-to-b ${activeConfig.ambientGlowClass} blur-3xl opacity-75 transition-all duration-700` }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute top-14 left-1/2 -translate-x-1/2 w-64 h-14 flex items-end justify-between px-6 opacity-25",
				children: [
					24,
					45,
					68,
					92,
					54,
					78,
					36,
					85,
					96,
					62,
					48,
					88,
					70,
					52,
					34,
					65,
					82,
					40
				].map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `w-1 rounded-full bg-gradient-to-t ${activeConfig.eqGradientClass}`,
					style: {
						height: isMusicPlaying ? `${h}%` : "18%",
						animation: isMusicPlaying && !isLightMode ? `bounce ${.65 + i % 5 * .15}s infinite alternate ease-in-out` : "none",
						animationDelay: `${(i * .08).toFixed(2)}s`
					}
				}, i))
			}),
			!isLightMode && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0",
				children: FLOATING_PARTICLES.map((pt, i) => {
					const colorClass = activeConfig.particleColors[i % activeConfig.particleColors.length];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `absolute rounded-full ${pt.size} ${colorClass} shadow-[0_0_8px_currentColor] animate-float-heart opacity-55`,
						style: {
							top: pt.top,
							left: pt.left,
							animationDuration: pt.dur,
							animationDelay: `${i * .45}s`
						}
					}, i);
				})
			})
		]
	});
};
// src/components/home/DiscoveryCards.tsx
/**
* Resolves the exact real-time Live Card mode from live backend stream state:
* - 'pk'   ONLY when two hosts are connected AND an official PK match is active
* - '1v1'  when two hosts are joined together BEFORE PK starts (or after PK ends while still paired)
* - 'solo' when a single host is streaming alone
*/
function resolveLiveStreamMode(stream) {
	const candidateSecond = stream.coHost || stream.pkOpponent || null;
	const secondHost = Boolean(candidateSecond && (candidateSecond.id || candidateSecond.displayName) && candidateSecond.id !== stream.host?.id) ? candidateSecond : null;
	if (!secondHost) return {
		mode: "solo",
		secondHost: null
	};
	const explicitNotStarted = stream.isPkMatchActive === false || stream.pkStatus === "idle" || stream.pkStatus === "waiting" || stream.pkStatus === "connected" || stream.pkStatus === "ended" || stream.liveMode === "1v1";
	if (stream.isPkMatchActive === true || stream.pkStatus === "active" || stream.liveMode === "pk" && !explicitNotStarted || stream.isPK === true && !explicitNotStarted) return {
		mode: "pk",
		secondHost
	};
	return {
		mode: "1v1",
		secondHost
	};
}
/**
* Extracts real-time seated users from a Party Room's seat array.
* Strictly includes ONLY actual users currently sitting on seats (never listeners or fake entries).
*/
function getSeatedOccupants(room) {
	const seats = Array.isArray(room.seats) ? room.seats : [];
	const seenIds = /* @__PURE__ */ new Set();
	const seated = [];
	for (const seat of seats) {
		const u = seat?.user;
		if (!u || !u.id && !u.displayName) continue;
		const key = u.id || `${u.displayName}_${seat.seatIndex}`;
		if (seenIds.has(key)) continue;
		seenIds.add(key);
		seated.push(u);
	}
	return seated;
}
function getPartySeatCapacity(room) {
	const seatArrayLen = Array.isArray(room.seats) ? room.seats.length : 0;
	if (seatArrayLen > 0) return seatArrayLen;
	if (room.level === 4) return 16;
	if (room.level === 3) return 12;
	if (room.level === 2) return 8;
	return 4;
}
function getPartyCardBackground(room) {
	const cover = typeof room.coverImageUrl === "string" ? room.coverImageUrl.trim() : "";
	const customBg = typeof room.customBackgroundUrl === "string" ? room.customBackgroundUrl.trim() : "";
	const themeConfig = PARTY_BACKGROUND_CATALOG.find((bg) => bg.id === room.backgroundTheme) || PARTY_BACKGROUND_CATALOG.find((bg) => bg.id === "moon_express");
	const hostAvatar = room.host?.avatar || "";
	if (cover && cover !== hostAvatar) return getHdImageUrl(cover, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png";
	if (customBg) return getHdImageUrl(customBg, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png";
	if (themeConfig?.imageUrl) return themeConfig.imageUrl;
	if (cover) return getHdImageUrl(cover, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png";
	return getThumbnailImageUrl(hostAvatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png";
}
function formatCompactCount(count) {
	const safe = Math.max(0, Math.floor(Number(count) || 0));
	if (safe >= 1e6) return `${(safe / 1e6).toFixed(1)}M`;
	if (safe >= 1e4) return `${(safe / 1e3).toFixed(1)}k`;
	return safe.toLocaleString();
}
function handleCardImageError(e) {
	const img = e.currentTarget;
	if (img.dataset.fallbackApplied === "1") return;
	img.dataset.fallbackApplied = "1";
	img.src = DEFAULT_AVATAR_URL;
}
var VipOrSvipBadge = ({ user }) => {
	if (!user) return null;
	const rawSvip = Number(user.svipTier ?? 0);
	const rawVip = Number(user.vipTier ?? 0);
	if (rawSvip > 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center gap-0.5 px-1.5 py-[1px] rounded bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-amber-950 text-[8.5px] font-black tracking-tight shadow-sm shrink-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-2.5 h-2.5 fill-amber-950" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["SVIP ", rawSvip] })]
	});
	if (rawVip >= 9) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center gap-0.5 px-1.5 py-[1px] rounded bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-400 text-amber-950 text-[8.5px] font-black tracking-tight shadow-sm shrink-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-2.5 h-2.5 fill-amber-950" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["SVIP ", rawVip] })]
	});
	if (rawVip > 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-flex items-center gap-0.5 px-1.5 py-[1px] rounded bg-amber-500/25 border border-amber-400/50 text-amber-200 text-[8.5px] font-black tracking-tight shrink-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["VIP ", rawVip] })
	});
	return null;
};
var FeaturedRankTag = ({ rank }) => {
	if (!rank) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: `inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[8.5px] font-black uppercase tracking-wider shadow ${rank === 1 ? "bg-gradient-to-r from-amber-400 to-yellow-500 text-amber-950" : "bg-gradient-to-r from-[#EC4899] to-[#7928CA] text-white"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["#", rank] })]
	});
};
/**
* Unified Live Streaming Card that automatically adapts in real time between:
* A. SOLO LIVE
* B. 1 VS 1 LIVE (Not Started)
* C. PK LIVE (Match Started)
*/
var LiveDiscoveryCard = ({ stream, featuredRank, onSelect }) => {
	const { mode, secondHost } = resolveLiveStreamMode(stream);
	const viewerCount = Math.max(0, Number(stream.viewerCount) || 0);
	const isClosing = stream.isHostPresent === false;
	const borderClasses = mode === "pk" ? "border-[#EC4899]/70 hover:border-[#F43F5E] shadow-[0_8px_24px_rgba(236,72,153,0.18)]" : mode === "1v1" ? "border-cyan-400/55 hover:border-cyan-300 shadow-[0_8px_24px_rgba(6,182,212,0.14)]" : featuredRank === 1 ? "border-amber-400/75 hover:border-amber-300 shadow-[0_8px_24px_rgba(245,158,11,0.16)]" : featuredRank === 2 ? "border-[#EC4899]/65 hover:border-[#EC4899] shadow-[0_8px_24px_rgba(236,72,153,0.14)]" : "border-[#A855F7]/25 hover:border-[#A855F7]/60 shadow-lg shadow-black/40";
	const handleClick = () => onSelect(stream);
	if ((mode === "1v1" || mode === "pk") && secondHost) {
		const isPk = mode === "pk";
		const host1Img = getThumbnailImageUrl(stream.coverImageUrl || stream.thumbnail || stream.host.avatar, DEFAULT_AVATAR_URL);
		const host2Img = getThumbnailImageUrl(secondHost.avatar, DEFAULT_AVATAR_URL);
		const leftScore = Math.max(0, Number(stream.pkLeftScore) || 0);
		const totalScore = leftScore + Math.max(0, Number(stream.pkRightScore) || 0);
		const leftPct = totalScore > 0 ? Math.min(88, Math.max(12, Math.round(leftScore / totalScore * 100))) : 50;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: handleClick,
			className: `group relative w-full text-left rounded-2xl overflow-hidden bg-[#140D29] border cursor-pointer active:scale-[0.985] hover:-translate-y-0.5 transition-all duration-200 ${borderClasses}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative aspect-[4/5] w-full overflow-hidden bg-[#181032]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute inset-0 grid grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative h-full w-full overflow-hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: host1Img,
								alt: stream.host.displayName,
								loading: "lazy",
								decoding: "async",
								referrerPolicy: "no-referrer",
								onError: handleCardImageError,
								className: "w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute inset-0 ${isPk ? "bg-gradient-to-br from-rose-500/20 via-transparent to-black/35" : "bg-gradient-to-br from-cyan-500/15 via-transparent to-black/30"}` })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative h-full w-full overflow-hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: host2Img,
								alt: secondHost.displayName,
								loading: "lazy",
								decoding: "async",
								referrerPolicy: "no-referrer",
								onError: handleCardImageError,
								className: "w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute inset-0 ${isPk ? "bg-gradient-to-bl from-indigo-500/25 via-transparent to-black/35" : "bg-gradient-to-bl from-purple-500/20 via-transparent to-black/30"}` })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] z-10 ${isPk ? "bg-gradient-to-b from-amber-300 via-[#EC4899] to-indigo-400 shadow-[0_0_12px_rgba(236,72,153,0.9)]" : "bg-gradient-to-b from-cyan-300/90 via-white/80 to-purple-400/90 shadow-[0_0_10px_rgba(34,211,238,0.7)]"}` }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute top-[43%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none",
						children: isPk ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex items-center justify-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -inset-1.5 rounded-full bg-gradient-to-r from-rose-500 via-amber-400 to-indigo-500 blur-md opacity-75" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative px-2.5 py-1 rounded-xl bg-gradient-to-r from-[#F43F5E] via-[#EC4899] to-[#7C3AED] border border-amber-300/80 shadow-xl flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-3 h-3 text-amber-200 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-black italic tracking-wider text-white drop-shadow",
									children: "PK"
								})]
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex items-center justify-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -inset-1 rounded-full bg-cyan-400/35 blur-sm" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "relative w-8 h-8 rounded-full bg-[#0E0920]/90 border-2 border-cyan-300/90 shadow-lg flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10.5px] font-black italic tracking-tight bg-gradient-to-r from-cyan-300 to-purple-300 bg-clip-text text-transparent",
									children: "VS"
								})
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/75 via-black/30 to-transparent pointer-events-none" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080512] via-[#080512]/85 to-transparent pointer-events-none" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute top-2 left-2 right-2 z-20 flex items-center justify-between gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 min-w-0",
							children: [isPk ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 text-white text-[9.5px] font-black tracking-wider uppercase shadow-md border border-white/20",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-amber-300 animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PK" })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#0E172E]/85 backdrop-blur-md text-cyan-200 text-[9.5px] font-black tracking-wider uppercase border border-cyan-400/50 shadow-md",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1 VS 1" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturedRankTag, { rank: featuredRank })]
						}), isClosing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "px-1.5 py-0.5 rounded-md bg-rose-600/90 text-white text-[9px] font-extrabold animate-pulse shrink-0",
							children: "Closing"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/65 backdrop-blur-md border border-white/12 text-white text-[10px] font-bold tabular-nums shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-2.5 h-2.5 text-zinc-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatCompactCount(viewerCount) })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute bottom-2 left-2 right-2 z-20 flex flex-col gap-1.5",
						children: [isPk && totalScore > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-full h-1.5 rounded-full bg-indigo-500/80 overflow-hidden flex border border-white/15",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full bg-gradient-to-r from-rose-500 to-pink-400 transition-all duration-300",
								style: { width: `${leftPct}%` }
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-end justify-between gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1 mb-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
										level: stream.host.level ?? 0,
										size: "xs",
										className: "shrink-0"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipOrSvipBadge, { user: stream.host })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11.5px] font-extrabold text-white truncate leading-tight drop-shadow",
									children: stream.host.displayName
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 max-w-[44%] text-right flex flex-col items-end",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center justify-end gap-1 mb-0.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
										level: secondHost.level ?? 0,
										size: "xs",
										className: "shrink-0"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-end gap-1 max-w-full",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-semibold text-zinc-200 truncate leading-tight drop-shadow",
										children: secondHost.displayName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: safeImageSrc(secondHost.avatar, DEFAULT_AVATAR_URL),
										alt: secondHost.displayName,
										referrerPolicy: "no-referrer",
										onError: handleCardImageError,
										className: `w-4 h-4 rounded-full object-cover shrink-0 border ${isPk ? "border-indigo-400" : "border-cyan-300"}`
									})]
								})]
							})]
						})]
					})
				]
			})
		});
	}
	const soloImage = getThumbnailImageUrl(stream.coverImageUrl || stream.thumbnail || stream.host.avatar, DEFAULT_AVATAR_URL);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick: handleClick,
		className: `group relative w-full text-left rounded-2xl overflow-hidden bg-[#140D29] border cursor-pointer active:scale-[0.985] hover:-translate-y-0.5 transition-all duration-200 ${borderClasses}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative aspect-[4/5] w-full overflow-hidden bg-[#1D1339]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: soloImage,
					alt: stream.host.displayName,
					loading: "lazy",
					decoding: "async",
					referrerPolicy: "no-referrer",
					onError: handleCardImageError,
					className: "w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/70 via-black/25 to-transparent pointer-events-none" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080512] via-[#080512]/80 to-transparent pointer-events-none" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute top-2 left-2 right-2 z-10 flex items-center justify-between gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-rose-600/95 text-white text-[9px] font-black tracking-wider uppercase shadow-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-white animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "LIVE" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-flex items-center px-1.5 py-0.5 rounded-md bg-black/65 backdrop-blur-md border border-white/15 text-zinc-100 text-[8.5px] font-extrabold tracking-wider uppercase",
								children: "SOLO"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturedRankTag, { rank: featuredRank })
						]
					}), isClosing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "px-1.5 py-0.5 rounded-md bg-rose-600/90 text-white text-[9px] font-extrabold animate-pulse shrink-0",
						children: "Closing"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/65 backdrop-blur-md border border-white/12 text-white text-[10px] font-bold tabular-nums shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-2.5 h-2.5 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatCompactCount(viewerCount) })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute bottom-2 left-2 right-2 z-10 flex flex-col gap-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 flex-wrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
								level: stream.host.level ?? 0,
								size: "xs",
								className: "shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipOrSvipBadge, { user: stream.host })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: getThumbnailImageUrl(stream.host.avatar, DEFAULT_AVATAR_URL, 96),
									alt: stream.host.displayName,
									loading: "lazy",
									decoding: "async",
									referrerPolicy: "no-referrer",
									onError: handleCardImageError,
									className: "w-5 h-5 rounded-full object-cover border border-rose-400/80 shrink-0"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11.5px] font-extrabold text-white truncate drop-shadow",
									children: stream.host.displayName
								}),
								stream.countryFlag && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] shrink-0",
									children: stream.countryFlag
								})
							]
						}),
						stream.title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10.5px] font-medium text-zinc-200/95 line-clamp-1 leading-tight drop-shadow",
							children: stream.title
						})
					]
				})
			]
		})
	});
};
/**
* Party Room Discovery Card:
* - Room cover/background (or host avatar fallback)
* - Clear PARTY label + prominent live viewer count (separate from occupied seats)
* - Host name, Level, VIP/SVIP badge
* - Bottom Seat Occupants Preview displaying actual circular DPs of currently seated users
*   (adapts cleanly for 1-4, 5-8, 9-16 seated users with +N overflow indicator)
*/
var PartyDiscoveryCard = ({ room, featuredRank, onSelect }) => {
	const viewerCount = Math.max(0, Number(room.activeViewers) || 0);
	const seatedUsers = getSeatedOccupants(room);
	const seatedCount = seatedUsers.length;
	const seatCapacity = getPartySeatCapacity(room);
	const isClosing = room.isHostPresent === false;
	const cardBackground = getPartyCardBackground(room);
	const maxVisibleDps = seatedCount <= 4 ? 4 : 5;
	const visibleSeatedUsers = seatedUsers.slice(0, maxVisibleDps);
	const overflowCount = Math.max(0, seatedCount - visibleSeatedUsers.length);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick: () => onSelect(room),
		className: `group relative w-full text-left rounded-2xl overflow-hidden bg-[#150D2D] border cursor-pointer active:scale-[0.985] hover:-translate-y-0.5 transition-all duration-200 ${featuredRank === 1 ? "border-amber-400/75 hover:border-amber-300 shadow-[0_8px_24px_rgba(245,158,11,0.16)]" : featuredRank === 2 ? "border-[#C084FC]/70 hover:border-[#E879F9] shadow-[0_8px_24px_rgba(168,85,247,0.18)]" : "border-[#A855F7]/30 hover:border-[#C084FC]/70 shadow-lg shadow-black/40"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative aspect-[4/5] w-full overflow-hidden bg-[#1E133D]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: cardBackground,
					alt: room.title,
					loading: "lazy",
					decoding: "async",
					referrerPolicy: "no-referrer",
					onError: handleCardImageError,
					className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/75 via-black/30 to-transparent pointer-events-none" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#090514] via-[#090514]/88 to-transparent pointer-events-none" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute top-2 left-2 right-2 z-10 flex items-center justify-between gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-[9px] font-black tracking-wider uppercase shadow-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-2.5 h-2.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PARTY" })]
							}),
							room.isPrivate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-flex items-center justify-center w-4.5 h-4.5 rounded-md bg-amber-500/85 text-amber-950 shadow-sm shrink-0",
								title: "Private Party Room",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-2.5 h-2.5 stroke-[2.5]" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturedRankTag, { rank: featuredRank })
						]
					}), isClosing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "px-1.5 py-0.5 rounded-md bg-rose-600/90 text-white text-[9px] font-extrabold animate-pulse shrink-0",
						children: "Closing"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/65 backdrop-blur-md border border-white/12 text-white text-[10px] font-bold tabular-nums shrink-0",
						title: "Live Viewers",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-2.5 h-2.5 text-[#E879F9]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatCompactCount(viewerCount) })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute bottom-2 left-2 right-2 z-10 flex flex-col gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1 flex-wrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadgeIcon, {
									level: room.host?.level ?? 0,
									size: "xs",
									className: "shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipOrSvipBadge, { user: room.host })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: getThumbnailImageUrl(room.host?.avatar, DEFAULT_AVATAR_URL, 96),
										alt: room.host?.displayName || "Host",
										loading: "lazy",
										decoding: "async",
										referrerPolicy: "no-referrer",
										onError: handleCardImageError,
										className: "w-5 h-5 rounded-full object-cover border border-[#C084FC] shrink-0"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11.5px] font-extrabold text-white truncate drop-shadow",
										children: room.host?.displayName || "Party Host"
									}),
									room.countryFlag && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] shrink-0",
										children: room.countryFlag
									})
								]
							}),
							room.title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10.5px] font-medium text-zinc-200/95 line-clamp-1 leading-tight drop-shadow",
								children: room.title
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-1.5 border-t border-white/10 flex items-center justify-between gap-1.5",
						children: [seatedCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center min-w-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `flex items-center ${seatedCount <= 4 ? "gap-1" : "-space-x-1.5"}`,
								children: [visibleSeatedUsers.map((occupant, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: getThumbnailImageUrl(occupant.avatar, DEFAULT_AVATAR_URL, 80),
									alt: occupant.displayName || "Seated user",
									title: occupant.displayName,
									loading: "lazy",
									decoding: "async",
									referrerPolicy: "no-referrer",
									onError: handleCardImageError,
									className: "w-6 h-6 rounded-full object-cover border-[1.5px] border-[#120A24] ring-1 ring-[#C084FC]/50 bg-[#231542] shrink-0"
								}, occupant.id || `${occupant.displayName}_${idx}`)), overflowCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "w-6 h-6 rounded-full bg-gradient-to-tr from-[#7928CA] to-[#EC4899] border-[1.5px] border-[#120A24] text-[9px] font-black text-white flex items-center justify-center shrink-0 tabular-nums shadow",
									children: ["+", overflowCount]
								})]
							})
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 text-[9.5px] font-semibold text-zinc-300/85",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-2.5 h-2.5 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open Stage" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[9px] font-bold text-[#D8B4FE] tabular-nums shrink-0",
							children: [
								seatedCount,
								"/",
								seatCapacity
							]
						})]
					})]
				})
			]
		})
	});
};
// src/components/party/PartyPrivatePasswordModal.tsx
var PartyPrivatePasswordModal = ({ room, onVerified, onClose }) => {
	const [password, setPassword] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const handleSubmit = async (e) => {
		e.preventDefault();
		const trimmed = password.trim();
		if (!trimmed) {
			setError("Please enter the room password.");
			return;
		}
		setSubmitting(true);
		setError(null);
		try {
			const result = await verifyPartyRoomPassword(room.id, trimmed);
			if (!result.success) {
				setError(result.error || "Incorrect password. Please try again.");
				setSubmitting(false);
				return;
			}
			onVerified(room);
		} catch (err) {
			setError(err?.message || "Unable to verify room password right now.");
			setSubmitting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[130] bg-black/75 backdrop-blur-md flex items-center justify-center p-4",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-sm rounded-3xl bg-[#150c2b] border border-purple-400/30 shadow-2xl overflow-hidden",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-5 pt-5 pb-4 border-b border-white/10 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500/25 to-purple-600/30 border border-amber-400/35 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-5 h-5 text-amber-300" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-black text-white",
							children: "Private Party Room"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-white/60 truncate",
							children: room.title || "Private Room"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-white/75",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "p-5 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 p-2.5 rounded-2xl bg-white/5 border border-white/10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: safeImageSrc(room.host?.avatar, DEFAULT_AVATAR_URL),
							alt: room.host?.displayName || "Host",
							className: "w-9 h-9 rounded-full object-cover border border-amber-400/40"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-bold text-white truncate",
								children: ["Host: ", room.host?.displayName || "Host"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-white/55",
								children: "Enter the password shared by the host to join."
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[11px] font-bold text-white/70 mb-1.5",
							children: "Room Password"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: showPassword ? "text" : "password",
								value: password,
								onChange: (e) => {
									setPassword(e.target.value);
									if (error) setError(null);
								},
								placeholder: "Enter room password...",
								autoFocus: true,
								maxLength: 32,
								className: "w-full pl-3.5 pr-11 py-3 rounded-xl bg-black/40 border border-white/15 focus:border-amber-400/60 focus:outline-none text-sm text-white placeholder-white/35"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowPassword((prev) => !prev),
								className: "absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-white/55 hover:text-white",
								"aria-label": showPassword ? "Hide password" : "Show password",
								children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" })
							})]
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs font-semibold text-rose-400",
							children: error
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							className: "flex-1 py-2.5 rounded-xl bg-white/8 hover:bg-white/12 text-white/80 text-xs font-bold transition-colors",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: submitting || !password.trim(),
							className: "flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-fuchsia-600 hover:brightness-110 disabled:opacity-45 text-white text-xs font-black flex items-center justify-center gap-1.5 shadow-lg transition-all",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4" }), submitting ? "Verifying..." : "Unlock & Join"]
						})]
					})
				]
			})]
		})
	});
};
// src/screens/HomeScreen.tsx
var HomeScreen = () => {
	const { liveStreams, partyRooms, openLiveStream, openPartyRoom, currentUser, firebaseUser, loginWithFirebaseGoogle, setCurrentScreen, dailyCheckInState, setShowDailyCheckInModal, friendStories, myStories, addMyStory, toggleLikeStory, reactToStory, markStorySeen, openLeaderboard, followingUserIds, adminModerationState, setActiveFeatureRestrictionModal } = useApp();
	const [activeCategory, setActiveCategory] = (0, import_react.useState)("All");
	const [selectedTag, setSelectedTag] = (0, import_react.useState)("All");
	const [broadcastQuery, setBroadcastQuery] = (0, import_react.useState)("");
	const [showGoLiveModal, setShowGoLiveModal] = (0, import_react.useState)(false);
	const [pendingPrivateRoom, setPendingPrivateRoom] = (0, import_react.useState)(null);
	const [customRoomTitle, setCustomRoomTitle] = (0, import_react.useState)("Live on Alpha Mate! 💜 Drop in");
	const [goLiveAuthError, setGoLiveAuthError] = (0, import_react.useState)(null);
	const [isSigningInToLive, setIsSigningInToLive] = (0, import_react.useState)(false);
	const [viewingStoryFriend, setViewingStoryFriend] = (0, import_react.useState)(null);
	const [isViewingMyStory, setIsViewingMyStory] = (0, import_react.useState)(false);
	const [showCreateStoryModal, setShowCreateStoryModal] = (0, import_react.useState)(false);
	const tags = [
		"All",
		"Solo Live",
		"1v1 & PK",
		"Party",
		"Music",
		"Dancing",
		"Gaming",
		"Chat"
	];
	(0, import_react.useEffect)(() => {
		if (!dailyCheckInState.isClaimedToday) {
			if (!sessionStorage.getItem("alphamate_checkin_session_prompted")) {
				const timer = setTimeout(() => {
					setShowDailyCheckInModal(true);
					sessionStorage.setItem("alphamate_checkin_session_prompted", "true");
				}, 1100);
				return () => clearTimeout(timer);
			}
		}
	}, [dailyCheckInState.isClaimedToday, setShowDailyCheckInModal]);
	const activeLiveStreams = (0, import_react.useMemo)(() => {
		const now = Date.now();
		const seenIds = /* @__PURE__ */ new Set();
		const result = [];
		for (const stream of liveStreams) {
			if (!stream?.id || seenIds.has(stream.id)) continue;
			if (!stream.host?.id || stream.isActive === false) continue;
			if (isDiscoveryCardExpired(stream, 75e3, now)) continue;
			seenIds.add(stream.id);
			result.push(stream);
		}
		return result;
	}, [liveStreams]);
	const activePartyRooms = (0, import_react.useMemo)(() => {
		const now = Date.now();
		const seenIds = /* @__PURE__ */ new Set();
		const result = [];
		for (const room of partyRooms) {
			if (!room?.id || seenIds.has(room.id)) continue;
			if (!room.host?.id || room.isActive === false) continue;
			if (room.roomStatus === "ended") continue;
			if (isDiscoveryCardExpired(room, 9e4, now)) continue;
			seenIds.add(room.id);
			result.push(room);
		}
		return result;
	}, [partyRooms]);
	const discoveryItems = (0, import_react.useMemo)(() => {
		const q = broadcastQuery.trim().toLowerCase();
		const items = [];
		const includeLive = activeCategory !== "Party" && selectedTag !== "Party";
		const includeParty = activeCategory !== "Live" && selectedTag !== "Solo Live" && selectedTag !== "1v1 & PK";
		if (includeLive) for (const stream of activeLiveStreams) {
			if (activeCategory === "Following" && !followingUserIds.includes(stream.host.id)) continue;
			const { mode, secondHost } = resolveLiveStreamMode(stream);
			if (selectedTag === "Solo Live" && mode !== "solo") continue;
			if (selectedTag === "1v1 & PK" && mode !== "pk" && mode !== "1v1") continue;
			if (selectedTag !== "All" && selectedTag !== "Solo Live" && selectedTag !== "1v1 & PK" && stream.category !== selectedTag) continue;
			if (q) {
				if (!((stream.title || "").toLowerCase().includes(q) || (stream.host.displayName || "").toLowerCase().includes(q) || (stream.host.username || "").toLowerCase().includes(q) || (stream.host.uniqueId || "").toLowerCase().includes(q) || (secondHost?.displayName || "").toLowerCase().includes(q) || (stream.category || "").toLowerCase().includes(q) || mode.includes(q))) continue;
			}
			const viewerCount = Math.max(0, Number(stream.viewerCount) || 0);
			const modeBonus = mode === "pk" ? 120 : mode === "1v1" ? 60 : 0;
			const score = (stream.totalGiftCoins || 0) * 1.5 + viewerCount * 50 + modeBonus;
			items.push({
				kind: "live",
				key: `live:${stream.id}`,
				id: stream.id,
				stream,
				liveMode: mode,
				score,
				viewerCount
			});
		}
		if (includeParty) for (const room of activePartyRooms) {
			if (activeCategory === "Following" && !followingUserIds.includes(room.host.id)) continue;
			if (selectedTag !== "All" && selectedTag !== "Party") {
				const roomCat = (room.category || "").toLowerCase();
				const target = selectedTag.toLowerCase();
				if (!(target === "music" && (roomCat === "music" || roomCat === "singing")) && roomCat !== target) continue;
			}
			const seatedUsers = getSeatedOccupants(room);
			if (q) {
				const matchesSeated = seatedUsers.some((u) => (u.displayName || "").toLowerCase().includes(q));
				if (!((room.title || "").toLowerCase().includes(q) || (room.host.displayName || "").toLowerCase().includes(q) || (room.host.username || "").toLowerCase().includes(q) || (room.host.uniqueId || "").toLowerCase().includes(q) || (room.category || "").toLowerCase().includes(q) || "party".includes(q) || matchesSeated)) continue;
			}
			const viewerCount = Math.max(0, Number(room.activeViewers) || 0);
			const score = (room.totalGiftCoins || 0) * 1.5 + viewerCount * 50 + seatedUsers.length * 15;
			items.push({
				kind: "party",
				key: `party:${room.id}`,
				id: room.id,
				room,
				seatedCount: seatedUsers.length,
				score,
				viewerCount
			});
		}
		return items.sort((a, b) => {
			if (b.score !== a.score) return b.score - a.score;
			return b.viewerCount - a.viewerCount;
		});
	}, [
		activeLiveStreams,
		activePartyRooms,
		activeCategory,
		selectedTag,
		broadcastQuery,
		followingUserIds
	]);
	const showFeaturedSection = discoveryItems.length > 2 && !broadcastQuery.trim();
	const featuredItems = (0, import_react.useMemo)(() => showFeaturedSection ? discoveryItems.slice(0, 2) : [], [discoveryItems, showFeaturedSection]);
	const gridItems = (0, import_react.useMemo)(() => showFeaturedSection ? discoveryItems.slice(2) : discoveryItems, [discoveryItems, showFeaturedSection]);
	const liveCountInFeed = (0, import_react.useMemo)(() => discoveryItems.filter((item) => item.kind === "live").length, [discoveryItems]);
	const partyCountInFeed = (0, import_react.useMemo)(() => discoveryItems.filter((item) => item.kind === "party").length, [discoveryItems]);
	const handleSelectLiveStream = (0, import_react.useCallback)((stream) => {
		openLiveStream(stream);
	}, [openLiveStream]);
	const handleSelectPartyRoom = (0, import_react.useCallback)((room) => {
		const uid = auth.currentUser?.uid || currentUser.id;
		const isRoomOwner = Boolean(uid && room.host?.id === uid);
		if (room.isPrivate && !isRoomOwner) {
			if (!getPartyRoomAccessToken(room.id, room.passwordVersion)) {
				setPendingPrivateRoom(room);
				return;
			}
		}
		openPartyRoom(room);
	}, [currentUser.id, openPartyRoom]);
	const launchBroadcastWithUid = (uid) => {
		setGoLiveAuthError(null);
		setShowGoLiveModal(false);
		const existingMyStream = activeLiveStreams.find((s) => s.isActive !== false && s.host?.id === uid);
		if (existingMyStream) {
			openLiveStream(existingMyStream);
			return;
		}
		const myStream = {
			id: getCanonicalLiveStreamId(uid),
			title: customRoomTitle || "My Live Stream",
			host: {
				...currentUser,
				id: uid
			},
			viewerCount: 1,
			thumbnail: currentUser.avatar,
			category: "Chat",
			tag: "Broadcasting",
			isPK: false,
			liveMode: "solo",
			isPkMatchActive: false,
			pkStatus: "idle",
			durationMinutes: 0,
			isActive: false
		};
		openLiveStream(myStream);
	};
	const handleOpenGoLiveModal = () => {
		if (adminModerationState.isLiveRestricted && adminModerationState.liveRestriction) {
			setActiveFeatureRestrictionModal({
				scope: "live",
				detail: adminModerationState.liveRestriction
			});
			return;
		}
		setShowGoLiveModal(true);
	};
	const handleStartBroadcast = () => {
		if (adminModerationState.isLiveRestricted && adminModerationState.liveRestriction) {
			setShowGoLiveModal(false);
			setActiveFeatureRestrictionModal({
				scope: "live",
				detail: adminModerationState.liveRestriction
			});
			return;
		}
		const fbUser = auth.currentUser;
		if (!fbUser) {
			setGoLiveAuthError("Sign in with Google or your Alpha Mate email account first to broadcast live.");
			return;
		}
		launchBroadcastWithUid(fbUser.uid);
	};
	const handleGoogleSignInAndGoLive = async () => {
		setIsSigningInToLive(true);
		setGoLiveAuthError(null);
		const res = await loginWithFirebaseGoogle({ skipRedirect: true });
		setIsSigningInToLive(false);
		if (!res.success || !auth.currentUser) {
			setGoLiveAuthError(res.error || "Google sign-in did not complete. Please allow popups or sign in with Email.");
			return;
		}
		launchBroadcastWithUid(auth.currentUser.uid);
	};
	const handlePkArenaShortcut = () => {
		const activePkOr1v1 = activeLiveStreams.find((s) => {
			const { mode } = resolveLiveStreamMode(s);
			return mode === "pk" || mode === "1v1";
		});
		if (activePkOr1v1) {
			openLiveStream(activePkOr1v1);
			return;
		}
		setActiveCategory("Live");
		setSelectedTag("1v1 & PK");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative w-full h-full pb-24 bg-[#09070F] text-white overflow-y-auto overscroll-contain",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 pt-1 pb-1.5 flex flex-wrap items-center justify-between gap-2 bg-transparent",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-3.5 sm:gap-5",
					children: [
						"All",
						"Live",
						"Party",
						"Following"
					].map((cat) => {
						const isActive = activeCategory === cat;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setActiveCategory(cat);
								if (cat === "Party" && (selectedTag === "Solo Live" || selectedTag === "1v1 & PK")) setSelectedTag("All");
								else if (cat === "Live" && selectedTag === "Party") setSelectedTag("All");
							},
							className: `relative pb-2 text-xs sm:text-sm font-bold tracking-wide transition-colors cursor-pointer whitespace-nowrap ${isActive ? "text-white" : "text-zinc-400 hover:text-zinc-200"}`,
							children: [cat, isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-gradient-to-r from-[#7928CA] via-[#A855F7] to-[#EC4899] shadow-[0_0_8px_rgba(168,85,247,0.8)]" })]
						}, cat);
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 shrink-0 ml-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => openLeaderboard("global"),
						className: "flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 to-[#7928CA]/25 border border-amber-400/45 text-amber-300 text-[10.5px] sm:text-[11px] font-bold hover:brightness-110 active:scale-95 transition-all cursor-pointer whitespace-nowrap",
						title: "View Global & Weekly Leaderboard",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-3.5 h-3.5 text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Leaderboard" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handlePkArenaShortcut,
						className: "flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-gradient-to-r from-[#EC4899]/20 to-[#7928CA]/20 border border-[#EC4899]/40 text-[#EC4899] text-[10.5px] sm:text-[11px] font-bold hover:brightness-110 active:scale-95 transition-all cursor-pointer whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PK Arena" })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-4 pt-2.5 pb-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					onClick: () => setShowDailyCheckInModal(true),
					className: "relative w-full rounded-2xl p-[1px] bg-gradient-to-r from-amber-500/80 via-[#EC4899]/70 to-[#7928CA]/80 shadow-lg shadow-purple-900/30 cursor-pointer group active:scale-[0.99] transition-all",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full rounded-[15px] bg-gradient-to-r from-[#1D113A] via-[#1A0F33] to-[#140A28] px-3.5 py-2.5 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-400 via-amber-500 to-yellow-300 flex items-center justify-center text-amber-950 shadow-md group-hover:scale-105 transition-transform shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-5 h-5 fill-amber-900" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-black text-white",
										children: "Daily Check-In Rewards"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-1.5 py-0.2 rounded-full bg-amber-400/20 text-amber-300 text-[9px] font-bold border border-amber-400/30",
										children: [
											"Day",
											" ",
											dailyCheckInState.streak === 7 ? 1 : dailyCheckInState.isClaimedToday ? dailyCheckInState.streak : dailyCheckInState.streak + 1
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-zinc-300 block mt-0.5",
									children: !dailyCheckInState.isClaimedToday ? "Free Alpha Coins available to claim now!" : `Claimed for today (${dailyCheckInState.streak} Day streak 🔥) • Tap to view ladder`
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1.5 shrink-0",
							children: !dailyCheckInState.isClaimedToday ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "px-3 py-1 rounded-xl bg-gradient-to-r from-amber-400 to-[#EC4899] text-white font-black text-[11px] shadow-sm animate-pulse flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Claim" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3 h-3 text-yellow-200" })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "px-2.5 py-1 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold text-[10px] flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 stroke-[3]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Done" })]
							})
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoinSellerAgenciesCarousel, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-2 pb-2 px-4 border-b border-[#A855F7]/10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between mb-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-bold tracking-wider uppercase text-zinc-300",
							children: "Friends"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "px-1.5 py-0.2 rounded-full bg-[#EC4899]/20 text-[#EC4899] text-[9px] font-extrabold uppercase",
							children: "Stories"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[10px] text-[#C084FC] font-semibold",
						children: [
							friendStories.filter((f) => f.isLive).length,
							" Live •",
							" ",
							friendStories.filter((f) => f.hasStory).length + (myStories.length > 0 ? 1 : 0),
							" ",
							"Stories"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3.5 overflow-x-auto pb-1 scrollbar-none",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: () => {
							if (myStories.length > 0) setIsViewingMyStory(true);
							else setShowCreateStoryModal(true);
						},
						className: "flex flex-col items-center gap-1 shrink-0 cursor-pointer group",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `relative w-15 h-15 rounded-full p-[2px] transition-transform group-hover:scale-105 ${myStories.length > 0 ? "bg-gradient-to-tr from-[#EC4899] via-[#A855F7] to-[#06B6D4] ring-2 ring-[#EC4899]/40 shadow-md shadow-[#EC4899]/25 animate-spin-slow" : "bg-[#2A1F4D] border border-dashed border-[#A855F7]/40"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: getThumbnailImageUrl(currentUser.avatar, DEFAULT_AVATAR_URL, 160),
								alt: currentUser.displayName,
								decoding: "async",
								className: "w-full h-full rounded-full object-cover"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: (e) => {
									e.stopPropagation();
									setShowCreateStoryModal(true);
								},
								title: "Add Story",
								className: "absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-gradient-to-tr from-[#7928CA] to-[#EC4899] border-2 border-[#0D091F] flex items-center justify-center text-white shadow-md hover:scale-110 transition-transform cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3 h-3 stroke-[3]" })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[10px] font-bold text-white tracking-tight flex items-center gap-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "You" }), myStories.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-pink-500" })]
						})]
					}), friendStories.map((friend) => {
						const isLive = friend.isLive;
						const hasStory = friend.hasStory && friend.stories.length > 0;
						const isSeen = friend.isSeen;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => {
								if (isLive && friend.liveStreamId) {
									const matchedStream = activeLiveStreams.find((s) => s.id === friend.liveStreamId);
									if (matchedStream) {
										openLiveStream(matchedStream);
										return;
									}
								}
								if (hasStory) {
									markStorySeen(friend.id);
									setViewingStoryFriend(friend);
								} else if (isLive && activeLiveStreams.length > 0) openLiveStream(activeLiveStreams[0]);
							},
							className: "flex flex-col items-center gap-1 shrink-0 cursor-pointer group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `relative w-15 h-15 rounded-full p-[2px] transition-transform group-hover:scale-105 ${isLive ? "bg-gradient-to-tr from-[#EF4444] via-[#EC4899] to-[#8B5CF6] animate-pulse ring-2 ring-red-500/50" : hasStory ? isSeen ? "bg-zinc-700/60 ring-1 ring-zinc-600" : "bg-gradient-to-tr from-[#EC4899] via-[#A855F7] to-[#06B6D4] ring-2 ring-[#A855F7]/40 animate-spin-slow" : "bg-[#21183E]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: getThumbnailImageUrl(friend.user.avatar, DEFAULT_AVATAR_URL, 160),
									alt: friend.user.displayName,
									loading: "lazy",
									decoding: "async",
									className: "w-full h-full rounded-full object-cover"
								}), isLive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute -bottom-1 left-1/2 -translate-x-1/2 px-1.5 py-0.2 rounded-full bg-red-600 text-[8px] font-black tracking-widest text-white uppercase shadow-md animate-bounce",
									children: "LIVE"
								}) : hasStory && !isSeen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-[#06B6D4] to-[#A855F7] border border-[#0D091F] flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-white animate-ping" })
								}) : null]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-medium text-zinc-300 max-w-[62px] truncate text-center",
								children: friend.user.displayName.split(" ")[0]
							})]
						}, friend.id);
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-4 py-2.5 flex items-center gap-2 overflow-x-auto scrollbar-none",
				children: tags.map((tag) => {
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setSelectedTag(tag);
							if (tag === "Party") setActiveCategory("All");
							else if (tag === "Solo Live" || tag === "1v1 & PK") {
								if (activeCategory === "Party") setActiveCategory("All");
							}
						},
						className: `px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${selectedTag === tag ? "bg-gradient-to-r from-[#7928CA] to-[#A855F7] text-white shadow-md shadow-[#7928CA]/30" : "bg-[#181131] text-zinc-400 hover:text-white border border-[#A855F7]/15"}`,
						children: tag
					}, tag);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 py-1.5 space-y-4",
				children: [featuredItems.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[11px] font-black tracking-wider uppercase text-amber-300 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-3.5 h-3.5 text-amber-400 fill-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Top Live & Party" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] text-zinc-400 font-medium",
							children: "Real-Time Active Rooms"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4",
						children: featuredItems.map((item, idx) => {
							const rank = idx === 0 ? 1 : 2;
							if (item.kind === "live") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveDiscoveryCard, {
								stream: item.stream,
								featuredRank: rank,
								onSelect: handleSelectLiveStream
							}, item.key);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyDiscoveryCard, {
								room: item.room,
								featuredRank: rank,
								onSelect: handleSelectPartyRoom
							}, item.key);
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between mb-2 pt-0.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-bold tracking-wider uppercase text-zinc-400",
							children: activeCategory === "Live" ? "Active Live Streams" : activeCategory === "Party" ? "Active Party Rooms" : activeCategory === "Following" ? "Following Live & Party" : showFeaturedSection ? "More Live & Party" : "Live & Party Discovery"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] text-[#C084FC] font-semibold tabular-nums",
							children: liveCountInFeed > 0 && partyCountInFeed > 0 ? `${liveCountInFeed} Live • ${partyCountInFeed} Party` : `${discoveryItems.length} active`
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mb-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: broadcastQuery,
								onChange: (e) => setBroadcastQuery(e.target.value),
								placeholder: "Search live hosts, PK battles, or party rooms...",
								className: "w-full h-9 pl-9 pr-8 rounded-xl bg-[#150E2A] border border-[#A855F7]/20 focus:border-[#EC4899] text-xs text-white placeholder-zinc-500 focus:outline-none"
							}),
							broadcastQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setBroadcastQuery(""),
								"aria-label": "Clear discovery search",
								className: "absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-300 cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3 h-3" })
							})
						]
					}),
					discoveryItems.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-10 px-4 rounded-3xl bg-gradient-to-b from-[#170E2E]/80 to-[#0F0820]/90 border border-[#A855F7]/20 text-center flex flex-col items-center justify-center my-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-15 h-15 rounded-2xl bg-gradient-to-tr from-[#7928CA]/30 to-[#EC4899]/30 border border-[#A855F7]/30 flex items-center justify-center text-[#EC4899] mb-3 shadow-lg",
								children: activeCategory === "Party" || selectedTag === "Party" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-7 h-7 text-[#C084FC]" }) : selectedTag === "1v1 & PK" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-7 h-7 text-[#EC4899]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-7 h-7 text-[#EC4899]" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-bold text-white mb-1",
								children: broadcastQuery.trim() ? "No Matching Active Rooms" : selectedTag === "1v1 & PK" ? "No Active 1 VS 1 or PK Matches" : activeCategory === "Party" || selectedTag === "Party" ? "No Active Party Rooms Right Now" : activeCategory === "Following" ? "None of Your Followed Hosts Are Live" : "No Active Live or Party Rooms"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-400 max-w-xs mb-4 leading-relaxed",
								children: broadcastQuery.trim() ? "Try another host name, room title, or clear your filter to see all live rooms." : "Start a Solo Live broadcast or open a Voice Party Room and appear live on Alpha Mate immediately."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-center gap-2.5 flex-wrap",
								children: [
									broadcastQuery.trim() || selectedTag !== "All" || activeCategory !== "All" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setBroadcastQuery("");
											setSelectedTag("All");
											setActiveCategory("All");
										},
										className: "px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold transition-all cursor-pointer",
										children: "Show All Rooms"
									}) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handleOpenGoLiveModal,
										className: "px-4 py-2.5 rounded-full bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] text-white text-xs font-bold shadow-lg shadow-purple-600/30 hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Go Live" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setCurrentScreen("party"),
										className: "px-4 py-2.5 rounded-full bg-[#1C1238] hover:bg-[#24164A] border border-[#A855F7]/35 text-[#E9D5FF] text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-3.5 h-3.5 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Party Hub" })]
									})
								]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4",
						children: gridItems.map((item) => {
							if (item.kind === "live") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveDiscoveryCard, {
								stream: item.stream,
								onSelect: handleSelectLiveStream
							}, item.key);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyDiscoveryCard, {
								room: item.room,
								onSelect: handleSelectPartyRoom
							}, item.key);
						})
					})
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed bottom-[calc(4.75rem+var(--app-safe-bottom,0px))] right-4 sm:right-[max(1rem,calc(50%-185px))] z-30 pointer-events-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: handleOpenGoLiveModal,
					className: "group flex items-center gap-2 pl-3 pr-3.5 sm:pl-3.5 sm:pr-4 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] text-white font-bold text-xs shadow-xl shadow-[#7928CA]/60 hover:shadow-[#A855F7]/80 hover:scale-105 active:scale-95 transition-all cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-5.5 h-5.5 sm:w-6 sm:h-6 rounded-full bg-white/20 flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-3 h-3 sm:w-3.5 sm:h-3.5 animate-pulse" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tracking-wide uppercase text-[11px] sm:text-xs",
						children: "Go Live"
					})]
				})
			}),
			showGoLiveModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm rounded-3xl bg-[#171030] border border-[#A855F7]/30 p-6 shadow-2xl animate-scale-up",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between mb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-9 h-9 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] flex items-center justify-center text-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-5 h-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-bold text-white",
								children: "Start Live Stream"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-400",
								children: "Broadcast to Alpha Mate audience"
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setShowGoLiveModal(false),
							className: "text-zinc-400 hover:text-white text-sm cursor-pointer",
							children: "✕"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs text-zinc-300 font-semibold block mb-1.5",
								children: "Live Stream Title"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: customRoomTitle,
								onChange: (e) => setCustomRoomTitle(e.target.value),
								placeholder: "What's your stream about?",
								className: "w-full h-11 px-3.5 rounded-xl bg-[#0F0A20] border border-[#A855F7]/30 text-white placeholder-zinc-500 text-xs sm:text-sm focus:border-[#EC4899] focus:outline-none"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 rounded-xl bg-[#120B24] border border-[#A855F7]/15 flex items-center justify-between text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-zinc-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Camera & Microphone Ready" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-emerald-400 font-bold uppercase",
									children: "1080p HD"
								})]
							}),
							!(firebaseUser || auth.currentUser) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 rounded-xl bg-amber-500/10 border border-amber-400/35 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-amber-200 font-semibold leading-snug",
									children: goLiveAuthError || "Sign in with Google or Email to unlock Live Broadcasting."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: isSigningInToLive,
										onClick: handleGoogleSignInAndGoLive,
										className: "flex-1 h-9 rounded-lg bg-white text-zinc-900 text-[11px] font-bold hover:bg-zinc-100 disabled:opacity-60 cursor-pointer",
										children: isSigningInToLive ? "Signing in..." : "Google & Go Live"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setShowGoLiveModal(false);
											setGoLiveAuthError(null);
											setCurrentScreen("signin");
										},
										className: "h-9 px-3 rounded-lg bg-purple-600/30 border border-purple-400/40 text-purple-100 text-[11px] font-bold hover:bg-purple-600/50 cursor-pointer",
										children: "Email Sign In"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 pt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setGoLiveAuthError(null);
										setShowGoLiveModal(false);
									},
									className: "flex-1 h-12 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold hover:bg-zinc-700 cursor-pointer",
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleStartBroadcast,
									className: "flex-1 h-12 rounded-xl bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] text-white text-xs font-bold shadow-lg shadow-[#7928CA]/40 hover:opacity-95 cursor-pointer",
									children: "Go Live Now"
								})]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DailyCheckInModal, {}),
			(viewingStoryFriend || isViewingMyStory) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoryViewerModal, {
				friend: viewingStoryFriend,
				isMyStory: isViewingMyStory,
				currentUser,
				myStories,
				allFriends: friendStories,
				onClose: () => {
					setViewingStoryFriend(null);
					setIsViewingMyStory(false);
				},
				onOpenLiveStream: (streamId) => {
					const stream = activeLiveStreams.find((s) => s.id === streamId);
					if (stream) openLiveStream(stream);
				},
				onToggleLike: toggleLikeStory,
				onReact: reactToStory,
				onOpenCreateStory: () => setShowCreateStoryModal(true)
			}),
			showCreateStoryModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreateStoryModal, {
				currentUser,
				onClose: () => setShowCreateStoryModal(false),
				onSubmit: (newStory) => {
					addMyStory(newStory);
				}
			}),
			pendingPrivateRoom && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyPrivatePasswordModal, {
				room: pendingPrivateRoom,
				onVerified: (verifiedRoom) => {
					setPendingPrivateRoom(null);
					openPartyRoom(verifiedRoom);
				},
				onClose: () => setPendingPrivateRoom(null)
			})
		]
	});
};
// src/components/navigation/BottomNavigation.tsx
var BottomNavigation = () => {
	const { t } = useTranslation();
	const { activeTab, setActiveTab, conversations } = useApp();
	const totalUnreadMessages = conversations.reduce((sum, c) => sum + c.unreadCount, 0);
	const tabs = [
		{
			id: "home",
			label: t("nav.home"),
			icon: House
		},
		{
			id: "party",
			label: t("nav.party"),
			icon: Radio
		},
		{
			id: "moments",
			label: t("nav.moments"),
			icon: Clapperboard
		},
		{
			id: "store",
			label: t("nav.store"),
			icon: ShoppingBag
		},
		{
			id: "chat",
			label: t("nav.chat"),
			icon: MessageCircle
		},
		{
			id: "me",
			label: t("nav.me"),
			icon: User
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		role: "navigation",
		"aria-label": t("nav.mainNavigation"),
		className: "am-bottom-nav relative shrink-0 w-full z-40 pointer-events-auto bg-white/95 dark:bg-[#0B0617]/95 backdrop-blur-xl border-t border-[#7928CA]/15 dark:border-[#A855F7]/20 shadow-[0_-8px_24px_rgba(88,28,135,0.08)] dark:shadow-[0_-8px_30px_rgba(0,0,0,0.7)] transition-colors duration-200",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative h-15 sm:h-16 px-0.5 sm:px-1 grid grid-cols-6 items-center",
			children: tabs.map((tab) => {
				const isActive = activeTab === tab.id;
				const Icon = tab.icon;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setActiveTab(tab.id),
					className: "relative flex flex-col items-center justify-center h-full py-1 min-w-0 transition-all cursor-pointer group focus:outline-none",
					children: [
						isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 w-6 sm:w-8 h-[2.5px] rounded-full bg-gradient-to-r from-[#A855F7] via-[#EC4899] to-[#C084FC] shadow-[0_0_10px_#A855F7]" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex items-center justify-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `w-4.5 h-4.5 sm:w-5 sm:h-5 transition-transform duration-200 ${isActive ? "text-[#7928CA] dark:text-[#C084FC] stroke-[2.4] scale-110 drop-shadow-[0_0_8px_rgba(168,85,247,0.45)] dark:drop-shadow-[0_0_10px_rgba(168,85,247,0.7)]" : "text-[#6E628A] dark:text-zinc-400 group-hover:text-[#140D26] dark:group-hover:text-zinc-200 stroke-[1.8]"}` }), tab.id === "chat" && totalUnreadMessages > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute -top-1 -right-2 min-w-[14px] h-[14px] px-0.5 rounded-full bg-[#EC4899] text-[8px] font-black text-white flex items-center justify-center border border-white dark:border-[#0B0617]",
								children: totalUnreadMessages
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `text-[9px] sm:text-[10px] font-bold tracking-tight truncate max-w-full text-center mt-0.5 transition-colors ${isActive ? "text-[#140D26] dark:text-white dark:drop-shadow-[0_0_6px_rgba(168,85,247,0.5)]" : "text-[#6E628A] dark:text-zinc-400 group-hover:text-[#140D26] dark:group-hover:text-zinc-300"}`,
							children: tab.label
						})
					]
				}, tab.id);
			})
		})
	});
};
// src/services/keepScreenAwake.ts
var NativeKeepScreenOn = registerPlugin("KeepScreenOn");
/** Keeps the display awake while the user is in any Live Stream, PK Battle, or Party Room (host, guest, viewer, or audience). */
var KeepScreenAwakeController = class {
	constructor() {
		this.active = false;
		this.wakeLock = null;
		this.listenersAttached = false;
		this.requestInFlight = false;
		this.reacquireIfVisible = () => {
			if (this.active && (typeof document === "undefined" || document.visibilityState === "visible")) this.enable();
		};
	}
	attachListeners() {
		if (this.listenersAttached || typeof document === "undefined" || typeof window === "undefined") return;
		this.listenersAttached = true;
		document.addEventListener("visibilitychange", this.reacquireIfVisible);
		window.addEventListener("focus", this.reacquireIfVisible);
		window.addEventListener("pageshow", this.reacquireIfVisible);
		window.addEventListener("pointerdown", this.reacquireIfVisible, { passive: true });
		window.addEventListener("touchstart", this.reacquireIfVisible, { passive: true });
	}
	detachListeners() {
		if (!this.listenersAttached || typeof document === "undefined" || typeof window === "undefined") return;
		this.listenersAttached = false;
		document.removeEventListener("visibilitychange", this.reacquireIfVisible);
		window.removeEventListener("focus", this.reacquireIfVisible);
		window.removeEventListener("pageshow", this.reacquireIfVisible);
		window.removeEventListener("pointerdown", this.reacquireIfVisible);
		window.removeEventListener("touchstart", this.reacquireIfVisible);
	}
	async setActive(active) {
		const nextActive = Boolean(active);
		if (this.active === nextActive) {
			if (nextActive) await this.enable();
			return;
		}
		this.active = nextActive;
		if (nextActive) {
			this.attachListeners();
			await this.enable();
			return;
		}
		this.detachListeners();
		await this.disable();
	}
	async enable() {
		if (!this.active) return;
		if (Capacitor.isNativePlatform()) {
			try {
				await NativeKeepScreenOn.setEnabled({ enabled: true });
			} catch (error) {
				console.warn("[KeepScreenAwake] Native keep-screen-on request failed:", error);
			}
			return;
		}
		if (typeof navigator === "undefined") return;
		const wakeLockApi = navigator.wakeLock;
		if (!wakeLockApi) return;
		if (this.wakeLock && !this.wakeLock.released || this.requestInFlight) return;
		if (typeof document !== "undefined" && document.visibilityState !== "visible") return;
		this.requestInFlight = true;
		try {
			const sentinel = await wakeLockApi.request("screen");
			if (!this.active) {
				try {
					await sentinel.release();
				} catch {}
				return;
			}
			this.wakeLock = sentinel;
			sentinel.addEventListener?.("release", () => {
				if (this.wakeLock === sentinel) this.wakeLock = null;
				if (this.active && document.visibilityState === "visible") this.enable();
			});
		} catch {} finally {
			this.requestInFlight = false;
		}
	}
	async disable() {
		if (Capacitor.isNativePlatform()) try {
			await NativeKeepScreenOn.setEnabled({ enabled: false });
		} catch (error) {
			console.warn("[KeepScreenAwake] Native keep-screen-on release failed:", error);
		}
		if (this.wakeLock && !this.wakeLock.released) try {
			await this.wakeLock.release();
		} catch {}
		this.wakeLock = null;
	}
};
var keepScreenAwake = new KeepScreenAwakeController();
// src/services/deviceSecurityService.ts
var NativeDeviceSecurity = registerPlugin("DeviceSecurity");
var FUNCTION_URL = "https://us-central1-gen-lang-client-0468444352.cloudfunctions.net/recordDeviceSecurityActivity";
function webInstallationId() {
	const key = "alpha_mate_installation_id";
	let value = localStorage.getItem(key);
	if (!value) {
		value = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
		localStorage.setItem(key, value);
	}
	return value;
}
async function readDeviceInfo() {
	if (Capacitor.getPlatform() === "android") try {
		return await NativeDeviceSecurity.getDeviceInfo();
	} catch {}
	const ua = navigator.userAgent;
	const android = ua.match(/Android\s([\d.]+)/i)?.[1] || "";
	return {
		installationId: webInstallationId(),
		brand: "Unknown",
		manufacturer: "Unknown",
		model: /;\s*([^;)]+)\s+Build\//i.exec(ua)?.[1] || "Browser / Web device",
		device: "web",
		product: "web",
		androidVersion: android,
		androidApi: 0
	};
}
var watchId = null;
var heartbeatTimer = null;
var sending = false;
var lastSentAtMs = 0;
var lastGeoSentAtMs = 0;
var MIN_FOREGROUND_HEARTBEAT_MS = 12e4;
var MIN_RESUME_THROTTLE_MS = 35e3;
var MIN_GPS_REPORT_INTERVAL_MS = 12e4;
async function sendActivity(includeLocation, options) {
	if (sending) return;
	if (typeof navigator !== "undefined" && navigator.onLine === false) return;
	if (!options?.force && typeof document !== "undefined" && document.hidden) return;
	const now = Date.now();
	if (!options?.force && now - lastSentAtMs < MIN_RESUME_THROTTLE_MS) return;
	const user = auth.currentUser;
	if (!user) return;
	sending = true;
	try {
		const [device, token] = await Promise.all([readDeviceInfo(), user.getIdToken()]);
		let location = null;
		if (includeLocation && "geolocation" in navigator) location = await new Promise((resolve) => {
			navigator.geolocation.getCurrentPosition((pos) => resolve({
				latitude: pos.coords.latitude,
				longitude: pos.coords.longitude,
				accuracy: Math.round(pos.coords.accuracy)
			}), () => resolve(null), {
				enableHighAccuracy: false,
				timeout: 8e3,
				maximumAge: 6e4
			});
		});
		const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
		const timeoutId = controller ? setTimeout(() => controller.abort(), 8e3) : null;
		try {
			const response = await fetch(FUNCTION_URL, {
				method: "POST",
				headers: {
					Authorization: `Bearer ${token}`,
					"Content-Type": "application/json"
				},
				signal: controller?.signal,
				body: JSON.stringify({
					device,
					location,
					locationConsent: includeLocation,
					platform: Capacitor.getPlatform(),
					appVersion: "1.4.0",
					userAgent: navigator.userAgent.slice(0, 500)
				})
			});
			lastSentAtMs = Date.now();
			if (includeLocation) lastGeoSentAtMs = lastSentAtMs;
			if (response.status === 403) {
				const body = await response.json().catch(() => ({}));
				if (body?.banned) {
					await auth.signOut();
					window.dispatchEvent(new CustomEvent("alpha-mate-security-blocked", { detail: { message: body.message || "This account or device is restricted." } }));
				}
			}
		} finally {
			if (timeoutId) clearTimeout(timeoutId);
		}
	} catch (error) {
		console.warn("Device security sync failed", error);
	} finally {
		sending = false;
	}
}
/** Starts foreground device/IP heartbeats. GPS is requested only with explicit consent. */
async function startDeviceSecurityMonitoring() {
	stopDeviceSecurityMonitoring();
	if (!auth.currentUser) return;
	let locationConsent = false;
	try {
		locationConsent = localStorage.getItem("alpha_mate_location_consent") === "granted";
		if (!locationConsent && "geolocation" in navigator) locationConsent = await new Promise((resolve) => {
			navigator.geolocation.getCurrentPosition(() => {
				localStorage.setItem("alpha_mate_location_consent", "granted");
				resolve(true);
			}, () => resolve(false), {
				enableHighAccuracy: false,
				timeout: 8e3,
				maximumAge: 6e4
			});
		});
	} catch {
		locationConsent = false;
	}
	await sendActivity(locationConsent, { force: true });
	if (locationConsent && "geolocation" in navigator) watchId = navigator.geolocation.watchPosition(() => {
		if (typeof document !== "undefined" && document.hidden) return;
		if (Date.now() - lastGeoSentAtMs < MIN_GPS_REPORT_INTERVAL_MS) return;
		sendActivity(true);
	}, () => {}, {
		enableHighAccuracy: false,
		maximumAge: 6e4,
		timeout: 2e4
	});
	heartbeatTimer = setInterval(() => {
		if (typeof document !== "undefined" && document.hidden) return;
		if (typeof navigator !== "undefined" && navigator.onLine === false) return;
		sendActivity(locationConsent);
	}, MIN_FOREGROUND_HEARTBEAT_MS);
	document.addEventListener("visibilitychange", onVisibility);
}
function onVisibility() {
	if (document.visibilityState === "visible") sendActivity(localStorage.getItem("alpha_mate_location_consent") === "granted");
}
function stopDeviceSecurityMonitoring() {
	if (watchId !== null && "geolocation" in navigator) navigator.geolocation.clearWatch(watchId);
	watchId = null;
	if (heartbeatTimer) clearInterval(heartbeatTimer);
	heartbeatTimer = null;
	document.removeEventListener("visibilitychange", onVisibility);
}
// src/services/deviceDimensions.ts
var SystemInsets = registerPlugin("SystemInsets");
/**
* Synchronizes stable viewport dimensions (`--app-viewport-height`, `--app-viewport-width`),
* system-bar safe-area insets, and live soft-keyboard inset (`--app-keyboard-inset`)
* across Native Android (API 24–36+), iOS, PWA, and Web browsers.
*
* CRITICAL DESIGN:
* - `--app-viewport-height` stays STABLE at full screen height when the soft keyboard opens so
*   top navigation bars, profile headers, party seats, and live video layouts NEVER collapse or shift.
* - `--app-keyboard-inset` tracks ONLY the exact soft keyboard height above the bottom bar so ONLY
*   the active comment/chat/search input container glides neatly above the keyboard with zero blank gap.
*/
function initDeviceDimensions() {
	if (typeof window === "undefined" || typeof document === "undefined") return () => {};
	const root = document.documentElement;
	const isNative = Capacitor.isNativePlatform();
	const platform = Capacitor.getPlatform();
	const isNativeAndroid = isNative && platform === "android";
	root.classList.toggle("am-native-app", isNative);
	root.classList.toggle("am-android", platform === "android");
	root.classList.toggle("am-ios", platform === "ios");
	let baselineHeight = Math.round(window.innerHeight || 0);
	let lastWidth = Math.round(window.innerWidth || 0);
	let nativeKeyboardActive = false;
	const applyKeyboardInset = (heightPx) => {
		const safePx = Math.max(0, Math.round(heightPx || 0));
		const isOpen = safePx >= 80;
		root.style.setProperty("--app-keyboard-inset", isOpen ? `${safePx}px` : "0px");
		root.classList.toggle("am-keyboard-open", isOpen);
	};
	const syncViewportDimensions = () => {
		const currentWidth = Math.round(window.innerWidth || 0);
		const currentInnerHeight = Math.round(window.innerHeight || 0);
		const vv = window.visualViewport;
		if (Math.abs(currentWidth - lastWidth) > 40) {
			lastWidth = currentWidth;
			baselineHeight = currentInnerHeight;
		} else if (currentInnerHeight > baselineHeight) baselineHeight = currentInnerHeight;
		const stableHeight = isNativeAndroid ? currentInnerHeight || baselineHeight : Math.max(baselineHeight, currentInnerHeight);
		if (stableHeight > 0) root.style.setProperty("--app-viewport-height", `${stableHeight}px`);
		if (currentWidth > 0) root.style.setProperty("--app-viewport-width", `${currentWidth}px`);
		if (!nativeKeyboardActive && vv) {
			const vvHeight = Math.round(vv.height + (vv.offsetTop || 0));
			const keyboardDelta = Math.max(0, stableHeight - vvHeight);
			applyKeyboardInset(keyboardDelta >= 110 ? keyboardDelta : 0);
		}
	};
	applyKeyboardInset(0);
	syncViewportDimensions();
	const handleNativeKeyboardEvent = (evt) => {
		const detail = evt?.detail;
		if (detail && typeof detail.height === "number") {
			nativeKeyboardActive = true;
			applyKeyboardInset(detail.height);
		}
	};
	window.addEventListener("alphamate:keyboard", handleNativeKeyboardEvent);
	let pluginListenerHandle = null;
	const syncNativeInsets = async () => {
		if (!isNativeAndroid) return;
		try {
			if (Capacitor.isPluginAvailable("SystemInsets")) {
				const insets = await SystemInsets.getInsets();
				if (insets?.appliedNatively) {
					root.classList.add("am-native-insets");
					root.style.setProperty("--app-native-top-dp", `${insets.top || 0}px`);
					root.style.setProperty("--app-native-bottom-dp", `${insets.bottom || 0}px`);
					if (typeof insets.imeHeight === "number") {
						nativeKeyboardActive = true;
						applyKeyboardInset(insets.imeHeight);
					}
				}
				if (!pluginListenerHandle && typeof SystemInsets.addListener === "function") pluginListenerHandle = await SystemInsets.addListener("keyboardHeightChange", (ev) => {
					nativeKeyboardActive = true;
					applyKeyboardInset(ev?.height || 0);
				});
				if (insets?.appliedNatively) return;
			}
		} catch {}
		root.classList.remove("am-native-insets");
		root.style.setProperty("--app-safe-top", "max(env(safe-area-inset-top, 0px), 28px)");
		root.style.setProperty("--app-safe-bottom", "max(env(safe-area-inset-bottom, 0px), 12px)");
	};
	syncNativeInsets();
	const delayedRecheck = window.setTimeout(() => {
		syncViewportDimensions();
		syncNativeInsets();
	}, 350);
	const handleResize = () => {
		syncViewportDimensions();
		if (isNativeAndroid) syncNativeInsets();
	};
	const handleFocusOut = () => {
		window.setTimeout(() => {
			const active = document.activeElement;
			if (!(active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement || active instanceof HTMLElement && active.isContentEditable) && !nativeKeyboardActive) applyKeyboardInset(0);
		}, 180);
	};
	window.addEventListener("resize", handleResize, { passive: true });
	window.addEventListener("orientationchange", handleResize, { passive: true });
	window.visualViewport?.addEventListener("resize", syncViewportDimensions, { passive: true });
	window.visualViewport?.addEventListener("scroll", syncViewportDimensions, { passive: true });
	document.addEventListener("focusout", handleFocusOut, { passive: true });
	return () => {
		window.clearTimeout(delayedRecheck);
		window.removeEventListener("alphamate:keyboard", handleNativeKeyboardEvent);
		window.removeEventListener("resize", handleResize);
		window.removeEventListener("orientationchange", handleResize);
		window.visualViewport?.removeEventListener("resize", syncViewportDimensions);
		window.visualViewport?.removeEventListener("scroll", syncViewportDimensions);
		document.removeEventListener("focusout", handleFocusOut);
		if (pluginListenerHandle) pluginListenerHandle.remove().catch(() => {});
	};
}
// src/services/deviceResourceCache.ts
var FEATURE_PACK_CACHE_NAME = "alphamate-feature-packs-v1";
var FEATURE_PACK_VERSION_KEY = "alphamate_feature_pack_installed_v1";
var CORE_FEATURE_PACK_ASSETS = [
	"/icons/icon-192.png",
	"/icons/icon-512.png",
	"/manifest.webmanifest"
];
var featurePackInstallPromise = null;
/**
* Requests durable on-device storage and silently installs core static feature pack assets
* into Cache Storage once per app version so Party Rooms, Live Streams, and Gifts open smoothly.
*/
async function installAppFeaturePacksInBackground() {
	if (typeof window === "undefined") return;
	if (featurePackInstallPromise) return featurePackInstallPromise;
	featurePackInstallPromise = (async () => {
		try {
			if (navigator.storage && typeof navigator.storage.persist === "function") await navigator.storage.persist().catch(() => {});
			try {
				if (window.localStorage.getItem(FEATURE_PACK_VERSION_KEY) === "1") return;
			} catch {}
			if ("caches" in window) {
				const cache = await window.caches.open(FEATURE_PACK_CACHE_NAME);
				await Promise.allSettled(CORE_FEATURE_PACK_ASSETS.map(async (assetUrl) => {
					if (await cache.match(assetUrl)) return;
					const res = await fetch(assetUrl, { cache: "force-cache" });
					if (res.ok) await cache.put(assetUrl, res);
				}));
			}
			try {
				window.localStorage.setItem(FEATURE_PACK_VERSION_KEY, "1");
			} catch {}
		} catch {} finally {
			featurePackInstallPromise = null;
		}
	})();
	return featurePackInstallPromise;
}
// src/hooks/usePartyGiftAudioPreloader.ts
var VIDEO_GIFT_FORMATS = /* @__PURE__ */ new Set([
	"webm",
	"mp4",
	"mov"
]);
var lastCompletedSignature = null;
var inflightPreloadSignature = null;
var inflightPreloadPromise = null;
function buildCatalogSignature(gifts) {
	if (!gifts.length) return "default";
	return gifts.map((g) => {
		const adv = g.advancedConfig;
		const mediaKey = adv ? adv.optimizedFileUrl || adv.animationUrl || adv.originalFileUrl || "" : "";
		return `${g.id}:${g.audioAssetPath || ""}:${mediaKey}`;
	}).sort().join("|");
}
/**
* Global Party Room Gift Audio Preloading Hook.
*
* Eagerly unlocks the Web Audio API graph and decodes all gift animation SFX,
* combo/VIP sound cues, and cached/catalog video gift audio tracks into Web Audio
* `AudioBuffer`s as soon as the user enters a Party Room, ensuring zero-latency
* synchronized playback across all room participants without disturbing Agora Voice.
*/
function usePartyGiftAudioPreloader({ roomId, gifts = [], enabled = true, maxUncachedVideoTracks = 8 }) {
	const [status, setStatus] = (0, import_react.useState)("idle");
	const [loadedCount, setLoadedCount] = (0, import_react.useState)(0);
	const [totalCount, setTotalCount] = (0, import_react.useState)(0);
	const [decodedBufferCount, setDecodedBufferCount] = (0, import_react.useState)(() => audioManager.getBufferStats().decodedCount);
	const [isAudioUnlocked, setIsAudioUnlocked] = (0, import_react.useState)(false);
	const giftsRef = (0, import_react.useRef)(gifts);
	giftsRef.current = gifts;
	const catalogSignature = (0, import_react.useMemo)(() => buildCatalogSignature(gifts), [gifts]);
	const abortControllerRef = (0, import_react.useRef)(null);
	const runEagerPreload = (0, import_react.useCallback)(async (force = false) => {
		if (!enabled || !roomId) return;
		const unlocked = await audioManager.unlock();
		setIsAudioUnlocked(unlocked);
		const signature = `${catalogSignature}`;
		if (!force && lastCompletedSignature === signature) {
			setDecodedBufferCount(audioManager.getBufferStats().decodedCount);
			setStatus("ready");
			return;
		}
		if (!force && inflightPreloadPromise && inflightPreloadSignature === signature) {
			setStatus("preloading");
			await inflightPreloadPromise;
			setDecodedBufferCount(audioManager.getBufferStats().decodedCount);
			setStatus("ready");
			return;
		}
		if (abortControllerRef.current) abortControllerRef.current.abort();
		const controller = new AbortController();
		abortControllerRef.current = controller;
		const { signal } = controller;
		setStatus("preloading");
		const task = (async () => {
			try {
				virtualGiftDatabase.syncAudioManagerMappings();
				await hydrateGiftMediaCacheIndex().catch(() => {});
				if (signal.aborted) return;
				const extraSfxPaths = [];
				const catalog = giftsRef.current;
				for (const g of catalog) if (typeof g.audioAssetPath === "string" && g.audioAssetPath.trim()) {
					const trimmed = g.audioAssetPath.trim();
					extraSfxPaths.push(trimmed);
					if (g.id) audioManager.registerAssetMapping(g.id, trimmed);
				}
				const cachedVideoEntries = [];
				const remoteVideoEntries = [];
				for (const g of catalog) {
					const cfg = g.advancedConfig;
					if (!cfg || cfg.enableSound === false) continue;
					const resolved = resolvePlayableGiftUrl(cfg);
					if (!resolved?.url || !VIDEO_GIFT_FORMATS.has(resolved.effectiveFormat)) continue;
					const remoteUrl = resolved.url;
					if (audioManager.hasDecodedBuffer(remoteUrl)) continue;
					const syncBlob = getCachedGiftMediaUrlSync(remoteUrl);
					if (syncBlob) {
						cachedVideoEntries.push({
							url: syncBlob,
							cacheKey: remoteUrl
						});
						continue;
					}
					try {
						const idb = await resolveCachedGiftMediaUrl(remoteUrl, {
							giftId: g.id || cfg.id || "gift",
							autoCache: false
						});
						if (signal.aborted) return;
						if (idb.fromCache && idb.playableUrl) {
							cachedVideoEntries.push({
								url: idb.playableUrl,
								cacheKey: remoteUrl
							});
							continue;
						}
					} catch {}
					remoteVideoEntries.push({
						url: remoteUrl,
						cacheKey: remoteUrl
					});
				}
				if (signal.aborted) return;
				const netPolicy = smartNetworkService.getPolicy();
				const weakNet = isWeakNetworkConnection() || netPolicy.tier === "weak_4g" || netPolicy.tier === "very_weak" || netPolicy.isOffline;
				const remoteCap = Math.min(maxUncachedVideoTracks, netPolicy.maxUncachedGiftAudioPreloads);
				const videoAudioQueue = [...cachedVideoEntries, ...remoteVideoEntries.slice(0, Math.max(0, remoteCap))];
				const grandTotal = 15 + extraSfxPaths.length + videoAudioQueue.length;
				setTotalCount(grandTotal);
				setLoadedCount(0);
				let sfxDone = 0;
				let mediaDone = 0;
				await audioManager.preloadGiftSfx(void 0, {
					extraPaths: extraSfxPaths,
					includeVipEntry: true,
					concurrency: weakNet ? 2 : 4,
					signal,
					onItemComplete: (done, total) => {
						sfxDone = done;
						setTotalCount(total + videoAudioQueue.length);
						setLoadedCount(sfxDone + mediaDone);
						setDecodedBufferCount(audioManager.getBufferStats().decodedCount);
					}
				});
				if (signal.aborted) return;
				if (videoAudioQueue.length > 0) await audioManager.preloadMediaAudioTracks(videoAudioQueue, {
					concurrency: weakNet ? 1 : 2,
					signal,
					onItemComplete: (done) => {
						mediaDone = done;
						setLoadedCount(sfxDone + mediaDone);
						setDecodedBufferCount(audioManager.getBufferStats().decodedCount);
					}
				});
				if (!signal.aborted) {
					lastCompletedSignature = signature;
					setDecodedBufferCount(audioManager.getBufferStats().decodedCount);
					setStatus("ready");
				}
			} catch {
				if (!signal.aborted) {
					setDecodedBufferCount(audioManager.getBufferStats().decodedCount);
					setStatus("ready");
				}
			} finally {
				if (inflightPreloadSignature === signature) {
					inflightPreloadSignature = null;
					inflightPreloadPromise = null;
				}
			}
		})();
		inflightPreloadSignature = signature;
		inflightPreloadPromise = task;
		await task;
	}, [
		enabled,
		roomId,
		catalogSignature,
		maxUncachedVideoTracks
	]);
	(0, import_react.useEffect)(() => {
		if (!enabled || !roomId) {
			if (abortControllerRef.current) {
				abortControllerRef.current.abort();
				abortControllerRef.current = null;
			}
			setStatus("idle");
			return;
		}
		runEagerPreload(false);
		const handleOnline = () => {
			runEagerPreload(true);
		};
		window.addEventListener("online", handleOnline);
		return () => {
			window.removeEventListener("online", handleOnline);
			if (abortControllerRef.current) {
				abortControllerRef.current.abort();
				abortControllerRef.current = null;
			}
		};
	}, [
		enabled,
		roomId,
		runEagerPreload
	]);
	return {
		status,
		loadedCount,
		totalCount,
		decodedBufferCount,
		isAudioUnlocked,
		preloadNow: (0, import_react.useCallback)(() => runEagerPreload(true), [runEagerPreload])
	};
}
// src/components/common/BatteryStatus.tsx
var NativeBatteryStatus = registerPlugin("BatteryStatus");
var SESSION_CHECKPOINT_KEY = "alphamate_session_checkpoint";
var BatteryStatus = ({ threshold = 10 }) => {
	const { currentScreen, activeStream, activePartyRoom, currentUser, userSeatIndex } = useApp();
	const isInLiveOrParty = Boolean(activePartyRoom !== null || activeStream !== null || currentScreen === "party_room" || currentScreen === "live_stream" || currentScreen === "pk_battle");
	const [batteryLevel, setBatteryLevel] = (0, import_react.useState)(null);
	const [isCharging, setIsCharging] = (0, import_react.useState)(false);
	const [isDismissed, setIsDismissed] = (0, import_react.useState)(false);
	const [saveState, setSaveState] = (0, import_react.useState)("idle");
	const lastSessionKeyRef = (0, import_react.useRef)("");
	const dismissedAtLevelRef = (0, import_react.useRef)(null);
	const savedTimeoutRef = (0, import_react.useRef)(null);
	const currentSessionKey = activePartyRoom?.id ? `party:${activePartyRoom.id}` : activeStream?.id ? `live:${activeStream.id}` : isInLiveOrParty ? `screen:${currentScreen}` : "";
	(0, import_react.useEffect)(() => {
		if (currentSessionKey !== lastSessionKeyRef.current) {
			lastSessionKeyRef.current = currentSessionKey;
			setIsDismissed(false);
			setSaveState("idle");
			dismissedAtLevelRef.current = null;
		}
	}, [currentSessionKey]);
	(0, import_react.useEffect)(() => {
		if (!isInLiveOrParty) {
			setIsDismissed(false);
			setSaveState("idle");
			return;
		}
		let cancelled = false;
		let nativeListener = null;
		let pollTimer = null;
		let webBattery = null;
		const applySample = (rawPercent, charging) => {
			if (cancelled || !Number.isFinite(rawPercent) || rawPercent < 0 || rawPercent > 100) return;
			const rounded = Math.round(rawPercent);
			setBatteryLevel(rounded);
			setIsCharging(Boolean(charging));
			if (charging || rounded >= threshold) {
				dismissedAtLevelRef.current = null;
				setIsDismissed(false);
			} else if (dismissedAtLevelRef.current !== null && rounded <= 5 && dismissedAtLevelRef.current > 5) {
				setIsDismissed(false);
				setSaveState("idle");
			}
		};
		const isAndroidNative = Capacitor.isNativePlatform() && Capacitor.getPlatform() === "android";
		if (isAndroidNative) {
			const readNative = () => {
				NativeBatteryStatus.getStatus().then((res) => {
					if (typeof res?.level === "number" && res.level >= 0) applySample(res.level, Boolean(res.isCharging));
				}).catch(() => {});
			};
			readNative();
			NativeBatteryStatus.addListener("batteryChanged", (ev) => {
				if (typeof ev?.level === "number" && ev.level >= 0) applySample(ev.level, Boolean(ev.isCharging));
			}).then((handle) => {
				if (cancelled) handle.remove().catch(() => {});
				else nativeListener = handle;
			}).catch(() => {});
			pollTimer = setInterval(readNative, 3e4);
		}
		const nav = navigator;
		const syncWebBattery = () => {
			if (!webBattery) return;
			applySample(webBattery.level * 100, webBattery.charging);
		};
		if (!isAndroidNative && typeof nav.getBattery === "function") nav.getBattery().then((bat) => {
			if (cancelled || !bat) return;
			webBattery = bat;
			syncWebBattery();
			bat.addEventListener("levelchange", syncWebBattery);
			bat.addEventListener("chargingchange", syncWebBattery);
		}).catch(() => {});
		return () => {
			cancelled = true;
			if (nativeListener) nativeListener.remove().catch(() => {});
			if (pollTimer) clearInterval(pollTimer);
			if (webBattery) {
				webBattery.removeEventListener("levelchange", syncWebBattery);
				webBattery.removeEventListener("chargingchange", syncWebBattery);
			}
		};
	}, [isInLiveOrParty, threshold]);
	(0, import_react.useEffect)(() => {
		return () => {
			if (savedTimeoutRef.current) clearTimeout(savedTimeoutRef.current);
		};
	}, []);
	const handleDismiss = (0, import_react.useCallback)(() => {
		dismissedAtLevelRef.current = batteryLevel;
		setIsDismissed(true);
	}, [batteryLevel]);
	const handleSaveSessionProgress = (0, import_react.useCallback)(async () => {
		if (saveState === "saving" || saveState === "saved") return;
		setSaveState("saving");
		try {
			const uid = auth.currentUser?.uid || currentUser.id;
			const isHost = Boolean(activePartyRoom) ? activePartyRoom?.host?.id === uid : activeStream?.host?.id === uid;
			const checkpoint = {
				savedAt: (/* @__PURE__ */ new Date()).toISOString(),
				batteryLevel,
				sessionType: activePartyRoom ? "party_room" : currentScreen === "pk_battle" ? "pk_battle" : "live_stream",
				sessionId: activePartyRoom?.id || activeStream?.id || null,
				sessionTitle: activePartyRoom?.title || activeStream?.title || "",
				role: isHost ? "host" : userSeatIndex !== null ? "guest" : "viewer",
				seatIndex: userSeatIndex,
				userSnapshot: {
					id: uid,
					coins: currentUser.coins,
					diamonds: currentUser.diamonds,
					level: currentUser.level,
					xp: currentUser.xp
				}
			};
			try {
				localStorage.setItem(SESSION_CHECKPOINT_KEY, JSON.stringify(checkpoint));
			} catch {}
			if (auth.currentUser?.uid && currentUser.id === auth.currentUser.uid) await syncUserProfileToFirestore(currentUser, { background: true }).catch(() => {});
			if (activePartyRoom?.id && isHost) await updatePartyRoomFields(activePartyRoom.id, { lastSeenAtMs: Date.now() }).catch(() => {});
			else if (activeStream?.id && isHost) await updateLiveStreamFields(activeStream.id, { lastSeenAtMs: Date.now() }).catch(() => {});
			setSaveState("saved");
			dismissedAtLevelRef.current = batteryLevel;
			if (savedTimeoutRef.current) clearTimeout(savedTimeoutRef.current);
			savedTimeoutRef.current = setTimeout(() => {
				setIsDismissed(true);
				setSaveState("idle");
			}, 2200);
		} catch {
			setSaveState("saved");
			if (savedTimeoutRef.current) clearTimeout(savedTimeoutRef.current);
			savedTimeoutRef.current = setTimeout(() => {
				setIsDismissed(true);
				setSaveState("idle");
			}, 2e3);
		}
	}, [
		saveState,
		currentUser,
		activePartyRoom,
		activeStream,
		batteryLevel,
		currentScreen,
		userSeatIndex
	]);
	if (!(isInLiveOrParty && batteryLevel !== null && batteryLevel < threshold && !isCharging && !isDismissed) && saveState !== "saved") return null;
	const isCritical = batteryLevel !== null && batteryLevel <= 5;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "status",
		"aria-live": "polite",
		className: "fixed top-[max(3.5rem,calc(var(--app-safe-top,0px)+3rem))] left-1/2 -translate-x-1/2 w-[calc(100%-1.5rem)] max-w-sm z-[75] pointer-events-auto animate-fade-in",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `flex items-center gap-2.5 px-3 py-2.5 rounded-2xl backdrop-blur-md shadow-2xl border ${saveState === "saved" ? "bg-emerald-950/90 border-emerald-500/45 text-emerald-100" : isCritical ? "bg-rose-950/92 border-rose-500/50 text-rose-50" : "bg-[#190D2E]/95 border-amber-400/45 text-amber-50"}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${saveState === "saved" ? "bg-emerald-500/20 text-emerald-300" : isCritical ? "bg-rose-500/20 text-rose-300" : "bg-amber-500/20 text-amber-300"}`,
					children: saveState === "saved" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BatteryWarning, { className: "w-4 h-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] font-bold leading-tight truncate",
						children: saveState === "saved" ? "Session progress saved" : `Low Battery (${batteryLevel}%)`
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] opacity-80 leading-snug mt-0.5",
						children: saveState === "saved" ? "Your profile & room progress are synced." : "Save your session progress before your device powers off."
					})]
				}),
				saveState !== "saved" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: handleSaveSessionProgress,
					disabled: saveState === "saving",
					className: "shrink-0 px-2.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 text-[10px] font-extrabold flex items-center gap-1 shadow-sm cursor-pointer disabled:opacity-60 transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: saveState === "saving" ? "Saving…" : "Save" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: handleDismiss,
					"aria-label": "Dismiss battery alert",
					className: "w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/75 hover:text-white shrink-0 cursor-pointer transition-colors",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
				})
			]
		})
	});
};
// src/hooks/useOnlineStatus.ts
function useOnlineStatus() {
	const [isOnline, setIsOnline] = (0, import_react.useState)(() => typeof navigator !== "undefined" ? navigator.onLine !== false : true);
	(0, import_react.useEffect)(() => {
		const handleOnline = () => setIsOnline(true);
		const handleOffline = () => setIsOnline(false);
		window.addEventListener("online", handleOnline);
		window.addEventListener("offline", handleOffline);
		return () => {
			window.removeEventListener("online", handleOnline);
			window.removeEventListener("offline", handleOffline);
		};
	}, []);
	return isOnline;
}
// src/components/common/OfflineIndicator.tsx
var OfflineIndicator = () => {
	const isOnline = useOnlineStatus();
	const wasOfflineRef = (0, import_react.useRef)(false);
	const [showReconnected, setShowReconnected] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!isOnline) {
			wasOfflineRef.current = true;
			setShowReconnected(false);
			return;
		}
		if (wasOfflineRef.current) {
			wasOfflineRef.current = false;
			setShowReconnected(true);
			const timer = setTimeout(() => setShowReconnected(false), 3200);
			return () => clearTimeout(timer);
		}
	}, [isOnline]);
	if (isOnline && !showReconnected) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "status",
		"aria-live": "polite",
		className: "fixed bottom-20 left-1/2 -translate-x-1/2 z-[65] pointer-events-none px-3 w-full max-w-sm flex justify-center",
		children: !isOnline ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 rounded-full border border-amber-400/35 bg-[#1D1308]/95 px-3.5 py-1.5 text-[11px] font-semibold text-amber-100 shadow-xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-3.5 h-3.5 text-amber-400 shrink-0 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reconnecting…" })]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 rounded-full border border-emerald-400/35 bg-[#081F15]/95 px-3.5 py-1.5 text-[11px] font-semibold text-emerald-100 shadow-xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wifi, { className: "w-3.5 h-3.5 text-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Connected" })]
		})
	});
};
// src/components/notifications/PushNotificationBanner.tsx
var PushNotificationBanner = () => {
	const [activeBanner, setActiveBanner] = (0, import_react.useState)(null);
	const { setCurrentScreen, setActiveTab, liveStreams, openLiveStream, partyRooms, openPartyRoom, notifications, openAdminNotificationDetails } = useApp();
	const handleBannerClick = (0, import_react.useCallback)((banner) => {
		const data = banner.data || {};
		if (data.isAdminAction || isOfficialAdminNotificationType(data.type)) {
			const matched = notifications.find((n) => n.id === (data.notificationId || banner.id)) || null;
			if (matched) openAdminNotificationDetails(matched);
			else setCurrentScreen("notifications");
			setActiveBanner(null);
			return;
		}
		if (data.streamId) {
			const matchedStream = liveStreams.find((s) => s.id === data.streamId);
			if (matchedStream) {
				openLiveStream(matchedStream);
				setActiveBanner(null);
				return;
			}
		}
		if (data.roomId) {
			const matchedRoom = partyRooms.find((r) => r.id === data.roomId);
			if (matchedRoom) {
				openPartyRoom(matchedRoom);
				setActiveBanner(null);
				return;
			}
		}
		const screen = data.screen;
		const tab = data.tab;
		const type = data.type;
		if (screen && screen !== "live_stream" && screen !== "party_room") setCurrentScreen(screen);
		else if (tab) setActiveTab(tab);
		else if (type === "gift" || type === "wallet") setCurrentScreen("wallet");
		else if (type === "pk_invite" || type === "party_invite") {
			setActiveTab("party");
			setCurrentScreen("party");
		} else if (type === "live_on") {
			setActiveTab("home");
			setCurrentScreen("home");
		} else if (type === "message" || type === "friend_request" || type === "follow") {
			setActiveTab("chat");
			setCurrentScreen("chat");
		} else if (type === "comment" || type === "like") setCurrentScreen("moments");
		else if (type === "agency") setCurrentScreen("agency_management");
		else setCurrentScreen("notifications");
		setActiveBanner(null);
	}, [
		liveStreams,
		openLiveStream,
		partyRooms,
		openPartyRoom,
		setCurrentScreen,
		setActiveTab,
		notifications,
		openAdminNotificationDetails
	]);
	(0, import_react.useEffect)(() => {
		pushService.initialize({
			onReceived: (notification) => {
				const type = notification.data?.type;
				if (!pushService.isCategoryAllowed(type)) return;
				setActiveBanner({
					id: notification.id || String(Date.now()),
					title: notification.title || "Alpha Mate Alert",
					body: notification.body || "",
					data: notification.data || {}
				});
			},
			onActionPerformed: (action) => {
				handleBannerClick({
					id: action.notification.id || "action",
					title: action.notification.title || "",
					body: action.notification.body || "",
					data: action.notification.data || {}
				});
			}
		});
	}, [handleBannerClick]);
	(0, import_react.useEffect)(() => {
		if (!activeBanner) return;
		const timer = setTimeout(() => {
			setActiveBanner(null);
		}, 6e3);
		return () => clearTimeout(timer);
	}, [activeBanner]);
	if (!activeBanner) return null;
	const getIcon = () => {
		switch (activeBanner.data?.type) {
			case "account_blocked":
			case "live_restricted":
			case "party_restricted": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldBan, { className: "w-5 h-5 text-rose-400" });
			case "account_suspended":
			case "admin_warning": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 text-amber-400" });
			case "access_restored": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5 text-emerald-400" });
			case "verification": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "w-5 h-5 text-sky-400" });
			case "admin_action":
			case "moderation": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-5 h-5 text-[#C084FC]" });
			case "live_on": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-5 h-5 text-[#EC4899] animate-pulse" });
			case "party_invite": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-5 h-5 text-[#A855F7]" });
			case "friend_request":
			case "follow": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-5 h-5 text-emerald-400" });
			case "gift": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-5 h-5 text-amber-400" });
			case "message": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-5 h-5 text-cyan-400" });
			case "comment": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-5 h-5 text-violet-300" });
			case "like": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-5 h-5 text-rose-400" });
			case "pk_invite": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-5 h-5 text-[#EC4899]" });
			case "agency": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-5 h-5 text-emerald-400" });
			case "wallet": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, { className: "w-5 h-5 text-green-400" });
			default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-5 h-5 text-[#C084FC]" });
		}
	};
	const isOfficialAdminBanner = Boolean(activeBanner.data?.isAdminAction || isOfficialAdminNotificationType(activeBanner.data?.type));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed top-[calc(var(--app-safe-top,0px)+12px)] inset-x-3 z-50 max-w-md mx-auto animate-in slide-in-from-top-4 duration-300 pointer-events-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: () => handleBannerClick(activeBanner),
			className: `w-full bg-[#180E2E]/95 backdrop-blur-xl border shadow-2xl shadow-purple-950/60 rounded-2xl p-3.5 flex items-start gap-3 cursor-pointer transition-all group ${isOfficialAdminBanner ? "border-amber-400/55 hover:border-amber-300" : "border-[#A855F7]/40 hover:border-[#EC4899]/60"}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-10 h-10 rounded-xl bg-gradient-to-br from-[#A855F7]/30 to-[#EC4899]/30 border border-white/10 flex items-center justify-center shrink-0 shadow-inner",
					children: getIcon()
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 min-w-0 pr-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `text-[11px] font-bold tracking-wider uppercase flex items-center gap-1.5 ${isOfficialAdminBanner ? "text-amber-300" : "text-[#C084FC]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-1.5 h-1.5 rounded-full animate-ping ${isOfficialAdminBanner ? "bg-amber-400" : "bg-emerald-400"}` }), isOfficialAdminBanner ? "Official Admin Action" : "Alpha Mate Alert"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-zinc-400",
								children: "Just now"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-xs font-bold text-white truncate mt-0.5",
							children: activeBanner.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-300 line-clamp-2 mt-0.5 leading-snug",
							children: activeBanner.body
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: (e) => {
							e.stopPropagation();
							setActiveBanner(null);
						},
						className: "w-6 h-6 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center transition-colors",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3 h-3 text-[#C084FC] opacity-60 group-hover:opacity-100 transition-opacity" })]
				})
			]
		})
	});
};
// src/components/modals/PushNotificationSettingsModal.tsx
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
// src/components/badges/UserBadgeIcon.tsx
var SIZE_MAP = {
	xs: "w-5 h-5",
	sm: "w-7 h-7",
	md: "w-11 h-11",
	lg: "w-14 h-14"
};
var TIER_RING = {
	bronze: "#D97706",
	silver: "#CBD5E1",
	gold: "#FACC15",
	mythic: "#EC4899"
};
var UserBadgeIcon = ({ badgeId, tier = "bronze", size = "md", locked = false, title }) => {
	const def = BADGE_BY_ID[badgeId];
	const label = title || (def ? `${def.name}${tier ? ` (${tier})` : ""}` : badgeId);
	const ringColor = locked ? "#3F3F46" : TIER_RING[tier || "bronze"];
	const uid = `${badgeId}_${size}_${tier || "base"}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		title: label,
		"aria-label": label,
		className: `inline-flex items-center justify-center shrink-0 select-none ${SIZE_MAP[size]} ${locked ? "opacity-45 grayscale" : ""}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 64 64",
			fill: "none",
			xmlns: "http://www.w3.org/2000/svg",
			className: "w-full h-full drop-shadow-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: `bg_${uid}`,
					x1: "8",
					y1: "8",
					x2: "56",
					y2: "56",
					gradientUnits: "userSpaceOnUse",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: def?.accentFrom || "#7928CA"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: def?.accentTo || "#EC4899"
					})]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M32 4L54 14.5V33C54 46.2 44.6 56.2 32 60C19.4 56.2 10 46.2 10 33V14.5L32 4Z",
					fill: "#120A24",
					stroke: ringColor,
					strokeWidth: "3.2",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M32 9.5L49 17.6V32.5C49 43 41.6 51.2 32 54.4C22.4 51.2 15 43 15 32.5V17.6L32 9.5Z",
					fill: `url(#bg_${uid})`,
					fillOpacity: "0.92"
				}),
				badgeId === "top_contributor" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M32 16L36.2 26.8L47 31L36.2 35.2L32 46L27.8 35.2L17 31L27.8 26.8L32 16Z",
						fill: "#FFFFFF"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "32",
						cy: "31",
						r: "3.4",
						fill: "#120A24"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M19 42C22.5 46 27 48.2 32 48.8C37 48.2 41.5 46 45 42",
						stroke: "#FDE68A",
						strokeWidth: "2.4",
						strokeLinecap: "round"
					})
				] }),
				badgeId === "gift_king" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M19 34L22 21L32 28L42 21L45 34H19Z",
						fill: "#FEF08A",
						stroke: "#FFFFFF",
						strokeWidth: "1.6",
						strokeLinejoin: "round"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "20",
						y: "36",
						width: "24",
						height: "10",
						rx: "2.5",
						fill: "#FFFFFF"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "30",
						y: "36",
						width: "4",
						height: "10",
						fill: "#B45309"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "22",
						cy: "19.5",
						r: "2.2",
						fill: "#FFFFFF"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "32",
						cy: "24",
						r: "2.4",
						fill: "#FFFFFF"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "42",
						cy: "19.5",
						r: "2.2",
						fill: "#FFFFFF"
					})
				] }),
				badgeId === "longest_party_attendee" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M19 35V30C19 22.8 24.8 17 32 17C39.2 17 45 22.8 45 30V35",
						stroke: "#FFFFFF",
						strokeWidth: "3.4",
						strokeLinecap: "round"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "16.5",
						y: "31",
						width: "5.5",
						height: "11",
						rx: "2.75",
						fill: "#FFFFFF"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "42",
						y: "31",
						width: "5.5",
						height: "11",
						rx: "2.75",
						fill: "#FFFFFF"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M27 31V39M32 26V42M37 30V40",
						stroke: "#FDE68A",
						strokeWidth: "2.8",
						strokeLinecap: "round"
					})
				] }),
				badgeId === "diamond_patron" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M23 20H41L48 29L32 47L16 29L23 20Z",
					fill: "#E0F2FE",
					stroke: "#FFFFFF",
					strokeWidth: "1.8",
					strokeLinejoin: "round"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M16 29H48M23 20L27 29L32 47L37 29L41 20",
					stroke: "#0284C7",
					strokeWidth: "1.8",
					strokeLinejoin: "round"
				})] }),
				badgeId === "live_marathoner" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
						cx: "32",
						cy: "32",
						rx: "14",
						ry: "7",
						transform: "rotate(-24 32 32)",
						stroke: "#A7F3D0",
						strokeWidth: "2.2"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "32",
						cy: "32",
						r: "7.5",
						fill: "#FFFFFF"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M30 28.5L36.5 32L30 35.5V28.5Z",
						fill: "#0F172A"
					})
				] }),
				badgeId === "streak_champion" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M33 16C33 16 42 23.5 42 32.5C42 39 37.5 44 32 44C26.5 44 22 39 22 32.5C22 27.5 25 23.5 27.5 21.5C27.5 25.5 29.8 27 31 27C30 22.5 33 16 33 16Z",
					fill: "#FFFFFF"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M32 29.5C35 32 36.5 34.5 36.5 37.5C36.5 40.5 34.5 42.5 32 42.5C29.5 42.5 27.5 40.5 27.5 37.5C27.5 34.8 29.3 32.4 32 29.5Z",
					fill: "#F59E0B"
				})] }),
				badgeId === "social_creator" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "20",
						y: "21",
						width: "24",
						height: "20",
						rx: "5",
						fill: "#FFFFFF"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M29 26.5L37.5 31L29 35.5V26.5Z",
						fill: "#7928CA"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "43",
						cy: "20",
						r: "3",
						fill: "#FDE047"
					})
				] }),
				badgeId === "royal_vip" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M22 21L32 44L42 21H36.8L32 33.5L27.2 21H22Z",
					fill: "#FFFFFF"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M18 26H22.5M41.5 26H46M19 32H24M40 32H45",
					stroke: "#FEF08A",
					strokeWidth: "2.2",
					strokeLinecap: "round"
				})] })
			]
		})
	});
};
var UserBadgeStrip = ({ badgeIds, earnedBadges, size = "xs", onClick }) => {
	const list = Array.isArray(badgeIds) ? badgeIds.slice(0, 3) : [];
	if (list.length === 0) return null;
	const content = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-flex items-center gap-1 shrink-0",
		children: list.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserBadgeIcon, {
			badgeId: id,
			tier: earnedBadges?.[id]?.tier || "bronze",
			size
		}, id))
	});
	if (onClick) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		title: "View earned profile badges",
		className: "inline-flex items-center gap-1 px-1.5 py-0.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer shrink-0",
		children: content
	});
	return content;
};
// src/utils/numberFormat.ts
/**
* Compact numeric formatting utilities for Alpha Mate gifting, coins, diamonds,
* rankings, and engagement stats.
*
* Requirement #2:
* When gifting or coin/diamond amounts reach 1,000,000 (1 Million) or more,
* display compactly as `1M`, `1.2M`, `2.5M`, etc., instead of long digit strings.
*/
function formatGiftNumber(value) {
	const num = Number(value ?? 0);
	if (!Number.isFinite(num)) return "0";
	const abs = Math.abs(num);
	const sign = num < 0 ? "-" : "";
	if (abs >= 1e9) return `${sign}${(abs / 1e9).toFixed(abs >= 1e10 ? 1 : 2).replace(/\.0+$/, "").replace(/(\.\d*[1-9])0+$/, "$1")}B`;
	if (abs >= 1e6) return `${sign}${(abs / 1e6).toFixed(abs >= 1e7 ? 1 : 2).replace(/\.0+$/, "").replace(/(\.\d*[1-9])0+$/, "$1")}M`;
	return Math.round(num).toLocaleString();
}
/**
* Leaderboard score formatter:
* Scores reaching 1,000,000+ always display with 1 decimal place in M format
* (e.g., 1,000,000 -> 1.0M, 1,500,000 -> 1.5M, 2,000,000 -> 2.0M).
*/
function formatLeaderboardScore(value) {
	const num = Number(value ?? 0);
	if (!Number.isFinite(num)) return "0";
	const abs = Math.abs(num);
	const sign = num < 0 ? "-" : "";
	if (abs >= 1e9) return `${sign}${(abs / 1e9).toFixed(1)}B`;
	if (abs >= 1e6) return `${sign}${(abs / 1e6).toFixed(1)}M`;
	return Math.round(num).toLocaleString();
}
/** Official Alpha Mate coin rate: Rs. 2.50 PKR per coin */
var COIN_RATE_PKR = 2.5;
function calculateCoinPricePkr(coins) {
	const safeCoins = Math.max(0, Math.floor(Number(coins) || 0));
	return Math.round(safeCoins * COIN_RATE_PKR * 100) / 100;
}
function formatPkr(amount) {
	const safe = Number.isFinite(amount) ? amount : 0;
	const hasDecimals = Math.abs(safe - Math.round(safe)) > .001;
	return `Rs. ${safe.toLocaleString("en-PK", {
		minimumFractionDigits: hasDecimals ? 2 : 0,
		maximumFractionDigits: 2
	})}`;
}
// src/components/leaderboard/GlobalWeeklyLeaderboard.tsx
var AVATAR_GRADIENTS = [
	"from-[#7928CA] to-[#EC4899]",
	"from-[#2563EB] to-[#7C3AED]",
	"from-[#059669] to-[#0284C7]",
	"from-[#D97706] to-[#E11D48]",
	"from-[#9333EA] to-[#06B6D4]",
	"from-[#DB2777] to-[#F59E0B]"
];
function getInitials(name) {
	const parts = String(name || "AM").trim().split(/\s+/).filter(Boolean);
	if (parts.length === 0) return "AM";
	if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
	return `${parts[0][0] || ""}${parts[1][0] || ""}`.toUpperCase();
}
function getGradientClass(uid) {
	let sum = 0;
	for (let i = 0; i < uid.length; i += 1) sum += uid.charCodeAt(i);
	return AVATAR_GRADIENTS[sum % AVATAR_GRADIENTS.length];
}
function formatCompactNumber(num) {
	return formatLeaderboardScore(num);
}
var LeaderboardAvatar = ({ name, avatar, uid, sizeClass = "w-10 h-10", textClass = "text-xs", ringClass = "border border-white/15" }) => {
	const [imgFailed, setImgFailed] = (0, import_react.useState)(false);
	if (Boolean(avatar && avatar.trim() && !imgFailed)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: avatar,
		alt: name,
		referrerPolicy: "no-referrer",
		onError: () => setImgFailed(true),
		className: `${sizeClass} rounded-full object-cover shrink-0 ${ringClass}`
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"aria-label": name,
		className: `${sizeClass} rounded-full bg-gradient-to-br ${getGradientClass(uid)} flex items-center justify-center font-black text-white shrink-0 select-none ${textClass} ${ringClass}`,
		children: getInitials(name)
	});
};
var GlobalWeeklyLeaderboardModal = () => {
	const { showLeaderboardModal, setShowLeaderboardModal, leaderboardInitialScope, currentUser, firebaseUser, realUsers, leaderboardMonthKey, leaderboardPreviousMonthKey, leaderboardWeekKey, firestoreLeaderboardEntries, previousMonthLeaderboardEntries, localLeaderboardOverrides, previousMonthLocalOverrides, loadPreviousMonthLeaderboard, userHistoricalStats, refreshScope, openPublicUserProfile } = useApp();
	const [scope, setScope] = (0, import_react.useState)(leaderboardInitialScope);
	const [role, setRole] = (0, import_react.useState)("hosts");
	const [metric, setMetric] = (0, import_react.useState)("gifts");
	const [monthView, setMonthView] = (0, import_react.useState)("current");
	const [searchTerm, setSearchTerm] = (0, import_react.useState)("");
	const [loadingPrevMonth, setLoadingPrevMonth] = (0, import_react.useState)(false);
	const currentHourKey = getCurrentHourKey();
	const myRowRef = (0, import_react.useRef)(null);
	const listContainerRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (showLeaderboardModal) setScope(leaderboardInitialScope);
	}, [showLeaderboardModal, leaderboardInitialScope]);
	const handleSelectMonthView = async (view) => {
		setMonthView(view);
		if (view === "previous") {
			setScope("global");
			setLoadingPrevMonth(true);
			await loadPreviousMonthLeaderboard().catch(() => {});
			setLoadingPrevMonth(false);
		}
	};
	const activeMonthKey = monthView === "previous" ? leaderboardPreviousMonthKey : leaderboardMonthKey;
	const isCurrentMonth = monthView === "current";
	const { ranked, totalUsers, myRank, myEntry } = (0, import_react.useMemo)(() => buildMergedLeaderboardList({
		firestoreEntries: monthView === "previous" ? previousMonthLeaderboardEntries : firestoreLeaderboardEntries,
		localOverrides: monthView === "previous" ? previousMonthLocalOverrides : localLeaderboardOverrides,
		currentUser,
		activeUid: firebaseUser?.uid || currentUser.id,
		allRealUsers: isCurrentMonth ? realUsers : [],
		monthKey: activeMonthKey,
		currentWeekKey: leaderboardWeekKey,
		currentHourKey,
		scope: monthView === "previous" ? "global" : scope,
		role,
		metric,
		isCurrentMonth
	}), [
		monthView,
		previousMonthLeaderboardEntries,
		firestoreLeaderboardEntries,
		previousMonthLocalOverrides,
		localLeaderboardOverrides,
		currentUser,
		firebaseUser?.uid,
		realUsers,
		activeMonthKey,
		leaderboardWeekKey,
		currentHourKey,
		scope,
		role,
		metric,
		isCurrentMonth
	]);
	const filteredEntries = (0, import_react.useMemo)(() => {
		const q = searchTerm.trim().toLowerCase();
		if (!q) return ranked;
		return ranked.filter((item) => item.displayName.toLowerCase().includes(q) || item.username.toLowerCase().includes(q) || item.uniqueId.toLowerCase().includes(q));
	}, [ranked, searchTerm]);
	if (!showLeaderboardModal) return null;
	const isSearching = searchTerm.trim().length > 0;
	const showPodium = !isSearching && filteredEntries.length >= 3;
	const podium = showPodium ? filteredEntries.slice(0, 3) : [];
	const listRows = showPodium ? filteredEntries.slice(3) : filteredEntries;
	const resetInfo = scope === "hourly" && isCurrentMonth ? getCountdownUntilHourReset() : scope === "weekly" && isCurrentMonth ? getCountdownUntilWeekReset() : getCountdownUntilMonthReset();
	const myUid = firebaseUser?.uid || currentUser.id;
	const handleOpenEntryProfile = (entry) => {
		const matched = realUsers.find((u) => u.id === entry.uid);
		if (matched) {
			openPublicUserProfile(matched);
			return;
		}
		openPublicUserProfile({
			id: entry.uid,
			uniqueId: entry.uniqueId,
			username: entry.username,
			displayName: entry.displayName,
			avatar: entry.avatar,
			bio: "Alpha Mate Member",
			followersCount: 0,
			followingCount: 0,
			likesCount: 0,
			level: entry.level,
			xp: 0,
			nextLevelXp: 100,
			vipTier: entry.vipTier,
			coins: 0,
			diamonds: entry.receivedDiamonds || 0,
			isVerified: false,
			countryFlag: entry.countryFlag,
			equippedBadgeIds: entry.equippedBadgeIds
		});
	};
	const scrollToMyRow = () => {
		if (myRowRef.current) myRowRef.current.scrollIntoView({
			behavior: "smooth",
			block: "center"
		});
		else if (listContainerRef.current) listContainerRef.current.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Alpha Mate Global and Weekly Leaderboard",
		className: "fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-end sm:items-center justify-center sm:p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full sm:max-w-xl h-[92dvh] sm:h-[88dvh] rounded-t-3xl sm:rounded-3xl bg-[#0D0919] border border-[#A855F7]/30 shadow-2xl flex flex-col overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 pt-4 pb-3 border-b border-white/10 bg-gradient-to-b from-[#1A1035] to-[#0D0919] shrink-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-400 via-[#EC4899] to-[#7928CA] flex items-center justify-center text-white shadow-lg shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-5 h-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-base font-black text-white tracking-tight truncate",
										children: "Alpha Mate Leaderboard"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-zinc-400 tabular-nums truncate",
										children: [
											totalUsers,
											" Ranked Users ·",
											" ",
											isCurrentMonth ? scope === "hourly" ? `${formatHourLabel(currentHourKey)} · Resets in ${resetInfo.formatted}` : scope === "weekly" ? `${formatWeekLabel(leaderboardWeekKey)} · Resets in ${resetInfo.formatted}` : `${formatMonthLabel(activeMonthKey)} · Monthly refresh in ${resetInfo.formatted}` : `${formatMonthLabel(activeMonthKey)} · Past Month Archive`
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshScopeButton, {
									scope: "leaderboard",
									compact: true,
									className: "w-11 h-11 rounded-2xl",
									title: "Refresh rankings"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowLeaderboardModal(false),
									"aria-label": "Close leaderboard",
									className: "w-11 h-11 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors cursor-pointer shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 grid grid-cols-2 gap-1.5 rounded-2xl bg-[#090612] border border-white/10 p-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setRole("hosts"),
								className: `min-h-[38px] px-3 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${role === "hosts" ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-md" : "text-zinc-400 hover:text-white"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Hosts Ranking" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setRole("gifters"),
								className: `min-h-[38px] px-3 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${role === "gifters" ? "bg-gradient-to-r from-amber-500 to-pink-500 text-white shadow-md" : "text-zinc-400 hover:text-white"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Gifters Ranking" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1 min-w-[210px] grid grid-cols-3 rounded-2xl bg-[#090612] border border-white/10 p-1 gap-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setMonthView("current");
											setScope("hourly");
										},
										className: `min-h-[36px] px-2 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 transition-all cursor-pointer ${isCurrentMonth && scope === "hourly" ? "bg-[#2A1752] border border-[#A855F7]/60 text-white shadow-sm" : "text-zinc-400 hover:text-white"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Hourly" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setMonthView("current");
											setScope("weekly");
										},
										className: `min-h-[36px] px-2 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 transition-all cursor-pointer ${isCurrentMonth && scope === "weekly" ? "bg-[#2A1752] border border-[#A855F7]/60 text-white shadow-sm" : "text-zinc-400 hover:text-white"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Weekly" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setMonthView("current");
											setScope("global");
										},
										className: `min-h-[36px] px-2 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 transition-all cursor-pointer ${isCurrentMonth && scope === "global" ? "bg-[#2A1752] border border-[#A855F7]/60 text-white shadow-sm" : "text-zinc-400 hover:text-white"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Monthly" })]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleSelectMonthView(monthView === "current" ? "previous" : "current"),
								className: `min-h-[40px] px-2.5 rounded-2xl border text-[10.5px] font-bold flex items-center gap-1 transition-colors cursor-pointer shrink-0 ${monthView === "previous" ? "bg-amber-400/15 border-amber-400/50 text-amber-300" : "bg-[#140E27] border-white/10 text-zinc-300 hover:text-white"}`,
								title: "Retains up to 1 month of previous rankings",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: monthView === "previous" ? "Last Month" : formatMonthLabel(leaderboardPreviousMonthKey) })]
							})]
						}),
						role === "hosts" && scope !== "hourly" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 grid grid-cols-3 gap-1.5",
							children: [
								{
									id: "gifts",
									label: "Gifts Received",
									icon: Gift
								},
								{
									id: "overall",
									label: "Combined",
									icon: Trophy
								},
								{
									id: "time",
									label: "Time Spent",
									icon: Clock
								}
							].map((tab) => {
								const Icon = tab.icon;
								const active = metric === tab.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setMetric(tab.id),
									className: `min-h-[36px] px-2 rounded-xl border text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${active ? "bg-[#251749] border-[#A855F7]/60 text-white" : "bg-[#120C22] border-white/5 text-zinc-400 hover:text-zinc-200"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `w-3.5 h-3.5 shrink-0 ${active ? "text-[#EC4899]" : "text-zinc-500"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: tab.label
									})]
								}, tab.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2.5 relative",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: searchTerm,
									onChange: (e) => setSearchTerm(e.target.value),
									placeholder: `Search across ${totalUsers} users by name, @username or AM ID...`,
									className: "w-full h-11 pl-10 pr-9 rounded-2xl bg-[#090612] border border-white/10 focus:border-[#A855F7] text-xs text-white placeholder-zinc-500 focus:outline-none"
								}),
								searchTerm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSearchTerm(""),
									"aria-label": "Clear search",
									className: "absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex items-center justify-between text-[10px] text-zinc-400",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Score = 1 pt per Gift Coin + 25 pts per active minute" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1 text-zinc-300 font-semibold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3 h-3 text-[#A855F7]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Refreshes monthly (UTC)" })]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					ref: listContainerRef,
					className: "flex-1 overflow-y-auto overscroll-contain px-4 py-3 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PullToRefresh, {
						scrollContainerRef: listContainerRef,
						label: "Refreshing rankings...",
						onRefresh: () => refreshScope("leaderboard")
					}), loadingPrevMonth ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-12 text-center text-xs text-zinc-400",
						children: [
							"Loading ",
							formatMonthLabel(activeMonthKey),
							" rankings..."
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [podium.length === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-3 gap-2 items-end pt-2 pb-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PodiumCard, {
								entry: podium[1],
								place: 2,
								myUid,
								myBadgeIds: userHistoricalStats.equippedBadgeIds,
								myEarnedBadges: userHistoricalStats.earnedBadges
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PodiumCard, {
								entry: podium[0],
								place: 1,
								myUid,
								myBadgeIds: userHistoricalStats.equippedBadgeIds,
								myEarnedBadges: userHistoricalStats.earnedBadges
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PodiumCard, {
								entry: podium[2],
								place: 3,
								myUid,
								myBadgeIds: userHistoricalStats.equippedBadgeIds,
								myEarnedBadges: userHistoricalStats.earnedBadges
							})
						]
					}), listRows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-12 px-4 rounded-2xl bg-[#130C24] border border-white/10 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-8 h-8 text-zinc-500 mx-auto mb-2" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-white",
								children: "No matching users found"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-400 mt-1",
								children: "Try another display name, @handle, or unique Alpha Mate ID."
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-1.5 pb-2",
						children: listRows.map((entry) => {
							const isMe = entry.uid === myUid;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								ref: isMe ? myRowRef : void 0,
								onClick: () => handleOpenEntryProfile(entry),
								className: `min-h-[60px] px-3 py-2 rounded-2xl border flex items-center justify-between gap-2.5 transition-colors cursor-pointer ${isMe ? "bg-gradient-to-r from-[#7928CA]/25 to-[#EC4899]/20 border-[#EC4899]/60" : "bg-[#130D24] border-white/5 hover:border-[#A855F7]/40"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `w-8 text-center font-black text-xs tabular-nums shrink-0 ${entry.rank <= 10 ? "text-amber-300" : "text-zinc-400"}`,
											children: ["#", entry.rank]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaderboardAvatar, {
											name: entry.displayName,
											avatar: entry.avatar,
											uid: entry.uid,
											sizeClass: "w-10 h-10",
											textClass: "text-xs",
											ringClass: isMe ? "border-2 border-[#EC4899]" : "border border-white/15"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-bold text-white truncate",
														children: entry.displayName
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserBadgeStrip, {
														badgeIds: isMe ? userHistoricalStats.equippedBadgeIds : entry.equippedBadgeIds,
														earnedBadges: isMe ? userHistoricalStats.earnedBadges : void 0,
														size: "xs"
													}),
													isMe && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] font-black text-[#EC4899] shrink-0",
														children: "YOU"
													}),
													entry.countryFlag && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] shrink-0",
														children: entry.countryFlag
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[10.5px] text-zinc-400 tabular-nums truncate",
												children: [
													"@",
													entry.username,
													" · Lv.",
													entry.level,
													entry.vipTier > 0 ? ` · VIP ${entry.vipTier}` : ""
												]
											})]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-right shrink-0 space-y-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-black text-white tabular-nums",
										children: metric === "gifts" ? `${formatCompactNumber(entry.displayGiftsCoins)} Coins` : metric === "time" ? formatDurationMinutes(entry.displayTimeMinutes) : `${formatCompactNumber(entry.displayScore)} pts`
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[10px] text-zinc-400 tabular-nums",
										children: [
											formatCompactNumber(entry.displayGiftsCoins),
											" 🎁 ·",
											" ",
											formatDurationMinutes(entry.displayTimeMinutes)
										]
									})]
								})]
							}, entry.uid);
						})
					})] })]
				}),
				myEntry && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-3 border-t border-white/10 bg-[#150E2B] flex items-center justify-between gap-3 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-[#7928CA]/40 to-[#EC4899]/40 border border-[#EC4899]/50 text-xs font-black text-white tabular-nums shrink-0",
								children: ["#", myRank]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaderboardAvatar, {
								name: myEntry.displayName,
								avatar: myEntry.avatar,
								uid: myEntry.uid,
								sizeClass: "w-9 h-9",
								textClass: "text-[11px]",
								ringClass: "border border-[#EC4899]"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs font-bold text-white truncate",
									children: [myEntry.displayName, " (You)"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[10.5px] text-zinc-300 tabular-nums truncate",
									children: [
										formatCompactNumber(myEntry.displayGiftsCoins),
										" gift coins ·",
										" ",
										formatDurationMinutes(myEntry.displayTimeMinutes),
										" ·",
										" ",
										formatCompactNumber(myEntry.displayScore),
										" pts"
									]
								})]
							})
						]
					}), !isSearching && myRank && myRank > 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: scrollToMyRow,
						className: "min-h-[40px] px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold flex items-center gap-1 shrink-0 cursor-pointer transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Locate" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "w-3.5 h-3.5" })]
					})]
				})
			]
		})
	});
};
var PodiumCard = ({ entry, place, myUid, myBadgeIds, myEarnedBadges }) => {
	const isFirst = place === 1;
	const isMe = entry.uid === myUid;
	const borderClass = place === 1 ? "border-amber-400/60 bg-gradient-to-b from-amber-500/20 via-[#1D123B] to-[#130C26]" : place === 2 ? "border-zinc-300/40 bg-gradient-to-b from-zinc-300/10 via-[#191032] to-[#120B23]" : "border-orange-400/40 bg-gradient-to-b from-orange-500/15 via-[#191032] to-[#120B23]";
	const rankBadgeClass = place === 1 ? "bg-amber-400 text-amber-950" : place === 2 ? "bg-zinc-200 text-zinc-900" : "bg-orange-400 text-orange-950";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `rounded-2xl border p-2.5 text-center flex flex-col items-center ${borderClass} ${isFirst ? "pb-3.5" : "mt-3"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mb-2",
			children: [
				isFirst && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-5 h-5 text-amber-400 fill-amber-400 mx-auto mb-1" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaderboardAvatar, {
					name: entry.displayName,
					avatar: entry.avatar,
					uid: entry.uid,
					sizeClass: isFirst ? "w-14 h-14" : "w-11 h-11",
					textClass: isFirst ? "text-sm" : "text-xs",
					ringClass: place === 1 ? "border-2 border-amber-400" : place === 2 ? "border-2 border-zinc-300" : "border-2 border-orange-400"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: `absolute -bottom-1.5 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-md text-[10px] font-black tabular-nums shadow ${rankBadgeClass}`,
					children: ["#", place]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-1 w-full min-w-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[11px] font-black text-white truncate",
					children: entry.displayName
				}),
				(isMe ? myBadgeIds : entry.equippedBadgeIds)?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-0.5 flex justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserBadgeStrip, {
						badgeIds: isMe ? myBadgeIds : entry.equippedBadgeIds,
						earnedBadges: isMe ? myEarnedBadges : void 0,
						size: "xs"
					})
				}) : null,
				isMe && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[9px] font-black text-[#EC4899] uppercase",
					children: "You"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-xs font-black text-amber-300 tabular-nums mt-0.5",
					children: [formatCompactNumber(entry.displayScore), " pts"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-[9.5px] text-zinc-400 tabular-nums mt-0.5 truncate",
					children: [formatCompactNumber(entry.displayGiftsCoins), " 🎁"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[9.5px] text-zinc-400 tabular-nums truncate",
					children: formatDurationMinutes(entry.displayTimeMinutes)
				})
			]
		})]
	});
};
// src/components/badges/UserBadgesModal.tsx
var TIER_LABEL = {
	bronze: "Bronze",
	silver: "Silver",
	gold: "Gold",
	mythic: "Mythic"
};
var TIER_TEXT_COLOR = {
	bronze: "text-amber-400",
	silver: "text-slate-200",
	gold: "text-yellow-300",
	mythic: "text-pink-300"
};
function formatMetric(value, unit) {
	const n = Math.round(Number(value) || 0);
	if (unit === "min") {
		if (n < 60) return `${n}m`;
		const h = Math.floor(n / 60);
		const m = n % 60;
		return m > 0 ? `${h}h ${m}m` : `${h}h`;
	}
	return `${n.toLocaleString()} ${unit}`.trim();
}
var ProfileBadgeShowcase = () => {
	const { evaluatedBadges, userHistoricalStats, openBadgesModal } = useApp();
	const unlockedCount = evaluatedBadges.filter((b) => b.unlocked).length;
	const totalCount = evaluatedBadges.length;
	const previewBadges = (0, import_react.useMemo)(() => {
		return [...evaluatedBadges].sort((a, b) => {
			if (a.isEquipped !== b.isEquipped) return a.isEquipped ? -1 : 1;
			if (a.unlocked !== b.unlocked) return a.unlocked ? -1 : 1;
			return b.progressPercent - a.progressPercent;
		}).slice(0, 4);
	}, [evaluatedBadges]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-3 p-3 rounded-2xl bg-[#160E2C] border border-[#A855F7]/25",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-2 mb-2.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-4 h-4 text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-xs font-black text-white truncate",
						children: "Profile Badges"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[10.5px] text-zinc-400 tabular-nums mt-0.5 truncate",
					children: [
						unlockedCount,
						" of ",
						totalCount,
						" earned · ",
						userHistoricalStats.equippedBadgeIds.length,
						"/",
						3,
						" shown on profile"
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: openBadgesModal,
				className: "min-h-[40px] px-3 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white flex items-center gap-1 shrink-0 transition-colors cursor-pointer",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Badge Vault" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-2 sm:grid-cols-4 gap-2",
			children: previewBadges.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: openBadgesModal,
				className: `min-h-[68px] p-2 rounded-xl border text-left flex items-center gap-2 transition-colors cursor-pointer ${item.unlocked ? item.isEquipped ? "bg-[#221445] border-amber-400/50" : "bg-[#120A24] border-white/10 hover:border-[#A855F7]/40" : "bg-[#0C0718] border-white/5 opacity-80 hover:opacity-100"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserBadgeIcon, {
					badgeId: item.definition.id,
					tier: item.tier || "bronze",
					size: "md",
					locked: !item.unlocked
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[11px] font-bold text-white truncate",
						children: item.definition.shortLabel
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[10px] text-zinc-400 tabular-nums truncate",
						children: item.unlocked ? item.isEquipped ? `Equipped · ${TIER_LABEL[item.tier || "bronze"]}` : `${TIER_LABEL[item.tier || "bronze"]} Tier` : `${item.progressPercent}%`
					})]
				})]
			}, item.definition.id))
		})]
	});
};
var UserBadgesModal = () => {
	const { showBadgesModal, setShowBadgesModal, currentUser, evaluatedBadges, userHistoricalStats, toggleEquipUserBadge } = useApp();
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [notice, setNotice] = (0, import_react.useState)(null);
	const filtered = (0, import_react.useMemo)(() => {
		if (filter === "earned") return evaluatedBadges.filter((b) => b.unlocked);
		if (filter === "locked") return evaluatedBadges.filter((b) => !b.unlocked);
		return evaluatedBadges;
	}, [evaluatedBadges, filter]);
	if (!showBadgesModal) return null;
	const unlockedCount = evaluatedBadges.filter((b) => b.unlocked).length;
	const handleToggleEquip = (badgeId, badgeName) => {
		const res = toggleEquipUserBadge(badgeId);
		setNotice(res.message || `Updated ${badgeName}`);
		setTimeout(() => setNotice(null), 2400);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "User Achievement Badges",
		className: "fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-end sm:items-center justify-center sm:p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full sm:max-w-xl h-[90dvh] sm:h-[86dvh] rounded-t-3xl sm:rounded-3xl bg-[#0D0919] border border-[#A855F7]/30 shadow-2xl flex flex-col overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 pt-4 pb-3 border-b border-white/10 bg-gradient-to-b from-[#1A1035] to-[#0D0919] shrink-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#7928CA] via-[#EC4899] to-amber-400 flex items-center justify-center text-white shadow-lg shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-5 h-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-black text-white tracking-tight truncate",
									children: "User Badge Vault"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-zinc-400 tabular-nums truncate",
									children: [
										unlockedCount,
										" / ",
										evaluatedBadges.length,
										" Badges Unlocked · Equip up to ",
										3,
										" profile icons"
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setShowBadgesModal(false),
							"aria-label": "Close badge vault",
							className: "w-11 h-11 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors cursor-pointer shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 p-3 rounded-2xl bg-[#130C26] border border-white/10 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10.5px] text-zinc-400 block",
								children: "Live Profile Icon Preview"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mt-1 flex-wrap",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-black text-white truncate",
										children: currentUser.displayName
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserBadgeStrip, {
										badgeIds: userHistoricalStats.equippedBadgeIds,
										earnedBadges: userHistoricalStats.earnedBadges,
										size: "sm"
									}),
									userHistoricalStats.equippedBadgeIds.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-zinc-500",
										children: "No badges equipped yet"
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-right shrink-0 tabular-nums",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-black text-amber-300 block",
								children: [
									userHistoricalStats.equippedBadgeIds.length,
									"/",
									3
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-zinc-400",
								children: "Equipped"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2.5 grid grid-cols-4 gap-1.5 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-1.5 px-2 rounded-xl bg-[#090612] border border-white/5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-black text-white tabular-nums",
									children: userHistoricalStats.totalGiftCoinsSent.toLocaleString()
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[9.5px] text-zinc-400",
									children: "Coins Sent"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-1.5 px-2 rounded-xl bg-[#090612] border border-white/5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-black text-white tabular-nums",
									children: formatMetric(userHistoricalStats.partyRoomMinutes, "min")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[9.5px] text-zinc-400",
									children: "Party Time"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-1.5 px-2 rounded-xl bg-[#090612] border border-white/5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-black text-white tabular-nums",
									children: formatMetric(userHistoricalStats.totalActiveMinutes, "min")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[9.5px] text-zinc-400",
									children: "Active Time"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-1.5 px-2 rounded-xl bg-[#090612] border border-white/5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-black text-white tabular-nums",
									children: userHistoricalStats.bestLeaderboardRank ? `#${userHistoricalStats.bestLeaderboardRank}` : "—"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[9.5px] text-zinc-400",
									children: "Best Rank"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2.5 grid grid-cols-3 rounded-2xl bg-[#090612] border border-white/10 p-1",
						children: [
							{
								id: "all",
								label: `All (${evaluatedBadges.length})`
							},
							{
								id: "earned",
								label: `Earned (${unlockedCount})`
							},
							{
								id: "locked",
								label: `In Progress (${evaluatedBadges.length - unlockedCount})`
							}
						].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setFilter(t.id),
							className: `min-h-[38px] px-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${filter === t.id ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white" : "text-zinc-400 hover:text-white"}`,
							children: t.label
						}, t.id))
					}),
					notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 py-1.5 px-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-200 text-xs font-bold text-center",
						children: notice
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1 overflow-y-auto overscroll-contain px-4 py-3 space-y-2.5",
				children: filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "py-12 text-center text-xs text-zinc-400",
					children: filter === "earned" ? "Keep gifting, attending Party Rooms, and staying active to unlock your first badge." : "You have unlocked every available User Badge!"
				}) : filtered.map((item) => {
					const { definition, unlocked, tier, currentValue, targetValue, progressPercent, unlockedAt, isEquipped } = item;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `p-3.5 rounded-2xl border transition-colors ${unlocked ? isEquipped ? "bg-[#1C1238] border-amber-400/50" : "bg-[#140E27] border-white/10" : "bg-[#0F0A1E] border-white/5"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserBadgeIcon, {
									badgeId: definition.id,
									tier: tier || "bronze",
									size: "lg",
									locked: !unlocked
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 flex-wrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-sm font-black text-white",
												children: definition.name
											}), unlocked && tier ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: `text-[11px] font-bold ${TIER_TEXT_COLOR[tier]}`,
												children: [
													"· ",
													TIER_LABEL[tier],
													" Tier"
												]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[11px] font-semibold text-zinc-500 flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Locked" })]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-zinc-400 mt-0.5 leading-snug",
											children: definition.description
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10.5px] text-zinc-300 mt-1 tabular-nums",
											children: definition.requirementLabel
										})
									]
								})]
							}), unlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => handleToggleEquip(definition.id, definition.name),
								className: `min-h-[44px] px-3 rounded-xl text-xs font-bold flex items-center gap-1 shrink-0 transition-colors cursor-pointer ${isEquipped ? "bg-amber-400 text-amber-950 font-black" : "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white hover:brightness-110"}`,
								children: isEquipped ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 stroke-[3]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Equipped" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Equip" })] })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-[10.5px] text-zinc-400 tabular-nums mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Progress: ",
									formatMetric(currentValue, definition.unit),
									" /",
									" ",
									formatMetric(targetValue, definition.unit)
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: unlocked && unlockedAt ? `Earned ${new Date(unlockedAt).toLocaleDateString()}` : `${progressPercent}%` })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-full h-1.5 rounded-full bg-black/60 overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full rounded-full transition-all duration-200",
									style: {
										width: `${progressPercent}%`,
										background: unlocked ? `linear-gradient(90deg, ${definition.accentFrom}, ${definition.accentTo})` : "#52525B"
									}
								})
							})]
						})]
					}, definition.id);
				})
			})]
		})
	});
};
// src/components/badges/VerificationTicks.tsx
var SIZE_CLASSES = {
	xs: "w-3.5 h-3.5",
	sm: "w-4 h-4",
	md: "w-[19px] h-[19px]",
	lg: "w-5 h-5"
};
/**
* Automatic Green Tick — granted automatically when a user completes account/email verification.
*/
var GreenTickIcon = ({ size = "sm", className = "" }) => {
	const gradId = `amGreenTick_${(0, import_react.useId)().replace(/:/g, "")}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		fill: "none",
		"aria-hidden": "true",
		className: `${SIZE_CLASSES[size]} shrink-0 drop-shadow-[0_0_6px_rgba(16,185,129,0.55)] ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: gradId,
				x1: "2",
				y1: "2",
				x2: "22",
				y2: "22",
				gradientUnits: "userSpaceOnUse",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#34D399"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "55%",
						stopColor: "#10B981"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#059669"
					})
				]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M12 2L14.55 3.62L17.55 3.45L18.92 6.14L21.55 7.64L21.17 10.63L22.6 13.28L20.52 15.46L20.1 18.44L17.16 19.26L15.16 21.52L12.25 20.55L9.34 21.52L7.34 19.26L4.4 18.44L3.98 15.46L1.9 13.28L3.33 10.63L2.95 7.64L5.58 6.14L6.95 3.45L9.95 3.62L12 2Z",
				fill: `url(#${gradId})`,
				stroke: "#A7F3D0",
				strokeWidth: "0.9"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M8.3 12.25L10.85 14.8L16.1 9.45",
				stroke: "#FFFFFF",
				strokeWidth: "2.35",
				strokeLinecap: "round",
				strokeLinejoin: "round"
			})
		]
	});
};
/**
* Official Blue Tick — Admin-granted Respect Badge exclusively for Hosts & Gifters.
*/
var BlueTickIcon = ({ size = "sm", className = "" }) => {
	const gradId = `amBlueTick_${(0, import_react.useId)().replace(/:/g, "")}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		fill: "none",
		"aria-hidden": "true",
		className: `${SIZE_CLASSES[size]} shrink-0 drop-shadow-[0_0_7px_rgba(56,189,248,0.65)] ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: gradId,
				x1: "2",
				y1: "2",
				x2: "22",
				y2: "22",
				gradientUnits: "userSpaceOnUse",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#38BDF8"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "50%",
						stopColor: "#0EA5E9"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#2563EB"
					})
				]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M12 2L14.55 3.62L17.55 3.45L18.92 6.14L21.55 7.64L21.17 10.63L22.6 13.28L20.52 15.46L20.1 18.44L17.16 19.26L15.16 21.52L12.25 20.55L9.34 21.52L7.34 19.26L4.4 18.44L3.98 15.46L1.9 13.28L3.33 10.63L2.95 7.64L5.58 6.14L6.95 3.45L9.95 3.62L12 2Z",
				fill: `url(#${gradId})`,
				stroke: "#BAE6FD",
				strokeWidth: "0.9"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M8.3 12.25L10.85 14.8L16.1 9.45",
				stroke: "#FFFFFF",
				strokeWidth: "2.35",
				strokeLinecap: "round",
				strokeLinejoin: "round"
			})
		]
	});
};
/**
* Dual-tick verification indicator:
* - Green Tick: Automatic account verification badge
* - Blue Tick: Official Admin-granted Respect Badge for Hosts & Gifters
*/
var VerificationTicks = ({ isAccountVerified = false, isBlueTickVerified = false, size = "sm", onClick, className = "" }) => {
	if (!isAccountVerified && !isBlueTickVerified) return null;
	const renderTick = (type, title, ariaLabel, icon) => {
		if (onClick) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: (e) => {
				e.stopPropagation();
				onClick(type);
			},
			title,
			"aria-label": ariaLabel,
			className: "inline-flex items-center justify-center rounded-full hover:scale-110 active:scale-95 transition-transform cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/30",
			children: icon
		}, type);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			title,
			"aria-label": ariaLabel,
			className: "inline-flex items-center justify-center",
			children: icon
		}, type);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: `inline-flex items-center gap-1 shrink-0 ${className}`,
		children: [isAccountVerified && renderTick("green", "Green Tick — Verified Account (Automatic)", "Verified Account Green Tick", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GreenTickIcon, { size })), isBlueTickVerified && renderTick("blue", "Blue Tick — Official Respect Badge (Admin Granted for Hosts & Gifters)", "Official Blue Tick Respect Badge", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BlueTickIcon, { size }))]
	});
};
var VerificationTicksInfoModal = ({ isOpen, onClose, displayName, isAccountVerified, isBlueTickVerified, isOwnProfile = false }) => {
	if (!isOpen) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Profile Verification Badges",
		className: "fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: (e) => e.stopPropagation(),
			className: "w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-[#120A24] border border-[#A855F7]/35 shadow-2xl overflow-hidden text-white",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-5 py-4 border-b border-white/10 bg-gradient-to-r from-[#1D1039] via-[#261248] to-[#170C2E] flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-8 h-8 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-sky-300" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-black text-white tracking-tight",
						children: "Profile Verification Ticks"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-zinc-400 truncate max-w-[230px]",
						children: displayName
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					"aria-label": "Close",
					className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/15 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-5 space-y-3.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `p-4 rounded-2xl border transition-colors ${isAccountVerified ? "bg-emerald-500/10 border-emerald-400/35" : "bg-white/[0.03] border-white/10"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GreenTickIcon, { size: "lg" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1 min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 flex-wrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-black text-emerald-300",
											children: "Green Tick • Verified Account"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `px-2 py-0.5 rounded-full text-[9.5px] font-black uppercase tracking-wider ${isAccountVerified ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40" : "bg-zinc-800 text-zinc-400 border border-white/10"}`,
											children: isAccountVerified ? "Active" : "Not Verified"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11.5px] text-zinc-300 mt-1.5 leading-relaxed",
										children: "Automatically awarded when a member completes official Alpha Mate account verification."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 mt-2 text-[10px] font-semibold text-emerald-300/90",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAccountVerified ? isOwnProfile ? "Your account is verified — Green Tick is automatically active." : "This account has completed automatic verification." : "Complete email or Google account verification to receive automatically." })]
									})
								]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `p-4 rounded-2xl border transition-colors ${isBlueTickVerified ? "bg-sky-500/12 border-sky-400/40" : "bg-white/[0.03] border-white/10"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BlueTickIcon, { size: "lg" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1 min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 flex-wrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-black text-sky-300",
											children: "Blue Tick • Official Respect Badge"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `px-2 py-0.5 rounded-full text-[9.5px] font-black uppercase tracking-wider ${isBlueTickVerified ? "bg-sky-500/20 text-sky-300 border border-sky-400/40" : "bg-zinc-800 text-zinc-400 border border-white/10"}`,
											children: isBlueTickVerified ? "Active • Admin" : "Admin Only"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11.5px] text-zinc-300 mt-1.5 leading-relaxed",
										children: "Exclusive respect honor awarded by Alpha Mate Admin to distinguished Hosts and top Gifters."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 mt-2 text-[10px] font-semibold text-sky-300/90",
										children: [isBlueTickVerified ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-3.5 h-3.5 shrink-0 text-sky-300" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5 shrink-0 text-sky-400/80" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBlueTickVerified ? "Granted by Alpha Mate Admin as an official Host / Gifter respect honor." : "Cannot be self-enabled — granted exclusively by Alpha Mate Admin." })]
									})
								]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "w-full h-11 rounded-2xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-black shadow-lg shadow-[#7928CA]/25 hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer",
						children: "Got It"
					})
				]
			})]
		})
	});
};
// src/components/badges/VerificationBadge.tsx
var POSITION_CLASSES = {
	"bottom-center": "absolute -bottom-2.5 left-1/2 -translate-x-1/2 z-30",
	"bottom-right": "absolute -bottom-1 -right-1 z-30",
	"right-adjacent": "absolute top-1/2 -translate-y-1/2 left-full ml-1.5 z-30",
	inline: "relative inline-flex"
};
/**
* Reusable `VerificationBadge` overlay designed to attach directly to a profile picture container.
* Uses absolute positioning by default so the Green (verified) and Blue (respected) ticks follow
* the profile image's layout structure without disturbing surrounding header elements.
*/
var VerificationBadge = ({ isVerified = false, isRespected = false, size = "md", position = "bottom-center", onClick, className = "" }) => {
	if (!isVerified && !isRespected) return null;
	const renderBadgeButton = (kind, title, ariaLabel, icon) => {
		if (onClick) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: (e) => {
				e.stopPropagation();
				onClick(kind);
			},
			title,
			"aria-label": ariaLabel,
			className: "inline-flex items-center justify-center rounded-full hover:scale-110 active:scale-95 transition-transform cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/30",
			children: icon
		}, kind);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			title,
			"aria-label": ariaLabel,
			className: "inline-flex items-center justify-center",
			children: icon
		}, kind);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `${POSITION_CLASSES[position]} inline-flex items-center justify-center gap-1 px-1.5 py-0.5 rounded-full bg-[#120B22]/95 backdrop-blur-md border border-white/15 shadow-lg shadow-black/60 whitespace-nowrap ${className}`,
		children: [isVerified && renderBadgeButton("verified", "Green Tick — Verified Account (Automatic)", "Verified Account Green Tick", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GreenTickIcon, { size })), isRespected && renderBadgeButton("respected", "Blue Tick — Official Respect Badge (Admin Granted for Hosts & Gifters)", "Official Blue Tick Respect Badge", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BlueTickIcon, { size }))]
	});
};
// src/utils/bioLinkHelper.tsx
/**
* Matches valid external URLs in profile bios:
* - Full http(s):// URLs (e.g., https://whatsapp.com/channel/..., https://instagram.com/...)
* - www. domains (e.g., www.youtube.com/...)
* - Common bare social / channel links (whatsapp.com/channel/..., wa.me/..., t.me/..., instagram.com/..., youtube.com/..., youtu.be/..., tiktok.com/..., facebook.com/..., x.com/..., discord.gg/...)
*/
var BIO_LINK_REGEX = /((?:https?:\/\/|www\.)[^\s<>"'`]+|(?:whatsapp\.com\/channel\/|chat\.whatsapp\.com\/|wa\.me\/|t\.me\/|instagram\.com\/|youtube\.com\/|youtu\.be\/|tiktok\.com\/|facebook\.com\/|x\.com\/|discord\.gg\/)[^\s<>"'`]+)/gi;
var TRAILING_PUNCTUATION_REGEX = /[),.!?;:'"\]}]+$/;
/**
* Safely normalizes and validates a user-supplied bio link.
* Strictly allows ONLY `http:` and `https:` URLs; blocks `javascript:`, `data:`, `vbscript:`, etc.
*/
function normalizeSafeBioUrl(raw) {
	const trimmed = String(raw || "").trim();
	if (!trimmed) return null;
	const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
	try {
		const parsed = new URL(candidate);
		if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
		if (!parsed.hostname || !parsed.hostname.includes(".")) return null;
		return parsed.toString();
	} catch {
		return null;
	}
}
function openExternalBioLink(href, event) {
	if (event) event.stopPropagation();
	const safeHref = normalizeSafeBioUrl(href);
	if (!safeHref) return;
	try {
		if (Capacitor.isNativePlatform()) {
			if (!window.open(safeHref, "_system")) window.open(safeHref, "_blank", "noopener,noreferrer");
			return;
		}
		window.open(safeHref, "_blank", "noopener,noreferrer");
	} catch {}
}
/**
* Renders profile bio text with clickable, safely validated external hyperlinks.
* Preserves whitespace/newlines and never injects raw HTML.
*/
var LinkedBioText = ({ text, className = "", linkClassName = "text-sky-400 hover:text-sky-300 underline decoration-sky-400/60 underline-offset-2 break-all cursor-pointer font-medium" }) => {
	const rawText = String(text || "");
	if (!rawText) return null;
	const nodes = [];
	let lastIndex = 0;
	const regex = new RegExp(BIO_LINK_REGEX.source, "gi");
	let match;
	let keyCounter = 0;
	while ((match = regex.exec(rawText)) !== null) {
		const start = match.index;
		const rawMatched = match[0];
		if (start > lastIndex) nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: rawText.slice(lastIndex, start) }, `txt-${keyCounter++}`));
		let urlPart = rawMatched;
		let trailingPart = "";
		const trailingMatch = urlPart.match(TRAILING_PUNCTUATION_REGEX);
		if (trailingMatch) {
			trailingPart = trailingMatch[0];
			urlPart = urlPart.slice(0, urlPart.length - trailingPart.length);
		}
		const safeHref = normalizeSafeBioUrl(urlPart);
		if (safeHref) nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href: safeHref,
			target: "_blank",
			rel: "noopener noreferrer",
			onClick: (e) => {
				e.preventDefault();
				openExternalBioLink(safeHref, e);
			},
			className: linkClassName,
			title: safeHref,
			children: urlPart
		}, `lnk-${keyCounter++}`));
		else nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: urlPart }, `raw-${keyCounter++}`));
		if (trailingPart) nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: trailingPart }, `tr-${keyCounter++}`));
		lastIndex = start + rawMatched.length;
	}
	if (lastIndex < rawText.length) nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: rawText.slice(lastIndex) }, `end-${keyCounter++}`));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className,
		children: nodes
	});
};
// src/components/modals/PublicUserProfileModal.tsx
var PublicUserProfileModal = () => {
	const { viewingPublicUser, closePublicUserProfile, currentUser, followingUserIds, followerUserIds, toggleFollowUser, startDirectMessage, videos } = useApp();
	const [followBusy, setFollowBusy] = (0, import_react.useState)(false);
	const [copiedId, setCopiedId] = (0, import_react.useState)(false);
	const [counts, setCounts] = (0, import_react.useState)({
		followersCount: 0,
		followingCount: 0
	});
	const [creatorReels, setCreatorReels] = (0, import_react.useState)([]);
	const [badgeIds, setBadgeIds] = (0, import_react.useState)([]);
	const [liveProfile, setLiveProfile] = (0, import_react.useState)(null);
	const [showTicksInfo, setShowTicksInfo] = (0, import_react.useState)(false);
	const [playingVideo, setPlayingVideo] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!viewingPublicUser?.id) return;
		let cancelled = false;
		setLiveProfile(null);
		setBadgeIds(viewingPublicUser.equippedBadgeIds || []);
		setCounts({
			followersCount: Number(viewingPublicUser.followersCount ?? 0),
			followingCount: Number(viewingPublicUser.followingCount ?? 0)
		});
		getCachedUserProfileSnippet(viewingPublicUser.id).then((snippet) => {
			if (cancelled || !snippet) return;
			setLiveProfile((prev) => prev || snippet);
			if (Array.isArray(snippet.equippedBadgeIds) && snippet.equippedBadgeIds.length > 0) setBadgeIds((prev) => prev.length > 0 ? prev : snippet.equippedBadgeIds || []);
			setCounts((prev) => ({
				followersCount: prev.followersCount || snippet.followersCount,
				followingCount: prev.followingCount || snippet.followingCount
			}));
		}).catch(() => {});
		cacheUserProfileSnippet(viewingPublicUser);
		fetchUserFollowCounts(viewingPublicUser.id).then((res) => {
			if (!cancelled) setCounts({
				followersCount: res.followersCount,
				followingCount: res.followingCount
			});
		}).catch(() => {});
		const unsubProfile = subscribeToPublicUserProfile(viewingPublicUser.id, (data) => {
			if (!cancelled && data) {
				setLiveProfile(data);
				if (Array.isArray(data.equippedBadgeIds)) setBadgeIds(data.equippedBadgeIds);
				cacheUserProfileSnippet({
					...viewingPublicUser,
					...data,
					id: viewingPublicUser.id
				});
			}
		});
		const unsubBadges = subscribeToUserBadgeStats(viewingPublicUser.id, (stats) => {
			if (!cancelled && stats?.equippedBadgeIds?.length) setBadgeIds(stats.equippedBadgeIds);
		});
		const unsubCreatorReels = subscribeToCreatorReels(viewingPublicUser.id, (reels) => {
			if (!cancelled) setCreatorReels(reels);
		});
		return () => {
			cancelled = true;
			unsubProfile();
			unsubBadges();
			unsubCreatorReels();
		};
	}, [viewingPublicUser]);
	if (!viewingPublicUser) return null;
	const profileUser = {
		...viewingPublicUser,
		displayName: String(liveProfile?.displayName || viewingPublicUser.displayName || "Alpha Mate"),
		username: String(liveProfile?.username || viewingPublicUser.username || "user"),
		uniqueId: String(liveProfile?.uniqueId || viewingPublicUser.uniqueId || viewingPublicUser.id),
		avatar: safeImageSrc(liveProfile?.avatar || liveProfile?.photoURL || viewingPublicUser.avatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png") || "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png",
		bio: liveProfile?.bio !== void 0 ? String(liveProfile.bio || "") : viewingPublicUser.bio || "",
		level: Math.max(0, Number(liveProfile?.level ?? viewingPublicUser.level ?? 0)),
		vipTier: Math.max(0, Number(liveProfile?.vipTier ?? viewingPublicUser.vipTier ?? 0)),
		isVerified: liveProfile ? resolveUserBlueTickVerified(liveProfile, Boolean(viewingPublicUser.isVerified)) : Boolean(viewingPublicUser.isVerified),
		isAccountVerified: liveProfile ? resolveUserGreenTickVerified(liveProfile, Boolean(viewingPublicUser.isAccountVerified || viewingPublicUser.greenTick)) : resolveUserGreenTickVerified(viewingPublicUser, false),
		countryFlag: liveProfile?.countryFlag ?? viewingPublicUser.countryFlag
	};
	const isMe = profileUser.id === currentUser.id;
	const isFollowing = followingUserIds.includes(profileUser.id);
	const followsMe = followerUserIds.includes(profileUser.id);
	const creatorVideoItems = [];
	const seenVideoIds = /* @__PURE__ */ new Set();
	creatorReels.forEach((r) => {
		if (seenVideoIds.has(r.id)) return;
		seenVideoIds.add(r.id);
		creatorVideoItems.push({
			id: r.id,
			title: r.title || "Uploaded Video",
			description: r.caption,
			videoUrl: r.videoUrl,
			thumbnail: r.thumbnailUrl,
			likes: Math.max(0, r.likesCount || 0),
			comments: Math.max(0, r.commentsCount || 0),
			views: Math.max(0, r.viewsCount || 0)
		});
	});
	videos.forEach((v) => {
		if (v.user.id === profileUser.id && !seenVideoIds.has(v.id)) {
			seenVideoIds.add(v.id);
			creatorVideoItems.push({
				id: v.id,
				title: v.title || "Uploaded Video",
				description: v.description,
				videoUrl: v.videoUrl,
				thumbnail: v.thumbnail,
				likes: Math.max(0, v.likes || 0),
				comments: Math.max(0, v.commentsCount || 0),
				views: Math.max(0, v.viewsCount || 0)
			});
		}
	});
	let totalCreatorLikes = 0;
	let totalCreatorComments = 0;
	let totalCreatorViews = 0;
	creatorVideoItems.forEach((entry) => {
		totalCreatorLikes += entry.likes;
		totalCreatorComments += entry.comments;
		totalCreatorViews += entry.views;
	});
	const handleToggleFollow = async () => {
		if (isMe || followBusy) return;
		setFollowBusy(true);
		try {
			const next = await toggleFollowUser(profileUser);
			setCounts((prev) => ({
				...prev,
				followersCount: Math.max(0, prev.followersCount + (next ? 1 : -1))
			}));
		} finally {
			setFollowBusy(false);
		}
	};
	const handleCopyId = async () => {
		await copyToClipboard(profileUser.uniqueId);
		setCopiedId(true);
		setTimeout(() => setCopiedId(false), 1800);
	};
	const handleMessage = async () => {
		const target = profileUser;
		closePublicUserProfile();
		await startDirectMessage(target);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": `${profileUser.displayName} profile`,
		className: "fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4",
		onClick: closePublicUserProfile,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				onClick: (e) => e.stopPropagation(),
				className: "w-full max-w-md max-h-[92dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#110A22] border border-[#A855F7]/35 shadow-2xl text-white",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative h-24 bg-gradient-to-r from-[#581C87] via-[#7928CA] to-[#EC4899]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: closePublicUserProfile,
						"aria-label": "Close profile",
						className: "absolute top-3 right-3 w-9 h-9 rounded-full bg-black/45 hover:bg-black/65 border border-white/15 flex items-center justify-center text-white cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 pb-6 -mt-10 relative",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-end justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative shrink-0 mb-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: safeImageSrc(profileUser.avatar, DEFAULT_AVATAR_URL),
										alt: profileUser.displayName,
										referrerPolicy: "no-referrer",
										className: "w-20 h-20 rounded-full object-cover border-4 border-[#110A22] shadow-xl bg-[#1A1033]"
									}),
									profileUser.countryFlag && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute top-0 right-0 text-sm bg-[#110A22] rounded-full px-1 shadow",
										children: profileUser.countryFlag
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationBadge, {
										isVerified: Boolean(profileUser.isAccountVerified),
										isRespected: Boolean(profileUser.isVerified),
										size: "sm",
										position: "bottom-center",
										onClick: () => setShowTicksInfo(true)
									})
								]
							}), !isMe && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 pb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: followBusy,
									onClick: handleToggleFollow,
									className: `min-h-[40px] px-4 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer active:scale-95 disabled:opacity-60 ${isFollowing ? "bg-white/10 hover:bg-white/15 border border-white/15 text-zinc-200" : followsMe ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/25" : "bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white shadow-lg shadow-[#EC4899]/25"}`,
									children: isFollowing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-3.5 h-3.5 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: followsMe ? "Friends" : "Following" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: followsMe ? "Follow Back" : "Follow" })] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleMessage,
									className: "min-h-[40px] px-3.5 rounded-xl bg-[#1E133B] hover:bg-[#2A1B52] border border-[#A855F7]/35 text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer active:scale-95",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3.5 h-3.5 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Chat" })]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 flex-wrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-lg font-black text-white",
										children: profileUser.displayName
									}), badgeIds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserBadgeStrip, {
										badgeIds,
										size: "sm"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 flex-wrap text-xs text-zinc-400",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["@", profileUser.username] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleCopyId,
											className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 font-mono text-[11px] cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["ID: ", profileUser.uniqueId] }), copiedId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3 h-3 text-zinc-400" })]
										})
									]
								}),
								followsMe && !isMe && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-bold text-emerald-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isFollowing ? "Mutual Friends" : "Follows you" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "auto",
									className: "text-xs text-zinc-300 pt-1 leading-relaxed break-words whitespace-pre-wrap",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinkedBioText, { text: profileUser.bio || "Alpha Mate Member" })
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 grid grid-cols-3 gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2.5 rounded-2xl bg-[#180E30] border border-white/10 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-black text-white tabular-nums",
										children: counts.followersCount.toLocaleString()
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[10px] text-zinc-400 flex items-center justify-center gap-1 mt-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Followers" })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2.5 rounded-2xl bg-[#180E30] border border-white/10 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-black text-white tabular-nums",
										children: counts.followingCount.toLocaleString()
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] text-zinc-400 mt-0.5",
										children: "Following"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2.5 rounded-2xl bg-[#180E30] border border-white/10 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-black text-amber-300 flex items-center justify-center gap-1",
										children: profileUser.vipTier > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["VIP ", profileUser.vipTier] })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Lv.", profileUser.level] })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] text-zinc-400 mt-0.5",
										children: profileUser.vipTier > 0 ? `Lv.${profileUser.level}` : "Tier Rank"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap gap-1.5",
							children: [
								(liveProfile?.country || profileUser.country) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/5 border border-white/10 text-[10.5px] text-zinc-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3 h-3 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [profileUser.countryFlag ? `${profileUser.countryFlag} ` : "", liveProfile?.country || profileUser.country] })]
								}),
								(liveProfile?.familyCrew || profileUser.familyCrew) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#7928CA]/20 border border-[#A855F7]/35 text-[10.5px] text-purple-200 font-semibold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-3 h-3 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: liveProfile?.familyCrew || profileUser.familyCrew })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-500/15 border border-amber-400/30 text-[10.5px] text-amber-200 font-semibold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, { className: "w-3 h-3 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [creatorVideoItems.length, " Uploaded Videos"] })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2.5 grid grid-cols-4 gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2 rounded-2xl bg-[#180E30]/80 border border-white/10 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-black text-amber-300 tabular-nums",
										children: formatGiftNumber(creatorVideoItems.length)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[9.5px] text-zinc-400 flex items-center justify-center gap-0.5 mt-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, { className: "w-2.5 h-2.5 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Videos" })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2 rounded-2xl bg-[#180E30]/80 border border-white/10 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-black text-rose-300 tabular-nums",
										children: formatGiftNumber(totalCreatorLikes)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[9.5px] text-zinc-400 flex items-center justify-center gap-0.5 mt-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-2.5 h-2.5 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Likes" })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2 rounded-2xl bg-[#180E30]/80 border border-white/10 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-black text-cyan-200 tabular-nums",
										children: formatGiftNumber(totalCreatorViews)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[9.5px] text-zinc-400 flex items-center justify-center gap-0.5 mt-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-2.5 h-2.5 text-cyan-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Views" })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2 rounded-2xl bg-[#180E30]/80 border border-white/10 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-black text-purple-200 tabular-nums",
										children: formatGiftNumber(totalCreatorComments)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[9.5px] text-zinc-400 flex items-center justify-center gap-0.5 mt-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-2.5 h-2.5 text-purple-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Replies" })]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-xs font-black uppercase tracking-wider text-zinc-300 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, { className: "w-3.5 h-3.5 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Uploaded Videos (",
										creatorVideoItems.length,
										")"
									] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-zinc-500",
									children: "Tap to watch"
								})]
							}), creatorVideoItems.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "py-5 px-3 rounded-2xl bg-[#180E30]/60 border border-white/5 text-center text-[11px] text-zinc-400",
								children: "No uploaded videos yet."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-2",
								children: creatorVideoItems.map((vid) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setPlayingVideo(vid),
									className: "relative aspect-[3/4] rounded-xl overflow-hidden bg-[#180E30] border border-white/10 hover:border-[#EC4899]/60 group text-left cursor-pointer",
									children: [
										vid.thumbnail ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: safeImageSrc(vid.thumbnail, DEFAULT_AVATAR_URL),
											alt: vid.title,
											className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
										}) : vid.videoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
											src: vid.videoUrl,
											muted: true,
											playsInline: true,
											preload: "metadata",
											className: "w-full h-full object-cover"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-full h-full flex items-center justify-center bg-[#211340]",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, { className: "w-6 h-6 text-zinc-500" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/60 flex items-center justify-center text-white",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3 h-3 fill-white" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute bottom-1.5 left-1.5 right-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] font-bold text-white truncate",
												children: vid.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 text-[9px] text-zinc-300",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["👁 ", formatGiftNumber(vid.views)] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["♥ ", formatGiftNumber(vid.likes)] })]
											})]
										})
									]
								}, vid.id))
							})]
						})
					]
				})]
			}),
			playingVideo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onClick: () => setPlayingVideo(null),
				className: "fixed inset-0 z-[70] bg-black/95 backdrop-blur-md flex items-center justify-center p-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "w-full max-w-md rounded-3xl bg-[#110A22] border border-[#A855F7]/40 overflow-hidden shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-3 flex items-center justify-between border-b border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-xs font-black text-white truncate",
									children: playingVideo.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[10px] text-zinc-400 truncate",
									children: [
										profileUser.displayName,
										" • 👁 ",
										formatGiftNumber(playingVideo.views),
										" • ♥",
										" ",
										formatGiftNumber(playingVideo.likes)
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPlayingVideo(null),
								className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "bg-black aspect-[9/14] max-h-[70dvh] flex items-center justify-center",
							children: playingVideo.videoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								src: playingVideo.videoUrl,
								poster: playingVideo.thumbnail,
								controls: true,
								autoPlay: true,
								playsInline: true,
								className: "w-full h-full object-contain"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-center p-6 text-xs text-zinc-400",
								children: "Video file preview unavailable."
							})
						}),
						playingVideo.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-4 py-2.5 text-[11px] text-zinc-300 border-t border-white/10",
							children: playingVideo.description
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationTicksInfoModal, {
				isOpen: showTicksInfo,
				onClose: () => setShowTicksInfo(false),
				displayName: profileUser.displayName,
				isAccountVerified: Boolean(profileUser.isAccountVerified),
				isBlueTickVerified: Boolean(profileUser.isVerified),
				isOwnProfile: isMe
			})
		]
	});
};
// src/components/modals/ProfileRegistrationModal.tsx
var PRESET_DP_AVATARS = [
	"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
	"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
	"https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
	"https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
	"https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
	"https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80"
];
function computeAgeFromDob(dobStr) {
	if (!dobStr) return 22;
	const birth = new Date(dobStr);
	if (Number.isNaN(birth.getTime())) return 22;
	const today = /* @__PURE__ */ new Date();
	let age = today.getFullYear() - birth.getFullYear();
	const m = today.getMonth() - birth.getMonth();
	if (m < 0 || m === 0 && today.getDate() < birth.getDate()) age -= 1;
	return Math.max(1, age);
}
function buildDobFromAge(targetAge, existingDob) {
	const safeAge = Math.min(99, Math.max(18, Math.floor(targetAge || 22)));
	const targetYear = (/* @__PURE__ */ new Date()).getFullYear() - safeAge;
	const parts = existingDob.split("-");
	return `${targetYear}-${parts[1] && /^\d{2}$/.test(parts[1]) ? parts[1] : "06"}-${parts[2] && /^\d{2}$/.test(parts[2]) ? parts[2] : "15"}`;
}
var ProfileRegistrationModal = () => {
	const { currentScreen, isAuthenticated, firebaseUser, isEmailVerified, currentUser, needsProfileRegistration, completeInAppProfileRegistration, checkUsernameAvailable, savedAccounts, setShowAccountSwitcherModal } = useApp();
	const isOpen = Boolean(isAuthenticated && firebaseUser && isEmailVerified && needsProfileRegistration && !(currentScreen === "splash" || currentScreen === "welcome" || currentScreen === "register" || currentScreen === "signin" || currentScreen === "privacy_policy" || currentScreen === "terms_conditions" || currentScreen === "delete_account" || currentScreen === "account_recovery"));
	const galleryInputRef = (0, import_react.useRef)(null);
	const cameraInputRef = (0, import_react.useRef)(null);
	const [avatar, setAvatar] = (0, import_react.useState)(currentUser.avatar || PRESET_DP_AVATARS[0]);
	const [displayName, setDisplayName] = (0, import_react.useState)("");
	const [username, setUsername] = (0, import_react.useState)("");
	const [gender, setGender] = (0, import_react.useState)("male");
	const [dob, setDob] = (0, import_react.useState)("2002-06-15");
	const [ageInput, setAgeInput] = (0, import_react.useState)("24");
	const [bio, setBio] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirmPassword, setConfirmPassword] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [usernameStatus, setUsernameStatus] = (0, import_react.useState)("idle");
	const [isUploadingDp, setIsUploadingDp] = (0, import_react.useState)(false);
	const [isSaving, setIsSaving] = (0, import_react.useState)(false);
	const [errorMessage, setErrorMessage] = (0, import_react.useState)("");
	const requiresPasswordCreation = !currentUser.hasPassword;
	(0, import_react.useEffect)(() => {
		if (!isOpen || !firebaseUser?.uid) return;
		setAvatar(currentUser.avatar || firebaseUser.photoURL || PRESET_DP_AVATARS[0]);
		const initialName = currentUser.displayName && currentUser.displayName !== "Alpha Mate" ? currentUser.displayName : firebaseUser.displayName || "";
		setDisplayName(initialName);
		const initialUsername = (currentUser.username || "").toLowerCase().replace(/[^a-z0-9_]/g, "");
		setUsername(initialUsername);
		const initialDob = currentUser.dob || "2002-06-15";
		setDob(initialDob);
		setAgeInput(String(currentUser.age || computeAgeFromDob(initialDob)));
		if (currentUser.gender === "male" || currentUser.gender === "female" || currentUser.gender === "other") setGender(currentUser.gender);
		setBio(currentUser.bio && currentUser.bio !== "🌟 Alpha Mate VIP Member | LIVE • PARTY • SOCIAL 💜" ? currentUser.bio : "");
		setPassword("");
		setConfirmPassword("");
		setErrorMessage("");
	}, [isOpen, firebaseUser?.uid]);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		const clean = username.trim().toLowerCase().replace(/[^a-z0-9_]/g, "");
		if (clean.length < 3) {
			setUsernameStatus("idle");
			return;
		}
		let cancelled = false;
		setUsernameStatus("checking");
		const timer = window.setTimeout(async () => {
			const ok = await checkUsernameAvailable(clean);
			if (!cancelled) setUsernameStatus(ok ? "available" : "taken");
		}, 350);
		return () => {
			cancelled = true;
			window.clearTimeout(timer);
		};
	}, [
		username,
		isOpen,
		checkUsernameAvailable
	]);
	if (!isOpen) return null;
	const handleDpFileChange = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		setIsUploadingDp(true);
		setErrorMessage("");
		try {
			const compressed = await compressImage(file, 420, 420, .78);
			setAvatar(compressed);
		} catch {
			setErrorMessage("Could not process selected photo. Please try another image.");
		} finally {
			setIsUploadingDp(false);
			e.target.value = "";
		}
	};
	const handleDobChange = (nextDob) => {
		setDob(nextDob);
		if (nextDob) {
			const calculated = computeAgeFromDob(nextDob);
			setAgeInput(String(calculated));
		}
	};
	const handleAgeChange = (rawVal) => {
		const digits = rawVal.replace(/\D/g, "").slice(0, 2);
		setAgeInput(digits);
		const num = Number(digits);
		if (num >= 18 && num <= 99) setDob(buildDobFromAge(num, dob));
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		setErrorMessage("");
		const cleanName = displayName.trim();
		const cleanUsername = username.trim().toLowerCase().replace(/[^a-z0-9_]/g, "");
		const numericAge = Number(ageInput) || computeAgeFromDob(dob);
		if (cleanName.length < 2) {
			setErrorMessage("Please enter your Name (at least 2 characters).");
			return;
		}
		if (cleanUsername.length < 3) {
			setErrorMessage("Username must be at least 3 letters or numbers.");
			return;
		}
		if (usernameStatus === "taken") {
			setErrorMessage(`@${cleanUsername} is already in use. Please pick another username.`);
			return;
		}
		if (!dob || numericAge < 18) {
			setErrorMessage("You must be 18 years or older to register on Alpha Mate.");
			return;
		}
		if (!bio.trim()) {
			setErrorMessage("Please write a short profile description / bio.");
			return;
		}
		if (requiresPasswordCreation) {
			if (password.length < 6) {
				setErrorMessage("Please create a password with at least 6 characters.");
				return;
			}
			if (password !== confirmPassword) {
				setErrorMessage("Password and Confirm Password do not match.");
				return;
			}
		}
		setIsSaving(true);
		try {
			const res = await completeInAppProfileRegistration({
				avatar,
				displayName: cleanName,
				username: cleanUsername,
				gender,
				dob,
				age: numericAge,
				bio: bio.trim(),
				password: requiresPasswordCreation ? password : void 0
			});
			if (!res.success) setErrorMessage(res.error || "Could not save your registration details. Please try again.");
		} catch (err) {
			setErrorMessage(err?.message || "Registration failed. Please check your connection.");
		} finally {
			setIsSaving(false);
		}
	};
	const maxAdultDate = (() => {
		const d = /* @__PURE__ */ new Date();
		d.setFullYear(d.getFullYear() - 18);
		return d.toISOString().split("T")[0];
	})();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 bg-[#09070F]/95 backdrop-blur-xl flex items-center justify-center p-3 sm:p-4 overflow-y-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: galleryInputRef,
				type: "file",
				accept: "image/*",
				className: "hidden",
				onChange: handleDpFileChange
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: cameraInputRef,
				type: "file",
				accept: "image/*",
				capture: "user",
				className: "hidden",
				onChange: handleDpFileChange
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md max-h-[92dvh] overflow-y-auto scrollbar-none rounded-3xl bg-[#120B22] border border-[#A855F7]/35 shadow-2xl shadow-[#7928CA]/30 p-5 text-white my-auto",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3 pb-3.5 border-b border-white/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-bold uppercase tracking-wider text-[#C084FC]",
							children: "Complete Official Profile"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-black text-white mt-0.5",
							children: "Set Up Your Alpha Mate ID"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-zinc-400 mt-0.5 truncate max-w-[250px]",
							children: [
								firebaseUser?.email || currentUser.email,
								" • ID: ",
								currentUser.uniqueId
							]
						})
					] }), savedAccounts.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setShowAccountSwitcherModal(true),
						className: "min-h-[44px] px-3 rounded-xl bg-[#1E1338] hover:bg-[#28194A] border border-[#A855F7]/30 text-[11px] font-bold text-purple-200 flex items-center gap-1.5 shrink-0 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Switch" })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmit,
					className: "mt-4 space-y-3.5",
					children: [
						errorMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-xl bg-rose-500/10 border border-rose-500/40 text-rose-200 text-xs flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0 text-rose-400 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMessage })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl bg-[#170F2C] border border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative w-20 h-20 rounded-full p-0.5 bg-gradient-to-tr from-[#7928CA] via-[#A855F7] to-[#EC4899] shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: safeImageSrc(avatar, DEFAULT_AVATAR_URL),
										alt: "Profile DP",
										referrerPolicy: "no-referrer",
										className: "w-full h-full rounded-full object-cover bg-[#09070F]"
									}), isUploadingDp && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute inset-0 rounded-full bg-black/70 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-5 h-5 text-white animate-spin" })
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1 min-w-0 space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold text-white block",
										children: "Select Profile Picture (DP)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-zinc-400",
										children: "Upload from Gallery, Camera, or pick below"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => galleryInputRef.current?.click(),
											className: "flex-1 min-h-[44px] px-3 rounded-xl bg-[#251745] hover:bg-[#311E5B] border border-[#A855F7]/40 text-xs font-bold text-white flex items-center justify-center gap-1.5 cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-3.5 h-3.5 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Gallery" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => cameraInputRef.current?.click(),
											className: "flex-1 min-h-[44px] px-3 rounded-xl bg-[#251745] hover:bg-[#311E5B] border border-[#EC4899]/40 text-xs font-bold text-white flex items-center justify-center gap-1.5 cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-3.5 h-3.5 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Camera" })]
										})]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-6 gap-2 mt-3 pt-3 border-t border-white/5",
								children: PRESET_DP_AVATARS.map((presetUrl, idx) => {
									const selected = avatar === presetUrl;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setAvatar(presetUrl),
										className: `relative aspect-square min-h-[44px] rounded-xl overflow-hidden border-2 transition cursor-pointer ${selected ? "border-[#EC4899] shadow-md shadow-[#EC4899]/40" : "border-white/10 opacity-75 hover:opacity-100"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: presetUrl,
											alt: `Avatar option ${idx + 1}`,
											referrerPolicy: "no-referrer",
											className: "w-full h-full object-cover"
										}), selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute inset-0 bg-[#EC4899]/25 flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-white stroke-[3]" })
										})]
									}, idx);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-bold uppercase tracking-wider text-purple-200",
								children: "Full Name / Display Name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-zinc-500",
								children: "Changes every 7 days later"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								maxLength: 32,
								placeholder: "Enter your display name",
								value: displayName,
								onChange: (e) => setDisplayName(e.target.value),
								className: "w-full min-h-[44px] pl-10 pr-3.5 rounded-xl bg-[#18102E] border border-[#A855F7]/30 text-white placeholder-zinc-500 text-xs sm:text-sm focus:border-[#EC4899] focus:outline-none"
							})]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-bold uppercase tracking-wider text-purple-200",
								children: "Unique Username"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-zinc-500",
								children: "Changes every 30 days later"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AtSign, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									maxLength: 24,
									placeholder: "username",
									value: username,
									onChange: (e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, "")),
									className: "w-full min-h-[44px] pl-10 pr-24 rounded-xl bg-[#18102E] border border-[#A855F7]/30 text-white placeholder-zinc-500 text-xs sm:text-sm focus:border-[#EC4899] focus:outline-none"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold",
									children: [
										usernameStatus === "checking" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-400",
											children: "Checking..."
										}),
										usernameStatus === "available" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-emerald-400 flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), " Available"]
										}),
										usernameStatus === "taken" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-rose-400",
											children: "Taken"
										})
									]
								})
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-[11px] font-bold uppercase tracking-wider text-purple-200 block mb-1.5",
							children: "Select Gender"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-3 gap-2",
							children: [
								{
									id: "male",
									label: "Male"
								},
								{
									id: "female",
									label: "Female"
								},
								{
									id: "other",
									label: "Other"
								}
							].map((opt) => {
								const active = gender === opt.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setGender(opt.id),
									className: `min-h-[44px] rounded-xl border text-xs font-bold transition cursor-pointer ${active ? "bg-gradient-to-r from-[#7928CA] to-[#EC4899] border-[#EC4899] text-white shadow-md shadow-[#7928CA]/30" : "bg-[#18102E] border-white/10 text-zinc-300 hover:text-white"}`,
									children: opt.label
								}, opt.id);
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-bold uppercase tracking-wider text-purple-200 block mb-1",
								children: "Age (18+)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 18,
								max: 99,
								value: ageInput,
								onChange: (e) => handleAgeChange(e.target.value),
								className: "w-full min-h-[44px] px-3 rounded-xl bg-[#18102E] border border-[#A855F7]/30 text-white text-center font-bold text-sm focus:border-[#EC4899] focus:outline-none"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold uppercase tracking-wider text-purple-200 block mb-1",
									children: "Date of Birth"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "date",
										max: maxAdultDate,
										value: dob,
										onChange: (e) => handleDobChange(e.target.value),
										className: "w-full min-h-[44px] pl-9 pr-3 rounded-xl bg-[#18102E] border border-[#A855F7]/30 text-white text-xs focus:border-[#EC4899] focus:outline-none"
									})]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-[11px] font-bold uppercase tracking-wider text-purple-200 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3.5 h-3.5 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Description / Bio" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[10px] text-zinc-500",
								children: [bio.length, "/160"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 2,
							maxLength: 160,
							placeholder: "Tell everyone about yourself, music, live streams & party vibes...",
							value: bio,
							onChange: (e) => setBio(e.target.value),
							className: "w-full p-3 rounded-xl bg-[#18102E] border border-[#A855F7]/30 text-white placeholder-zinc-500 text-xs leading-relaxed resize-none focus:border-[#EC4899] focus:outline-none"
						})] }),
						requiresPasswordCreation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl bg-[#18102E] border border-[#A855F7]/35 space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-bold text-white flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-[#EC4899]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Create Account Password" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-zinc-400 mt-0.5 leading-snug",
									children: [
										"Save a password so next time you can open this exact same ID via either",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-purple-200",
											children: "Email + Password"
										}),
										" or",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-purple-200",
											children: "Continue with Google"
										}),
										"."
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: showPassword ? "text" : "password",
											placeholder: "Create password (min 6 characters)",
											value: password,
											onChange: (e) => setPassword(e.target.value),
											className: "w-full min-h-[44px] pl-10 pr-11 rounded-xl bg-[#110A22] border border-white/15 text-white placeholder-zinc-500 text-xs focus:border-[#EC4899] focus:outline-none"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setShowPassword((v) => !v),
											className: "absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer",
											children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" })
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: showPassword ? "text" : "password",
										placeholder: "Confirm password",
										value: confirmPassword,
										onChange: (e) => setConfirmPassword(e.target.value),
										className: "w-full min-h-[44px] pl-10 pr-3.5 rounded-xl bg-[#110A22] border border-white/15 text-white placeholder-zinc-500 text-xs focus:border-[#EC4899] focus:outline-none"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: isSaving || isUploadingDp,
							className: "w-full min-h-[48px] rounded-2xl bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] text-white font-extrabold text-sm shadow-xl shadow-[#7928CA]/40 hover:brightness-105 active:scale-[0.99] transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60",
							children: isSaving ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Saving Permanent Profile..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save Profile & Enter Alpha Mate" })] })
						})
					]
				})]
			})
		]
	});
};
// src/components/modals/AccountSwitcherModal.tsx
var AccountSwitcherModal = () => {
	const { showAccountSwitcherModal, setShowAccountSwitcherModal, savedAccounts, maxSavedAccounts, currentUser, firebaseUser, isAuthenticated, switchAccount, startAddAccountFlow, removeSavedAccount } = useApp();
	const [switchingUid, setSwitchingUid] = (0, import_react.useState)(null);
	const [removingUid, setRemovingUid] = (0, import_react.useState)(null);
	const [errorMessage, setErrorMessage] = (0, import_react.useState)("");
	if (!showAccountSwitcherModal) return null;
	const activeUid = isAuthenticated ? firebaseUser?.uid || currentUser?.id : "";
	const slotsRemaining = Math.max(0, maxSavedAccounts - savedAccounts.length);
	const handleSelectAccount = async (uid) => {
		setErrorMessage("");
		if (uid === activeUid && isAuthenticated) {
			setShowAccountSwitcherModal(false);
			return;
		}
		setSwitchingUid(uid);
		try {
			const res = await switchAccount(uid);
			if (!res.success) setErrorMessage(res.error || "Could not switch to this account automatically. Please sign in once to refresh it.");
		} finally {
			setSwitchingUid(null);
		}
	};
	const handleAddAccount = async (mode) => {
		setErrorMessage("");
		const res = await startAddAccountFlow(mode);
		if (!res.success && res.error) setErrorMessage(res.error);
	};
	const handleRemoveSlot = async (e, uid) => {
		e.stopPropagation();
		setErrorMessage("");
		setRemovingUid(uid);
		try {
			await removeSavedAccount(uid);
		} finally {
			setRemovingUid(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4",
		onClick: () => setShowAccountSwitcherModal(false),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-[#120B22] border-t sm:border border-[#A855F7]/35 shadow-2xl shadow-[#7928CA]/30 p-5 text-white max-h-[88dvh] overflow-y-auto",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between pb-3.5 border-b border-white/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-2xl bg-gradient-to-br from-[#7928CA] to-[#EC4899] flex items-center justify-center shadow-lg shadow-[#7928CA]/30",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-5 h-5 text-white" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-black text-white",
							children: "Switch Account"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-zinc-400",
							children: [
								savedAccounts.length,
								" / ",
								maxSavedAccounts,
								" accounts saved • Instant 1-tap switch"
							]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setShowAccountSwitcherModal(false),
						className: "w-11 h-11 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer",
						"aria-label": "Close Switch Account",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
					})]
				}),
				errorMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3.5 p-3 rounded-xl bg-rose-500/10 border border-rose-500/40 text-rose-200 text-xs flex items-start gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0 text-rose-400 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMessage })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 space-y-2.5",
					children: savedAccounts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 rounded-2xl bg-[#18102E] border border-white/10 text-center text-xs text-zinc-400",
						children: [
							"No saved accounts yet. Sign up or log in below to add up to ",
							maxSavedAccounts,
							" accounts."
						]
					}) : savedAccounts.map((acc) => {
						const isCurrent = acc.uid === activeUid && isAuthenticated;
						const isBusy = switchingUid === acc.uid;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							role: "button",
							tabIndex: 0,
							onClick: () => !switchingUid && handleSelectAccount(acc.uid),
							onKeyDown: (e) => {
								if (e.key === "Enter" || e.key === " ") {
									e.preventDefault();
									if (!switchingUid) handleSelectAccount(acc.uid);
								}
							},
							className: `w-full min-h-[68px] p-3 rounded-2xl border transition flex items-center justify-between gap-3 cursor-pointer ${isCurrent ? "bg-gradient-to-r from-[#241445] to-[#1A0F33] border-[#EC4899]/70 shadow-lg shadow-[#7928CA]/20" : "bg-[#170F2C] hover:bg-[#21153E] border-white/10 hover:border-[#A855F7]/50"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative w-12 h-12 rounded-full p-0.5 bg-gradient-to-tr from-[#7928CA] to-[#EC4899] shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: acc.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
										alt: acc.displayName,
										referrerPolicy: "no-referrer",
										className: "w-full h-full rounded-full object-cover bg-[#09070F]"
									}), isCurrent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#120B22]" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 text-left",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-extrabold text-white truncate",
												children: acc.displayName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[10px] font-bold text-[#C084FC] shrink-0",
												children: ["Lv.", acc.level || 1]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[11px] text-zinc-400 truncate",
											children: [
												"@",
												acc.username,
												" • ",
												acc.uniqueId
											]
										}),
										acc.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-zinc-500 truncate",
											children: acc.email
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-1.5 shrink-0",
								children: isBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-3 py-1.5 rounded-xl bg-[#7928CA]/30 text-xs font-bold text-purple-200 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Switching" })]
								}) : isCurrent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-2.5 py-1 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-[11px] font-bold text-emerald-300 flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Active" })]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-2.5 py-1.5 rounded-xl bg-[#29184D] border border-[#A855F7]/35 text-[11px] font-bold text-purple-200",
									children: "Switch"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: (e) => handleRemoveSlot(e, acc.uid),
									disabled: removingUid === acc.uid,
									title: "Remove from device",
									className: "w-11 h-11 rounded-xl bg-white/5 hover:bg-rose-500/20 text-zinc-400 hover:text-rose-300 flex items-center justify-center transition cursor-pointer",
									children: removingUid === acc.uid ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
								})] })
							})]
						}, acc.uid);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 pt-3.5 border-t border-white/10 space-y-2.5",
					children: [slotsRemaining > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => handleAddAccount("register"),
						className: "w-full min-h-[48px] rounded-2xl bg-gradient-to-r from-[#7928CA] via-[#9333EA] to-[#EC4899] text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-[#7928CA]/35 hover:brightness-105 active:scale-[0.99] transition flex items-center justify-center gap-2 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 stroke-[2.5]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Add & Sign Up New Account (",
							savedAccounts.length,
							"/",
							maxSavedAccounts,
							")"
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => handleAddAccount("signin"),
						className: "w-full min-h-[44px] rounded-2xl bg-[#1A1032] hover:bg-[#231642] border border-[#A855F7]/35 text-xs font-bold text-purple-200 flex items-center justify-center gap-2 transition cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "w-4 h-4 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Log Into Existing Account" })]
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 rounded-2xl bg-amber-500/10 border border-amber-400/30 text-amber-200 text-xs text-center",
						children: [
							"All ",
							maxSavedAccounts,
							" account slots are active on this device. Tap any account above to switch instantly without a password, or remove an inactive slot to add another."
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-center gap-1.5 text-[11px] text-zinc-400 pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5 text-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "No password or OTP required when switching between your 5 saved IDs" })]
					})]
				})
			]
		})
	});
};
// src/components/moderation/FeatureRestrictionScreen.tsx
var FeatureRestrictionScreen = ({ scope, detail, isModal = false, onClose }) => {
	const [nowMs, setNowMs] = (0, import_react.useState)(() => Date.now());
	const isLive = scope === "live";
	const hasTemporaryExpiry = Boolean(!detail.isPermanent && detail.expiresAtMs && detail.expiresAtMs > 0);
	(0, import_react.useEffect)(() => {
		if (!hasTemporaryExpiry) return;
		const timer = setInterval(() => setNowMs(Date.now()), 1e3);
		return () => clearInterval(timer);
	}, [hasTemporaryExpiry]);
	const remainingLabel = hasTemporaryExpiry ? formatRemainingTime(detail.expiresAtMs, nowMs) : null;
	const heading = isLive ? "YOUR LIVE ACCESS HAS BEEN SUSPENDED" : "YOUR PARTY ACCESS HAS BEEN RESTRICTED";
	const subtitle = isLive ? "Live streaming access is currently disabled for your account. Other Alpha Mate features such as Chat, Wallet, Profile, and Moments remain available." : "Creating and joining Party Rooms is currently disabled for your account. Other Alpha Mate features remain available.";
	const cardBody = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full max-w-md mx-auto rounded-3xl bg-[#130B24] border border-rose-500/35 shadow-2xl overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative px-5 pt-6 pb-4 bg-gradient-to-b from-rose-600/20 via-[#180E2E] to-[#130B24] border-b border-white/10 text-center",
			children: [
				isModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					"aria-label": "Close restriction details",
					className: "absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-200 cursor-pointer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-rose-500/25 to-amber-500/20 border border-rose-400/40 flex items-center justify-center text-rose-300 shadow-lg mb-3",
					children: isLive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-7 h-7" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-7 h-7" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/15 border border-rose-400/35 text-rose-300 text-[10px] font-black uppercase tracking-wider",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: detail.currentStatus })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-black text-white tracking-tight mt-2 leading-snug",
					children: heading
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-400 mt-1.5 leading-relaxed",
					children: subtitle
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-5 space-y-4",
			children: [
				hasTemporaryExpiry && remainingLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-amber-500/10 border border-amber-400/35 p-3.5 text-center space-y-0.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] font-black uppercase tracking-widest text-amber-300",
							children: "Remaining Restriction Time"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xl font-black font-mono text-white",
							children: remainingLabel
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-amber-100/80",
							children: ["Restores automatically at ", formatAdminDateTime(detail.expiresAtMs)]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400",
						children: "Reason"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold text-white bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2.5 leading-relaxed",
						children: detail.reason
					})]
				}),
				detail.adminMessage && detail.adminMessage !== detail.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareText, { className: "w-3 h-3 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Admin Message" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-200 bg-[#1B1033] border border-[#A855F7]/25 rounded-xl px-3 py-2.5 leading-relaxed",
						children: detail.adminMessage
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-[#0E081B] border border-white/10 p-3.5 space-y-2.5 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-zinc-400",
								children: "Action Taken"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-white text-right",
								children: detail.actionTaken
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-zinc-400 flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-3.5 h-3.5 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Admin" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-white text-right",
								children: detail.adminLabel || detail.adminName
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-zinc-400 flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Duration" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-amber-300 text-right",
								children: detail.isPermanent ? "Permanent (Until Admin Restores)" : detail.duration || "Temporary"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-zinc-400 flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5 text-sky-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Start Time" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-zinc-200 text-right",
								children: formatAdminDateTime(detail.startedAtMs)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-zinc-400 flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Expiry Time" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-zinc-200 text-right",
								children: detail.isPermanent ? "Until Admin Restores" : formatAdminDateTime(detail.expiresAtMs)
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onClose,
					className: "w-full h-11 rounded-2xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-black tracking-wide shadow-lg hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isModal ? "Close Notice" : "Return to Home" })]
				})
			]
		})]
	});
	if (isModal) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto",
		children: cardBody
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-full h-full min-h-[100dvh] bg-[#09070F] text-white px-4 py-8 pb-24 overflow-y-auto flex items-center justify-center",
		children: cardBody
	});
};
// src/components/moderation/AdminActionModals.tsx
var AdminActionModals = () => {
	const { activeAdminWarning, dismissActiveAdminWarning, selectedAdminNotification, setSelectedAdminNotification, activeFeatureRestrictionModal, setActiveFeatureRestrictionModal, markNotificationRead, setCurrentScreen, adminModerationState } = useApp();
	const [nowMs, setNowMs] = (0, import_react.useState)(() => Date.now());
	const hasSelectedExpiry = Boolean(selectedAdminNotification?.expiresAtMs && !selectedAdminNotification.isPermanent && selectedAdminNotification.expiresAtMs > nowMs);
	(0, import_react.useEffect)(() => {
		if (!hasSelectedExpiry) return;
		const t = setInterval(() => setNowMs(Date.now()), 1e3);
		return () => clearInterval(t);
	}, [hasSelectedExpiry]);
	const getStatusAccent = (actionKind) => {
		switch (actionKind) {
			case "account_blocked":
			case "live_suspended":
			case "party_restricted": return {
				border: "border-rose-500/40",
				badge: "bg-rose-500/15 border-rose-400/35 text-rose-300",
				iconBg: "bg-rose-500/20 border-rose-400/40 text-rose-300",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldBan, { className: "w-6 h-6" })
			};
			case "account_suspended":
			case "admin_warning": return {
				border: "border-amber-500/40",
				badge: "bg-amber-500/15 border-amber-400/35 text-amber-300",
				iconBg: "bg-amber-500/20 border-amber-400/40 text-amber-300",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-6 h-6" })
			};
			case "account_unblocked":
			case "account_restored":
			case "live_restored":
			case "party_restored": return {
				border: "border-emerald-500/40",
				badge: "bg-emerald-500/15 border-emerald-400/35 text-emerald-300",
				iconBg: "bg-emerald-500/20 border-emerald-400/40 text-emerald-300",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-6 h-6" })
			};
			case "verification_granted":
			case "verification_removed":
			case "verification_updated": return {
				border: "border-sky-500/40",
				badge: "bg-sky-500/15 border-sky-400/35 text-sky-300",
				iconBg: "bg-sky-500/20 border-sky-400/40 text-sky-300",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "w-6 h-6" })
			};
			default: return {
				border: "border-[#A855F7]/40",
				badge: "bg-[#A855F7]/15 border-[#A855F7]/35 text-[#C084FC]",
				iconBg: "bg-[#A855F7]/20 border-[#A855F7]/40 text-[#C084FC]",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-6 h-6" })
			};
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		activeFeatureRestrictionModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureRestrictionScreen, {
			scope: activeFeatureRestrictionModal.scope,
			detail: activeFeatureRestrictionModal.detail,
			isModal: true,
			onClose: () => setActiveFeatureRestrictionModal(null)
		}),
		activeAdminWarning && !selectedAdminNotification && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-[75] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md rounded-3xl bg-[#150C26] border border-amber-400/45 shadow-2xl overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 pt-5 pb-4 bg-gradient-to-b from-amber-500/20 via-[#1A1030] to-[#150C26] border-b border-amber-400/20 flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shrink-0 shadow-lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-6 h-6" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-block px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/35 text-amber-300 text-[9.5px] font-black uppercase tracking-widest",
							children: "Official Notice"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-black text-white tracking-tight mt-1",
							children: "OFFICIAL ADMIN WARNING"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => dismissActiveAdminWarning(true),
						"aria-label": "Close warning",
						className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-200 cursor-pointer shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] font-bold uppercase tracking-wider text-amber-300",
								children: "Warning Message"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-white bg-amber-500/10 border border-amber-400/25 rounded-2xl px-3.5 py-3 leading-relaxed font-medium",
								children: activeAdminWarning.adminMessage || activeAdminWarning.message
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400",
								children: "Reason"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-zinc-100 bg-white/[0.04] border border-white/10 rounded-xl px-3.5 py-2.5 leading-relaxed",
								children: activeAdminWarning.reason || "Community Guidelines Notice"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[#0E081B] border border-white/10 p-3.5 space-y-2 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-zinc-400 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Issued By" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-white text-right",
									children: activeAdminWarning.adminLabel || activeAdminWarning.adminName || "Alpha Mate Admin"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-zinc-400 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5 text-sky-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Date & Time" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-zinc-200 text-right",
									children: formatAdminDateTime(activeAdminWarning.actionDateMs || activeAdminWarning.createdAtMs)
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									dismissActiveAdminWarning(true);
									setCurrentScreen("notifications");
								},
								className: "flex-1 h-11 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-3.5 h-3.5 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Warning History" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => dismissActiveAdminWarning(true),
								className: "flex-1 h-11 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-black text-xs font-black shadow-lg hover:brightness-110 cursor-pointer",
								children: "I Understand"
							})]
						})
					]
				})]
			})
		}),
		selectedAdminNotification && (() => {
			const n = selectedAdminNotification;
			const accent = getStatusAccent(n.actionKind);
			const showTiming = Boolean(n.duration || n.expiresAtMs || n.isPermanent);
			const remaining = n.expiresAtMs && !n.isPermanent && n.expiresAtMs > nowMs ? formatRemainingTime(n.expiresAtMs, nowMs) : null;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[80] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `w-full max-w-md rounded-3xl bg-[#130B24] border ${accent.border} shadow-2xl overflow-hidden my-auto`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-5 pt-5 pb-4 bg-[#190F31] border-b border-white/10 flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${accent.iconBg}`,
								children: accent.icon
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `inline-block px-2 py-0.5 rounded-full border text-[9.5px] font-black uppercase tracking-wider ${accent.badge}`,
									children: n.currentStatus || adminModerationState.currentAccountStatusLabel
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-black text-white leading-snug mt-1",
									children: n.actionTitle || n.title
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSelectedAdminNotification(null),
							"aria-label": "Close admin action details",
							className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-zinc-200 cursor-pointer shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 space-y-3.5 max-h-[72vh] overflow-y-auto",
						children: [
							remaining && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-amber-500/10 border border-amber-400/35 p-3 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] font-black uppercase tracking-widest text-amber-300",
									children: "Remaining Duration"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-lg font-black font-mono text-white mt-0.5",
									children: remaining
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400",
									children: "Exact Action Taken"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-white bg-white/[0.04] border border-white/10 rounded-xl px-3.5 py-2.5",
									children: n.actionTaken || n.title
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400",
									children: "Reason"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-100 bg-white/[0.04] border border-white/10 rounded-xl px-3.5 py-2.5 leading-relaxed",
									children: n.reason || n.message
								})]
							}),
							(n.adminMessage || n.message && n.message !== n.reason) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareText, { className: "w-3 h-3 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Admin Message" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-200 bg-[#1B1033] border border-[#A855F7]/25 rounded-xl px-3.5 py-2.5 leading-relaxed",
									children: n.adminMessage || n.message
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-[#0E081B] border border-white/10 p-3.5 space-y-2.5 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-zinc-400 flex items-center gap-1.5 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-3.5 h-3.5 text-[#C084FC]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Admin" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-white text-right",
											children: n.adminLabel || n.adminName || "Alpha Mate Admin"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-zinc-400 flex items-center gap-1.5 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5 text-sky-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Action Date & Time" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-zinc-200 text-right",
											children: n.actionDate || formatAdminDateTime(n.actionDateMs || n.createdAtMs)
										})]
									}),
									showTiming && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-zinc-400 flex items-center gap-1.5 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Duration" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-amber-300 text-right",
											children: n.isPermanent ? "Permanent" : n.duration || "Temporary"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-zinc-400 flex items-center gap-1.5 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Expiry Date & Time" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-zinc-200 text-right",
											children: n.isPermanent ? "Until Admin Restores" : n.expiresAt || formatAdminDateTime(n.expiresAtMs)
										})]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 pt-1 border-t border-white/5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-400 shrink-0",
											children: "Current Access Status"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-[#C084FC] text-right",
											children: adminModerationState.currentAccountStatusLabel
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									if (!n.isRead) markNotificationRead(n.id);
									setSelectedAdminNotification(null);
								},
								className: "w-full h-11 rounded-2xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-black tracking-wide shadow-lg hover:brightness-110 cursor-pointer",
								children: "Close Details"
							})
						]
					})]
				})
			});
		})()
	] });
};
// src/components/party/PartyMiniDock.tsx
var PartyMiniDock = ({ room, isMuted = false, onExpand, onLeave }) => {
	const viewerCount = Math.max(1, Number(room.activeViewers) || 1);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed bottom-20 right-3 z-[85] max-w-[270px] animate-fade-in",
		role: "region",
		"aria-label": "Minimized Party Room",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2.5 pl-2 pr-2 py-2 rounded-2xl bg-[#130b26]/95 border border-purple-400/35 shadow-[0_12px_32px_rgba(0,0,0,0.65)] backdrop-blur-xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onExpand,
				className: "flex items-center gap-2.5 min-w-0 flex-1 text-left group",
				title: "Return to Party Room",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-10 h-10 rounded-full p-[2px] bg-gradient-to-tr from-fuchsia-500 via-purple-400 to-cyan-400",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: safeImageSrc(room.host?.avatar, DEFAULT_AVATAR_URL),
							alt: room.host?.displayName || "Host",
							className: "w-full h-full rounded-full object-cover bg-slate-900"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-[#130b26] flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-2 h-2 text-white animate-pulse" })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-black uppercase tracking-wider text-emerald-400",
								children: "LIVE"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-white/50",
								children: "•"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[10px] text-white/75 font-semibold",
								children: [viewerCount, " online"]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold text-white truncate group-hover:text-amber-300 transition-colors",
						children: room.title || "Party Room"
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1 shrink-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onExpand,
						className: "w-7 h-7 rounded-xl bg-purple-500/25 hover:bg-purple-500/40 border border-purple-400/30 text-purple-100 flex items-center justify-center transition-colors",
						title: "Expand Party Room",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "w-3.5 h-3.5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `w-6 h-7 rounded-xl flex items-center justify-center ${isMuted ? "text-white/45" : "text-emerald-400"}`,
						title: isMuted ? "Mic Muted" : "Audio Active",
						children: isMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-3.5 h-3.5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onLeave,
						className: "w-7 h-7 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 border border-rose-400/25 text-rose-200 flex items-center justify-center transition-colors",
						title: "Leave Party Room",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
					})
				]
			})]
		})
	});
};
// src/screens/AccountRecoveryScreen.tsx
var AccountRecoveryScreen_exports = /* @__PURE__ */ __exportAll({ AccountRecoveryScreen: () => AccountRecoveryScreen$1 });
var AccountRecoveryScreen$1 = () => {
	const { currentUser, firebaseUser, customLogoUrl, recoverCurrentAccount, logout, setCurrentScreen } = useApp();
	const [nowMs, setNowMs] = (0, import_react.useState)(() => Date.now());
	const [recovering, setRecovering] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const timer = setInterval(() => setNowMs(Date.now()), 1e3);
		return () => clearInterval(timer);
	}, []);
	const status = currentUser?.accountStatus || "deactivated";
	const scheduledIso = currentUser?.scheduledPermanentDeletionAt;
	const scheduledMs = scheduledIso ? Date.parse(scheduledIso) : NaN;
	const remainingMs = Number.isFinite(scheduledMs) ? Math.max(0, scheduledMs - nowMs) : 0;
	const isExpiredPending = status === "permanently_deleted" || status === "pending_deletion" && Number.isFinite(scheduledMs) && remainingMs <= 0;
	const daysLeft = Math.floor(remainingMs / 864e5);
	const hoursLeft = Math.floor(remainingMs % 864e5 / 36e5);
	const minsLeft = Math.floor(remainingMs % 36e5 / 6e4);
	const handleRecover = async () => {
		setErrorMsg(null);
		setRecovering(true);
		const res = await recoverCurrentAccount();
		setRecovering(false);
		if (!res.success) setErrorMsg(res.error || "Could not recover your account right now. Please try again.");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-full h-full min-h-screen flex-1 bg-[#09070F] text-white overflow-y-auto px-4 py-8 flex items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-3xl bg-gradient-to-b from-[#170F2D] to-[#100920] border border-[#A855F7]/30 p-6 shadow-2xl space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlphaMateLogo, {
						size: "sm",
						showText: true,
						customLogoUrl
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${isExpiredPending ? "bg-rose-500/20 border-rose-500/40 text-rose-300" : status === "pending_deletion" ? "bg-amber-500/20 border-amber-500/40 text-amber-300" : "bg-purple-500/20 border-purple-500/40 text-purple-200"}`,
						children: isExpiredPending ? "Deletion Finalized" : status === "pending_deletion" ? "15-Day Pending Deletion" : "Deactivated Account"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-[#0B0617] border border-white/10 p-3.5 flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: safeImageSrc(currentUser.avatar, DEFAULT_AVATAR_URL),
						alt: currentUser.displayName,
						className: "w-11 h-11 rounded-2xl object-cover border border-[#A855F7]/40 shrink-0"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm font-bold text-white truncate",
							children: currentUser.displayName
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-zinc-400 truncate",
							children: [
								firebaseUser?.email || currentUser.email,
								" • ",
								currentUser.uniqueId
							]
						})]
					})]
				}),
				isExpiredPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-rose-500/10 border border-rose-500/35 p-4 space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-rose-300 font-bold text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "15-Day Recovery Window Has Expired" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-300 leading-relaxed",
							children: "The 15-day official pending deletion window for this account has concluded. This account is queued for final removal or has already been permanently deleted and can no longer be restored."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "mailto:support@alphamate.app",
							className: "inline-flex items-center gap-1.5 text-xs font-semibold text-[#D8B4FE] underline pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "support@alphamate.app" })]
						})
					]
				}) : status === "pending_deletion" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-amber-500/10 border border-amber-400/35 p-4 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-amber-300 font-bold text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Permanent Deletion Scheduled (Pending Official)" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-300 leading-relaxed",
							children: "You verified permanent deletion via Email OTP. Your account will be permanently deleted in:"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-2 text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#0B0617] border border-amber-400/20 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-lg font-black font-mono text-white",
										children: daysLeft
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] uppercase text-zinc-400",
										children: "Days"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#0B0617] border border-amber-400/20 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-lg font-black font-mono text-white",
										children: hoursLeft
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] uppercase text-zinc-400",
										children: "Hours"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#0B0617] border border-amber-400/20 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-lg font-black font-mono text-white",
										children: minsLeft
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] uppercase text-zinc-400",
										children: "Minutes"
									})]
								})
							]
						}),
						scheduledIso && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-[11px] text-zinc-400",
							children: [
								"Scheduled Deletion Date:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-amber-200 font-semibold",
									children: new Date(scheduledIso).toLocaleString()
								})
							]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-[#7928CA]/15 border border-[#A855F7]/35 p-4 space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-[#D8B4FE] font-bold text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePause, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Account Temporarily Deactivated" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-zinc-300 leading-relaxed",
						children: [
							"Your account was deactivated without permanent deletion. There is",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-white",
								children: "no time limit"
							}),
							" to recover it—all your Coins (",
							(currentUser.coins || 0).toLocaleString(),
							"), Diamonds (",
							(currentUser.diamonds || 0).toLocaleString(),
							"), and VIP status are safely intact."
						]
					})]
				}),
				errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs text-rose-200 flex items-start gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-rose-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMsg })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2.5 pt-1",
					children: [
						!isExpiredPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: recovering,
							onClick: handleRecover,
							className: "w-full min-h-[48px] px-5 rounded-2xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#7928CA]/30 hover:brightness-110 disabled:opacity-60 cursor-pointer transition",
							children: recovering ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Restoring Account..." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: status === "pending_deletion" ? "Cancel Deletion & Recover Account" : "Reactivate My Account Now" })] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: logout,
							className: "w-full min-h-[44px] px-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sign Out" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setCurrentScreen("delete_account"),
							className: "w-full min-h-[40px] text-[11px] text-zinc-400 hover:text-[#D8B4FE] flex items-center justify-center gap-1.5 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Read Account Deletion & Recovery Policy" })]
						})
					]
				})
			]
		})
	});
};
// src/components/moderation/AccountRestrictionScreen.tsx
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
// src/components/moderation/ModerationGuard.tsx
/**
* Screens accessible without an active authenticated session.
*/
var PUBLIC_AUTH_SCREENS = /* @__PURE__ */ new Set([
	"splash",
	"welcome",
	"register",
	"signin",
	"privacy_policy",
	"terms_conditions",
	"delete_account",
	"account_recovery"
]);
/**
* Public screens that render directly without waiting on protected auth/moderation gates.
*/
var PUBLIC_PASSTHROUGH_SCREENS = /* @__PURE__ */ new Set([
	"splash",
	"welcome",
	"register",
	"signin",
	"privacy_policy",
	"terms_conditions",
	"delete_account"
]);
/**
* Screens permitted while an authenticated account is in a deactivated or pending-deletion lifecycle state.
*/
var LIFECYCLE_ALLOWED_SCREENS = /* @__PURE__ */ new Set([
	"account_recovery",
	"delete_account",
	"privacy_policy",
	"terms_conditions"
]);
/**
* Screens governed by Live Streaming moderation restrictions.
*/
var LIVE_RESTRICTED_SCREENS = /* @__PURE__ */ new Set(["live_stream", "pk_battle"]);
/**
* Screens governed by Party Room moderation restrictions.
*/
var PARTY_RESTRICTED_SCREENS = /* @__PURE__ */ new Set(["party_room", "party"]);
/**
* Single source of truth for authentication, account-lifecycle, and admin moderation state.
* Keeps route guards, native back-button behavior, wake-lock logic, and feature guards in sync.
*/
function useAuthModerationStatus() {
	const { currentUser, isAuthenticated, firebaseUser, isEmailVerified, adminModerationState } = useApp();
	return (0, import_react.useMemo)(() => {
		const isRestrictedLifecycleAccount = Boolean(firebaseUser && isEmailVerified && (currentUser?.accountStatus === "deactivated" || currentUser?.accountStatus === "pending_deletion" || currentUser?.accountStatus === "permanently_deleted"));
		const isSessionReadyAndAuthed = Boolean(isAuthenticated && firebaseUser && isEmailVerified && !isRestrictedLifecycleAccount);
		const isAccountBlocked = Boolean(isSessionReadyAndAuthed && adminModerationState.isAccountBlocked && adminModerationState.accountBlock);
		const isAccountSuspended = Boolean(isSessionReadyAndAuthed && !isAccountBlocked && adminModerationState.isAccountSuspended && adminModerationState.accountSuspension);
		const activeAccountRestriction = isAccountBlocked && adminModerationState.accountBlock ? {
			mode: "blocked",
			detail: adminModerationState.accountBlock
		} : isAccountSuspended && adminModerationState.accountSuspension ? {
			mode: "suspended",
			detail: adminModerationState.accountSuspension
		} : null;
		const isLiveRestricted = Boolean(isSessionReadyAndAuthed && adminModerationState.isLiveRestricted && adminModerationState.liveRestriction);
		const isPartyRestricted = Boolean(isSessionReadyAndAuthed && adminModerationState.isPartyRestricted && adminModerationState.partyRestriction);
		return {
			isRestrictedLifecycleAccount,
			isSessionReadyAndAuthed,
			isAccountBlocked,
			isAccountSuspended,
			isAccountAdminRestricted: isAccountBlocked || isAccountSuspended,
			isLiveRestricted,
			isPartyRestricted,
			activeAccountRestriction
		};
	}, [
		currentUser?.accountStatus,
		isAuthenticated,
		firebaseUser,
		isEmailVerified,
		adminModerationState
	]);
}
var ModerationGuard = ({ children, scope = "app", onRestrictedClose }) => {
	const { currentScreen, setCurrentScreen, setActiveTab, deviceMode, activePartyRoom, activeStream, closePartyRoom, closeLiveStream, firebaseUser, firebaseAuthLoading, adminModerationState } = useApp();
	const status = useAuthModerationStatus();
	const handleExitRestrictedFeature = (0, import_react.useCallback)((feature) => {
		if (onRestrictedClose) {
			onRestrictedClose();
			return;
		}
		if (feature === "live" && activeStream !== null) closeLiveStream();
		if (feature === "party" && activePartyRoom !== null) closePartyRoom(false);
		setActiveTab("home");
		setCurrentScreen("home");
	}, [
		onRestrictedClose,
		activeStream,
		activePartyRoom,
		closeLiveStream,
		closePartyRoom,
		setActiveTab,
		setCurrentScreen
	]);
	(0, import_react.useEffect)(() => {
		if (scope !== "app") return;
		if (deviceMode === "admin") return;
		if (firebaseAuthLoading) return;
		if (status.isRestrictedLifecycleAccount && !LIFECYCLE_ALLOWED_SCREENS.has(currentScreen)) {
			setCurrentScreen("account_recovery");
			return;
		}
		if (!status.isSessionReadyAndAuthed && !PUBLIC_AUTH_SCREENS.has(currentScreen)) setCurrentScreen("welcome");
	}, [
		scope,
		deviceMode,
		firebaseAuthLoading,
		status.isRestrictedLifecycleAccount,
		status.isSessionReadyAndAuthed,
		currentScreen,
		setCurrentScreen
	]);
	if (scope === "live") {
		if (status.isLiveRestricted && adminModerationState.liveRestriction) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureRestrictionScreen, {
			scope: "live",
			detail: adminModerationState.liveRestriction,
			onClose: () => handleExitRestrictedFeature("live")
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
	}
	if (scope === "party") {
		if (status.isPartyRestricted && adminModerationState.partyRestriction) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureRestrictionScreen, {
			scope: "party",
			detail: adminModerationState.partyRestriction,
			onClose: () => handleExitRestrictedFeature("party")
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
	}
	if (deviceMode === "admin") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
	if (PUBLIC_PASSTHROUGH_SCREENS.has(currentScreen)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
	if (firebaseAuthLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplashScreen, {});
	if (status.isRestrictedLifecycleAccount || currentScreen === "account_recovery") return firebaseUser ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountRecoveryScreen$1, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WelcomeScreen, {});
	if (!status.isSessionReadyAndAuthed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WelcomeScreen, {});
	if (status.activeAccountRestriction) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountRestrictionScreen, {
		mode: status.activeAccountRestriction.mode,
		detail: status.activeAccountRestriction.detail
	});
	const isAttemptingLiveScreen = LIVE_RESTRICTED_SCREENS.has(currentScreen) || activeStream !== null;
	if (status.isLiveRestricted && adminModerationState.liveRestriction && isAttemptingLiveScreen) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureRestrictionScreen, {
		scope: "live",
		detail: adminModerationState.liveRestriction,
		onClose: () => handleExitRestrictedFeature("live")
	});
	const isAttemptingPartyRoom = currentScreen === "party_room" || activePartyRoom !== null;
	if (status.isPartyRestricted && adminModerationState.partyRestriction && isAttemptingPartyRoom) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureRestrictionScreen, {
		scope: "party",
		detail: adminModerationState.partyRestriction,
		onClose: () => handleExitRestrictedFeature("party")
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
};
// src/App.tsx
var RegisterScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./RegisterScreen-CA6pIpoX.js").then((m) => ({ default: m.RegisterScreen })), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10])));
var SignInScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./SignInScreen-B98kuYrr.js").then((m) => ({ default: m.SignInScreen })), __vite__mapDeps([11,1,2,3,4,5,6,7,8,9,10])));
var LiveStreamScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./LiveStreamScreen-BNn8l9Tm.js").then((m) => ({ default: m.LiveStreamScreen })), __vite__mapDeps([12,1,2,5,3,4,6,7,8,9,13,14,15,16,17,18])));
var PKBattleScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./PKBattleScreen-DfPuEPDQ.js").then((m) => ({ default: m.PKBattleScreen })), __vite__mapDeps([19,1,2,3,4,5,6,7,8,9])));
var PartyRoomsScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./PartyRoomsScreen-DhmwV3Un.js").then((m) => ({ default: m.PartyRoomsScreen })), __vite__mapDeps([20,1,2,3,4,5,6,7,8,9,14,15,16,17,18,13])));
var ChatScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./ChatScreen-DgB3s6uM.js").then((m) => ({ default: m.ChatScreen })), __vite__mapDeps([21,1,2,3,4,5,6,7,8,9,13,18])));
var VideoUploadScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./VideoUploadScreen-NzPxE1kF.js").then((m) => ({ default: m.VideoUploadScreen })), __vite__mapDeps([22,1,2,3,4,5,6,7,8,9,23])));
var UserProfileScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./UserProfileScreen-0Ky5Y3Zs.js").then((m) => ({ default: m.UserProfileScreen })), __vite__mapDeps([24,1,2,3,4,5,6,7,8,9])));
var WalletScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./WalletScreen-C_yFH1lU.js").then((m) => ({ default: m.WalletScreen })), __vite__mapDeps([25,1,2,3,4,5,6,7,8,9])));
var LevelSystemScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./LevelSystemScreen-BDQ8Cyqi.js").then((m) => ({ default: m.LevelSystemScreen })), __vite__mapDeps([26,1,2,3,4,5,6,7,8,9])));
var NotificationsScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./NotificationsScreen-IM9MTkJe.js").then((m) => ({ default: m.NotificationsScreen })), __vite__mapDeps([27,1,2,3,4,5,6,7,8,9])));
var SearchScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./SearchScreen-DO_R3RQ6.js").then((m) => ({ default: m.SearchScreen })), __vite__mapDeps([28,1,2,3,4,5,6,7,8,9])));
var SettingsScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./SettingsScreen-A2MqsCnA.js").then((m) => ({ default: m.SettingsScreen })), __vite__mapDeps([29,1,2,3,4,5,6,7,8,9])));
var MomentsScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./MomentsScreen-BGOP7G_w.js").then((m) => ({ default: m.MomentsScreen })), __vite__mapDeps([30,1,2,3,4,5,6,7,8,9,15,16,17,13])));
var StoreScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./StoreScreen-P3L5NAe_.js").then((m) => ({ default: m.StoreScreen })), __vite__mapDeps([31,1,2,3,4,5,6,7,8,9,23])));
var AdminDashboard = (0, import_react.lazy)(() => __vitePreload(() => import("./AdminDashboard-C-Dk-zKD.js").then((m) => ({ default: m.AdminDashboard })), __vite__mapDeps([32,1,2,3,4,5,6,7,8,9,16,17,33])));
var SuperAdminScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./SuperAdminScreen-BXRs0QtY.js").then((m) => ({ default: m.SuperAdminScreen })), __vite__mapDeps([34,1,2,3,4,5,6,7,8,9,16,17,33])));
var AgencyManagementScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./AgencyManagementScreen--9lgoMOH.js").then((m) => ({ default: m.AgencyManagementScreen })), __vite__mapDeps([35,1,2,3,4,5,6,7,8,9])));
var PrivacyPolicyScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./PrivacyPolicyScreen-B-fQzt6S.js").then((m) => ({ default: m.PrivacyPolicyScreen })), __vite__mapDeps([36,1,2,3,4,5,6,7,8,9])));
var TermsConditionsScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./TermsConditionsScreen-C5Y4cyG6.js").then((m) => ({ default: m.TermsConditionsScreen })), __vite__mapDeps([37,1,2,3,4,5,6,7,8,9])));
var DeleteAccountScreen = (0, import_react.lazy)(() => __vitePreload(() => import("./DeleteAccountScreen-RAGcASl7.js").then((m) => ({ default: m.DeleteAccountScreen })), __vite__mapDeps([38,1,2,3,4,5,6,7,8,9])));
var AccountRecoveryScreen = (0, import_react.lazy)(() => __vitePreload(() => Promise.resolve().then(() => AccountRecoveryScreen_exports).then((m) => ({ default: m.AccountRecoveryScreen })), void 0));
/**
* Keeps native platform integrations (screen wake lock, FCM push setup, Android StatusBar & hardware back button)
* active consistently across both unrestricted screens and moderation restriction screens.
*/
var NativePlatformBridge = () => {
	const { theme } = useTheme();
	const { currentScreen, setCurrentScreen, setActiveTab, deviceMode, partyRooms, activePartyRoom, isPartyMinimized, openPartyRoom, activeStream, activeConversation, openConversation, closePartyRoom, closeLiveStream, navigateBack, currentUser, publishedCatalogGifts } = useApp();
	const [pendingDeepLinkPartyId, setPendingDeepLinkPartyId] = (0, import_react.useState)(() => {
		if (typeof window === "undefined") return null;
		return extractPartyRoomIdFromUrl(window.location.href);
	});
	const { isSessionReadyAndAuthed, isAccountAdminRestricted, isLiveRestricted, isPartyRestricted } = useAuthModerationStatus();
	const shouldKeepScreenAwake = Boolean(deviceMode !== "admin" && isSessionReadyAndAuthed && !isAccountAdminRestricted && (Boolean(!isLiveRestricted && (activeStream !== null || currentScreen === "live_stream" || currentScreen === "pk_battle")) || Boolean(!isPartyRestricted && (activePartyRoom !== null || currentScreen === "party_room"))));
	(0, import_react.useEffect)(() => {
		keepScreenAwake.setActive(shouldKeepScreenAwake);
	}, [shouldKeepScreenAwake]);
	(0, import_react.useEffect)(() => {
		return () => {
			keepScreenAwake.setActive(false);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!isSessionReadyAndAuthed || isAccountAdminRestricted || !currentUser?.id) {
			stopDeviceSecurityMonitoring();
			return;
		}
		startDeviceSecurityMonitoring();
		return () => stopDeviceSecurityMonitoring();
	}, [
		isSessionReadyAndAuthed,
		isAccountAdminRestricted,
		currentUser?.id
	]);
	(0, import_react.useEffect)(() => {
		hydrateGiftMediaCacheIndex();
		if (!isSessionReadyAndAuthed || deviceMode === "admin") return;
		const timer = window.setTimeout(() => {
			installAppFeaturePacksInBackground();
		}, 900);
		return () => window.clearTimeout(timer);
	}, [isSessionReadyAndAuthed, deviceMode]);
	usePartyGiftAudioPreloader({
		roomId: activePartyRoom?.id ?? null,
		gifts: publishedCatalogGifts,
		enabled: Boolean(isSessionReadyAndAuthed && deviceMode !== "admin" && !isAccountAdminRestricted && !isPartyRestricted)
	});
	(0, import_react.useEffect)(() => {
		if (!isSessionReadyAndAuthed || isAccountAdminRestricted || !currentUser?.id) return;
		pushService.initialize({
			onToken: () => {
				if (currentUser?.id) pushService.syncTokenToUserDoc(currentUser.id).catch(() => {});
			},
			onActionPerformed: (action) => {
				const screen = action.notification?.data?.screen;
				const tab = action.notification?.data?.tab;
				if (screen) setCurrentScreen(screen);
				else if (tab) setActiveTab(tab);
			}
		}).catch(() => {});
	}, [
		isSessionReadyAndAuthed,
		isAccountAdminRestricted,
		currentUser?.id,
		setCurrentScreen,
		setActiveTab
	]);
	(0, import_react.useEffect)(() => {
		return initDeviceDimensions();
	}, []);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		const handleLocationCheck = () => {
			const extracted = extractPartyRoomIdFromUrl(window.location.href);
			if (extracted) setPendingDeepLinkPartyId(extracted);
		};
		window.addEventListener("popstate", handleLocationCheck);
		window.addEventListener("hashchange", handleLocationCheck);
		let appUrlHandle = null;
		if (Capacitor.isNativePlatform()) App$1.addListener("appUrlOpen", ({ url }) => {
			const extracted = extractPartyRoomIdFromUrl(url);
			if (extracted) setPendingDeepLinkPartyId(extracted);
		}).then((handle) => {
			appUrlHandle = handle;
		}).catch(() => {});
		return () => {
			window.removeEventListener("popstate", handleLocationCheck);
			window.removeEventListener("hashchange", handleLocationCheck);
			if (appUrlHandle) appUrlHandle.remove().catch(() => {});
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!pendingDeepLinkPartyId) return;
		if (!isSessionReadyAndAuthed || isAccountAdminRestricted || isPartyRestricted) return;
		if (deviceMode === "admin") return;
		const clearDeepLinkUrlParams = () => {
			try {
				const currentUrl = new URL(window.location.href);
				currentUrl.searchParams.delete("party");
				currentUrl.searchParams.delete("partyRoom");
				currentUrl.searchParams.delete("room");
				currentUrl.searchParams.delete("ref");
				const cleanSearch = currentUrl.searchParams.toString();
				const nextUrl = `${currentUrl.pathname}${cleanSearch ? `?${cleanSearch}` : ""}${currentUrl.hash.startsWith("#/party/") || currentUrl.hash.startsWith("#party/") ? "" : currentUrl.hash}`;
				window.history.replaceState({}, "", nextUrl);
			} catch {}
		};
		if (activePartyRoom && activePartyRoom.id === pendingDeepLinkPartyId) {
			clearDeepLinkUrlParams();
			setPendingDeepLinkPartyId(null);
			return;
		}
		const matchedRoom = partyRooms.find((r) => r.id === pendingDeepLinkPartyId || r.sessionId === pendingDeepLinkPartyId || r.host?.id === pendingDeepLinkPartyId);
		if (matchedRoom) {
			openPartyRoom(matchedRoom);
			clearDeepLinkUrlParams();
			setPendingDeepLinkPartyId(null);
			return;
		}
		const fallbackTimer = window.setTimeout(() => {
			setActiveTab("party");
			setCurrentScreen("party");
			clearDeepLinkUrlParams();
			setPendingDeepLinkPartyId(null);
		}, 4500);
		return () => window.clearTimeout(fallbackTimer);
	}, [
		pendingDeepLinkPartyId,
		isSessionReadyAndAuthed,
		isAccountAdminRestricted,
		isPartyRestricted,
		deviceMode,
		partyRooms,
		activePartyRoom,
		openPartyRoom,
		setActiveTab,
		setCurrentScreen
	]);
	(0, import_react.useEffect)(() => {
		if (!Capacitor.isNativePlatform()) return;
		try {
			StatusBar.setOverlaysWebView({ overlay: false }).catch(() => {});
			StatusBar.setStyle({ style: theme === "dark" ? Style.Dark : Style.Light }).catch(() => {});
			StatusBar.setBackgroundColor({ color: theme === "dark" ? "#09070F" : "#F5F3FA" }).catch(() => {});
		} catch {}
	}, [theme]);
	(0, import_react.useEffect)(() => {
		if (!Capacitor.isNativePlatform()) return;
		let listenerHandle = null;
		App$1.addListener("backButton", ({ canGoBack }) => {
			if (isAccountAdminRestricted) {
				App$1.minimizeApp().catch(() => {});
				return;
			}
			if (isLiveRestricted && (LIVE_RESTRICTED_SCREENS.has(currentScreen) || activeStream !== null)) {
				if (activeStream) closeLiveStream();
				setActiveTab("home");
				setCurrentScreen("home");
				return;
			}
			if (isPartyRestricted && (PARTY_RESTRICTED_SCREENS.has(currentScreen) || activePartyRoom !== null)) {
				if (activePartyRoom) closePartyRoom(false);
				setActiveTab("home");
				setCurrentScreen("home");
				return;
			}
			if (activeConversation || currentScreen === "chat_conversation") {
				openConversation(null);
				return;
			}
			if (activePartyRoom && !isPartyMinimized && currentScreen === "chat") {
				setCurrentScreen("party_room");
				return;
			}
			if (activePartyRoom && !isPartyMinimized) {
				window.dispatchEvent(new CustomEvent("alphamate:party-back-request"));
				return;
			}
			if (currentScreen === "live_stream" || activeStream) {
				closeLiveStream();
				return;
			}
			if (currentScreen === "signin" || currentScreen === "register") {
				setCurrentScreen("welcome");
				return;
			}
			if (currentScreen !== "home" && currentScreen !== "welcome" && currentScreen !== "splash") navigateBack();
			else if (!canGoBack || currentScreen === "welcome" || currentScreen === "home") App$1.minimizeApp().catch(() => {});
		}).then((handle) => {
			listenerHandle = handle;
		}).catch(() => {});
		return () => {
			if (listenerHandle) listenerHandle.remove().catch(() => {});
		};
	}, [
		isAccountAdminRestricted,
		isLiveRestricted,
		isPartyRestricted,
		currentScreen,
		navigateBack,
		setActiveTab,
		setCurrentScreen,
		activePartyRoom,
		isPartyMinimized,
		activeStream,
		activeConversation,
		openConversation,
		closePartyRoom,
		closeLiveStream
	]);
	(0, import_react.useEffect)(() => {
		if (!activePartyRoom || isPartyMinimized || activeConversation !== null || currentScreen === "chat_conversation" || currentScreen === "chat" || Capacitor.isNativePlatform()) return;
		try {
			window.history.pushState({ alphamatePartyRoomGuard: activePartyRoom.id }, "");
		} catch {}
		const handlePopState = () => {
			try {
				window.history.pushState({ alphamatePartyRoomGuard: activePartyRoom.id }, "");
			} catch {}
			window.dispatchEvent(new CustomEvent("alphamate:party-back-request"));
		};
		window.addEventListener("popstate", handlePopState);
		return () => {
			window.removeEventListener("popstate", handlePopState);
		};
	}, [
		activePartyRoom?.id,
		isPartyMinimized,
		activeConversation,
		currentScreen
	]);
	return null;
};
var ScreenRouteFallback = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: "w-full h-full min-h-[100dvh] bg-[#F5F3FA] dark:bg-[#09070F] flex items-center justify-center",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 rounded-full border-2 border-purple-500/30 border-t-purple-500 animate-spin" })
});
var AppContent = () => {
	const { currentScreen, setCurrentScreen, deviceMode, activePartyRoom, isPartyMinimized, setIsPartyMinimized, closePartyRoom, isMicMuted, activeConversation, refreshScope } = useApp();
	const mainTabScrollRef = (0, import_react.useRef)(null);
	if (deviceMode === "admin") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
		fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenRouteFallback, {}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminDashboard, {})
	});
	const renderFullScreenRoute = () => {
		switch (currentScreen) {
			case "splash": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplashScreen, {});
			case "welcome": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WelcomeScreen, {});
			case "register": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RegisterScreen, {});
			case "signin": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignInScreen, {});
			case "privacy_policy": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrivacyPolicyScreen, {});
			case "terms_conditions": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TermsConditionsScreen, {});
			case "delete_account": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeleteAccountScreen, {});
			case "account_recovery": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountRecoveryScreen, {});
			case "live_stream": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveStreamScreen, {});
			case "pk_battle": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PKBattleScreen, {});
			case "wallet": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WalletScreen, {});
			case "levels": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelSystemScreen, {});
			case "notifications": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotificationsScreen, {});
			case "search": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchScreen, {});
			case "settings": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsScreen, {});
			case "agency_management": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgencyManagementScreen, {});
			case "super_admin": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SuperAdminScreen, {});
			default: return null;
		}
	};
	const AUTH_OR_COMPETING_SCREENS = /* @__PURE__ */ new Set([
		"splash",
		"welcome",
		"register",
		"signin",
		"privacy_policy",
		"terms_conditions",
		"delete_account",
		"account_recovery",
		"live_stream",
		"pk_battle"
	]);
	const fullScreenElement = renderFullScreenRoute();
	const isAuthOrCompetingScreen = AUTH_OR_COMPETING_SCREENS.has(currentScreen);
	const keepPersistentPartyMounted = activePartyRoom !== null && !isAuthOrCompetingScreen;
	const isPrivateInboxActive = currentScreen === "chat_conversation" || activeConversation !== null || activePartyRoom !== null && !isPartyMinimized && currentScreen === "chat";
	const isPartyRoomOverlayFull = keepPersistentPartyMounted && !fullScreenElement && !isPrivateInboxActive && !isPartyMinimized;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative w-full h-full min-h-0 bg-[#F5F3FA] dark:bg-[#09070F] flex flex-col overflow-hidden transition-colors duration-200",
		children: [
			keepPersistentPartyMounted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: isPartyRoomOverlayFull ? "fixed inset-0 z-30 w-full h-full min-h-0 flex flex-col overflow-hidden bg-[#09070F]" : "fixed left-[-200vw] top-0 w-[100vw] h-[100dvh] opacity-0 pointer-events-none overflow-hidden",
				"aria-hidden": !isPartyRoomOverlayFull,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
					fallback: isPartyRoomOverlayFull ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenRouteFallback, {}) : null,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyRoomsScreen, {})
				})
			}),
			fullScreenElement ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 w-full h-full min-h-0 flex flex-col overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
					fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenRouteFallback, {}),
					children: fullScreenElement
				})
			}) : isPrivateInboxActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 w-full h-full min-h-0 flex flex-col overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
					fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenRouteFallback, {}),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatScreen, {})
				})
			}) : !isPartyRoomOverlayFull ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: mainTabScrollRef,
				className: `flex-1 w-full overflow-x-hidden min-h-0 overscroll-contain ${currentScreen === "moments" ? "overflow-hidden" : "overflow-y-auto"}`,
				children: [!(currentScreen === "moments" || currentScreen === "upload") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PullToRefresh, {
					scrollContainerRef: mainTabScrollRef,
					onRefresh: () => refreshScope()
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Suspense, {
					fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenRouteFallback, {}),
					children: [
						currentScreen === "home" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeScreen, {}),
						currentScreen === "party" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModerationGuard, {
							scope: "party",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyRoomsScreen, { forceDiscoveryView: Boolean(activePartyRoom && isPartyMinimized) })
						}),
						currentScreen === "moments" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MomentsScreen, {}),
						currentScreen === "store" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoreScreen, {}),
						currentScreen === "upload" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoUploadScreen, {}),
						currentScreen === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatScreen, {}),
						currentScreen === "profile" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserProfileScreen, {})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomNavigation, {})] }) : null,
			keepPersistentPartyMounted && !isPartyRoomOverlayFull && !isPrivateInboxActive && activePartyRoom && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyMiniDock, {
				room: activePartyRoom,
				isMuted: isMicMuted,
				onExpand: () => {
					setIsPartyMinimized(false);
					setCurrentScreen("party_room");
				},
				onLeave: () => {
					closePartyRoom(false);
				}
			})
		]
	});
};
var AppErrorBoundary = class extends import_react.Component {
	constructor(props) {
		super(props);
		this.state = {
			hasError: false,
			message: ""
		};
	}
	static getDerivedStateFromError(error) {
		return {
			hasError: true,
			message: error?.message || "An unexpected error occurred."
		};
	}
	render() {
		if (this.state.hasError) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full h-full min-h-[100dvh] bg-[#09070F] text-white flex flex-col items-center justify-center p-6 text-center space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-14 h-14 rounded-2xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-2xl",
					children: "⚠️"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1 max-w-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-extrabold text-white",
						children: "Something went wrong"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-400 leading-relaxed",
						children: "Please tap Reload to restore your session cleanly."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => this.setState({
						hasError: false,
						message: ""
					}),
					className: "px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-xs font-bold shadow-lg cursor-pointer",
					children: "Reload View"
				})
			]
		});
		return this.props.children;
	}
};
function App() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DeviceFrame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NativePlatformBridge, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PushNotificationBanner, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BatteryStatus, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfflineIndicator, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlobalFirestoreQuotaBanner, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlobalPushSettingsHost, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlobalWeeklyLeaderboardModal, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserBadgesModal, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicUserProfileModal, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileRegistrationModal, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountSwitcherModal, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminActionModals, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppErrorBoundary, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModerationGuard, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppContent, {}) }) })
	] }) }) });
}
var GlobalFirestoreQuotaBanner = () => {
	const { refreshScope } = useApp();
	const [quotaExceeded, setQuotaExceeded] = import_react.useState(false);
	const [dismissed, setDismissed] = import_react.useState(false);
	(0, import_react.useEffect)(() => {
		return subscribeToFirestoreQuotaExceeded((exceeded) => {
			setQuotaExceeded(exceeded);
			if (!exceeded) setDismissed(false);
		});
	}, []);
	if (!quotaExceeded || dismissed) return null;
	const pricingUrl = "https://firebase.google.com/pricing#cloud-firestore";
	const consoleDbUrl = `https://console.firebase.google.com/project/${FIRESTORE_PROJECT_ID}/firestore/databases/${FIRESTORE_DATABASE_ID}/data?openUpgradeDialog=true`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed top-[calc(var(--app-safe-top,0px)+12px)] inset-x-4 z-50 mx-auto max-w-md pointer-events-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-2xl border border-amber-400/40 bg-[#23190B]/95 backdrop-blur-xl px-4 py-3 text-xs text-amber-100 shadow-2xl space-y-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-bold text-amber-300",
					children: "Cloud Sync Quota Reached"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-amber-100/85 mt-0.5 leading-snug",
					children: "Daily Firestore Spark free-tier write quota was reached and resets tomorrow. Background cloud writes are paused while cached data stays active."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setDismissed(true),
					className: "px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold shrink-0 cursor-pointer",
					children: "Dismiss"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => refreshScope(),
						className: "px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/30 text-amber-200 text-[11px] font-bold cursor-pointer",
						children: "Retry Sync"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: consoleDbUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "px-3 py-1 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-white text-[11px] font-semibold",
						children: "Database Console"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: pricingUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "px-2.5 py-1 rounded-lg text-amber-300 hover:text-amber-200 underline text-[11px] font-medium",
						children: "Spark Limits"
					})
				]
			})]
		})
	});
};
var GlobalPushSettingsHost = () => {
	const { showPushSettingsModal, setShowPushSettingsModal } = useApp();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PushNotificationSettingsModal, {
		isOpen: showPushSettingsModal,
		onClose: () => setShowPushSettingsModal(false)
	});
};
// ../../@vite-plugin-pwa/virtual:pwa-register
var autoUpdateMode = "true";
var selfDestroying = "false";
var auto = autoUpdateMode === "true";
var autoDestroy = selfDestroying === "true";
function registerSW(options = {}) {
	const { immediate = false, onNeedReload, onNeedRefresh, onOfflineReady, onRegistered, onRegisteredSW, onRegisterError } = options;
	let wb;
	let registerPromise;
	let sendSkipWaitingMessage;
	const updateServiceWorker = async (_reloadPage = true) => {
		await registerPromise;
		if (!auto) sendSkipWaitingMessage?.();
	};
	async function register() {
		if ("serviceWorker" in navigator) {
			wb = await __vitePreload(async () => {
				const { Workbox } = await import("./workbox-window.prod.es5-CzJxx9q2.js");
				return { Workbox };
			}, []).then(({ Workbox }) => {
				return new Workbox("/sw.js", {
					scope: "/",
					type: "classic"
				});
			}).catch((e) => {
				onRegisterError?.(e);
			});
			if (!wb) return;
			sendSkipWaitingMessage = () => {
				wb?.messageSkipWaiting();
			};
			if (!autoDestroy) {
				if (auto) {
					wb.addEventListener("activated", (event) => {
						if (event.isUpdate || event.isExternal) {
							if (onNeedReload) onNeedReload();
							else window.location.reload();
						}
					});
					wb.addEventListener("installed", (event) => {
						if (!event.isUpdate) onOfflineReady?.();
					});
				} else {
					let onNeedRefreshCalled = false;
					const showSkipWaitingPrompt = () => {
						onNeedRefreshCalled = true;
						wb?.addEventListener("controlling", (event) => {
							if (event.isUpdate) {
								if (onNeedReload) onNeedReload();
								else window.location.reload();
							}
						});
						onNeedRefresh?.();
					};
					wb.addEventListener("installed", (event) => {
						if (typeof event.isUpdate === "undefined") {
							if (typeof event.isExternal !== "undefined") {
								if (event.isExternal) showSkipWaitingPrompt();
								else !onNeedRefreshCalled && onOfflineReady?.();
							} else !onNeedRefreshCalled && onOfflineReady?.();
						} else if (!event.isUpdate) onOfflineReady?.();
					});
					wb.addEventListener("waiting", showSkipWaitingPrompt);
				}
			}
			wb.register({ immediate }).then((r) => {
				if (onRegisteredSW) onRegisteredSW("/sw.js", r);
				else onRegistered?.(r);
			}).catch((e) => {
				onRegisterError?.(e);
			});
		}
	}
	registerPromise = register();
	return updateServiceWorker;
}
// src/services/pwaService.ts
var SW_UPDATE_INTERVAL_MS = 36e5;
var swInitialized = false;
/**
* Registers the Vite PWA Workbox Service Worker in web/PWA browsers.
* Skipped inside Capacitor native Android/iOS shells where assets are bundled locally.
*/
function initServiceWorker() {
	if (swInitialized) return;
	if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
	if (Capacitor.isNativePlatform()) return;
	swInitialized = true;
	try {
		registerSW({
			immediate: true,
			onRegisteredSW(_swUrl, registration) {
				if (!registration) return;
				setInterval(() => {
					if (typeof navigator !== "undefined" && navigator.onLine !== false) registration.update().catch(() => {});
				}, SW_UPDATE_INTERVAL_MS);
			},
			onRegisterError(error) {
				console.warn("[PWA] Service Worker registration skipped:", error);
			}
		});
	} catch (error) {
		console.warn("[PWA] Unable to initialize Service Worker:", error);
	}
}
// src/main.tsx
initServiceWorker();
(0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {}));
export { StoryViewerModal as A, buildPartyRoomDeepLink as B, searchPartyMusic as C, getLocalMusicBlobUrl as D, formatLocalMusicDuration as E, LevelBadgeIcon as F, RefreshScopeButton as G, isNativeShareSupported as H, PWAInstallButton as I, SUPPORTED_LANGUAGES as J, useTheme as K, usePWAInstall as L, VipAvatarFrame as M, resolveVipFrameTier as N, loadSavedGalleryAudioTracks as O, VipFrameSvg as P, AlphaMateLogo as R, sanitizePartyMusicTrackForFirestore as S, addGalleryAudioFilesDetailed as T, triggerNativePartyShare as U, buildSocialShareUrls as V, PullToRefresh as W, useTranslation as Y, copyToClipboard as _, ProfileBadgeShowcase as a, formatMusicDuration as b, formatGiftNumber as c, UserBadgeStrip as d, PartyPrivatePasswordModal as f, isValidPartyBackgroundTheme as g, PartyRoomAtmosphere as h, VerificationTicksInfoModal as i, VIP_TIER_CONFIGS as j, removeSavedGalleryAudioTrack as k, formatLeaderboardScore as l, PARTY_BACKGROUND_CATALOG as m, VerificationBadge as n, COIN_RATE_PKR as o, DEFAULT_PARTY_BACKGROUND_THEME as p, getLanguageOption as q, VerificationTicks as r, calculateCoinPricePkr as s, LinkedBioText as t, formatPkr as u, CreateStoryModal as v, uploadLocalPartyMusicTrack as w, resolvePlayableStreamUrls as x, fetchTrendingPartyMusic as y, ThemeToggle as z };

import { r as __exportAll } from "./rolldown-runtime-DQp2zzRu.js";
import { $ as updateEmail, A as linkWithCredential, B as sendSignInLinkToEmail, C as getAdditionalUserInfo, D as indexedDBLocalPersistence, E as inMemoryPersistence, G as signInWithEmailAndPassword, H as signInAnonymously, I as reload, J as signInWithPopup, K as signInWithEmailLink, L as revokeAccessToken, M as linkWithPopup, N as linkWithRedirect, R as sendEmailVerification, S as fetchSignInMethodsForEmail, T as getRedirectResult, V as setPersistence, W as signInWithCustomToken, Y as signInWithRedirect, Z as unlink, _ as browserSessionPersistence, b as createUserWithEmailAndPassword, c as FacebookAuthProvider, d as OAuthCredential, et as updatePassword, f as OAuthProvider, g as browserLocalPersistence, h as applyActionCode, j as linkWithPhoneNumber, k as isSignInWithEmailLink, l as GithubAuthProvider, m as TwitterAuthProvider, nt as verifyBeforeUpdateEmail, p as RecaptchaVerifier, q as signInWithPhoneNumber, s as EmailAuthProvider, tt as updateProfile, u as GoogleAuthProvider, v as confirmPasswordReset, w as getAuth, x as deleteUser, y as connectAuthEmulator, z as sendPasswordResetEmail } from "./vendor-firebase-UUq_qwwi.js";
// node_modules/@capacitor/core/dist/index.js
/*! Capacitor: https://capacitorjs.com/ - MIT License */
var ExceptionCode;
(function(ExceptionCode) {
	/**
	* API is not implemented.
	*
	* This usually means the API can't be used because it is not implemented for
	* the current platform.
	*/
	ExceptionCode["Unimplemented"] = "UNIMPLEMENTED";
	/**
	* API is not available.
	*
	* This means the API can't be used right now because:
	*   - it is currently missing a prerequisite, such as network connectivity
	*   - it requires a particular platform or browser version
	*/
	ExceptionCode["Unavailable"] = "UNAVAILABLE";
})(ExceptionCode || (ExceptionCode = {}));
var CapacitorException = class extends Error {
	constructor(message, code, data) {
		super(message);
		this.message = message;
		this.code = code;
		this.data = data;
	}
};
var getPlatformId = (win) => {
	var _a, _b;
	if (win === null || win === void 0 ? void 0 : win.androidBridge) return "android";
	else if ((_b = (_a = win === null || win === void 0 ? void 0 : win.webkit) === null || _a === void 0 ? void 0 : _a.messageHandlers) === null || _b === void 0 ? void 0 : _b.bridge) return "ios";
	else return "web";
};
var createCapacitor = (win) => {
	const capCustomPlatform = win.CapacitorCustomPlatform || null;
	const cap = win.Capacitor || {};
	const Plugins = cap.Plugins = cap.Plugins || {};
	const getPlatform = () => {
		return capCustomPlatform !== null ? capCustomPlatform.name : getPlatformId(win);
	};
	const isNativePlatform = () => getPlatform() !== "web";
	const isPluginAvailable = (pluginName) => {
		const plugin = registeredPlugins.get(pluginName);
		if (plugin === null || plugin === void 0 ? void 0 : plugin.platforms.has(getPlatform())) return true;
		if (getPluginHeader(pluginName)) return true;
		return false;
	};
	const getPluginHeader = (pluginName) => {
		var _a;
		return (_a = cap.PluginHeaders) === null || _a === void 0 ? void 0 : _a.find((h) => h.name === pluginName);
	};
	const handleError = (err) => win.console.error(err);
	const registeredPlugins = /* @__PURE__ */ new Map();
	const registerPlugin = (pluginName, jsImplementations = {}) => {
		const registeredPlugin = registeredPlugins.get(pluginName);
		if (registeredPlugin) {
			console.warn(`Capacitor plugin "${pluginName}" already registered. Cannot register plugins twice.`);
			return registeredPlugin.proxy;
		}
		const platform = getPlatform();
		const pluginHeader = getPluginHeader(pluginName);
		let jsImplementation;
		const loadPluginImplementation = async () => {
			if (!jsImplementation && platform in jsImplementations) jsImplementation = typeof jsImplementations[platform] === "function" ? jsImplementation = await jsImplementations[platform]() : jsImplementation = jsImplementations[platform];
			else if (capCustomPlatform !== null && !jsImplementation && "web" in jsImplementations) jsImplementation = typeof jsImplementations["web"] === "function" ? jsImplementation = await jsImplementations["web"]() : jsImplementation = jsImplementations["web"];
			return jsImplementation;
		};
		const createPluginMethod = (impl, prop) => {
			var _a, _b;
			if (pluginHeader) {
				const methodHeader = pluginHeader === null || pluginHeader === void 0 ? void 0 : pluginHeader.methods.find((m) => prop === m.name);
				if (methodHeader) {
					if (methodHeader.rtype === "promise") return (options) => cap.nativePromise(pluginName, prop.toString(), options);
					else return (options, callback) => cap.nativeCallback(pluginName, prop.toString(), options, callback);
				} else if (impl) return (_a = impl[prop]) === null || _a === void 0 ? void 0 : _a.bind(impl);
			} else if (impl) return (_b = impl[prop]) === null || _b === void 0 ? void 0 : _b.bind(impl);
			else throw new CapacitorException(`"${pluginName}" plugin is not implemented on ${platform}`, ExceptionCode.Unimplemented);
		};
		const createPluginMethodWrapper = (prop) => {
			let remove;
			const wrapper = (...args) => {
				const p = loadPluginImplementation().then((impl) => {
					const fn = createPluginMethod(impl, prop);
					if (fn) {
						const p = fn(...args);
						remove = p === null || p === void 0 ? void 0 : p.remove;
						return p;
					} else throw new CapacitorException(`"${pluginName}.${prop}()" is not implemented on ${platform}`, ExceptionCode.Unimplemented);
				});
				if (prop === "addListener") p.remove = async () => remove();
				return p;
			};
			wrapper.toString = () => `${prop.toString()}() { [capacitor code] }`;
			Object.defineProperty(wrapper, "name", {
				value: prop,
				writable: false,
				configurable: false
			});
			return wrapper;
		};
		const addListener = createPluginMethodWrapper("addListener");
		const removeListener = createPluginMethodWrapper("removeListener");
		const addListenerNative = (eventName, callback) => {
			const call = addListener({ eventName }, callback).then((callbackId) => callbackId);
			const remove = async () => {
				const callbackId = await call;
				await removeListener({
					eventName,
					callbackId
				});
			};
			const p = new Promise((resolve) => call.then(() => resolve({ remove })));
			p.remove = async () => {
				console.warn(`Using addListener() without 'await' is deprecated.`);
				await remove();
			};
			return p;
		};
		const proxy = new Proxy({}, { get(_, prop) {
			switch (prop) {
				case "$$typeof": return;
				case "toJSON": return () => ({});
				case "addListener": return pluginHeader ? addListenerNative : addListener;
				case "removeListener": return removeListener;
				default: return createPluginMethodWrapper(prop);
			}
		} });
		Plugins[pluginName] = proxy;
		registeredPlugins.set(pluginName, {
			name: pluginName,
			proxy,
			platforms: /* @__PURE__ */ new Set([...Object.keys(jsImplementations), ...pluginHeader ? [platform] : []])
		});
		return proxy;
	};
	if (!cap.convertFileSrc) cap.convertFileSrc = (filePath) => filePath;
	cap.getPlatform = getPlatform;
	cap.handleError = handleError;
	cap.isNativePlatform = isNativePlatform;
	cap.isPluginAvailable = isPluginAvailable;
	cap.registerPlugin = registerPlugin;
	cap.Exception = CapacitorException;
	cap.DEBUG = !!cap.DEBUG;
	cap.isLoggingEnabled = !!cap.isLoggingEnabled;
	return cap;
};
var initCapacitorGlobal = (win) => win.Capacitor = createCapacitor(win);
var Capacitor = /*#__PURE__*/ initCapacitorGlobal(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
var registerPlugin = Capacitor.registerPlugin;
/**
* Base class web plugins should extend.
*/
var WebPlugin = class {
	constructor() {
		this.listeners = {};
		this.retainedEventArguments = {};
		this.windowListeners = {};
	}
	addListener(eventName, listenerFunc) {
		let firstListener = false;
		if (!this.listeners[eventName]) {
			this.listeners[eventName] = [];
			firstListener = true;
		}
		this.listeners[eventName].push(listenerFunc);
		const windowListener = this.windowListeners[eventName];
		if (windowListener && !windowListener.registered) this.addWindowListener(windowListener);
		if (firstListener) this.sendRetainedArgumentsForEvent(eventName);
		const remove = async () => this.removeListener(eventName, listenerFunc);
		return Promise.resolve({ remove });
	}
	async removeAllListeners() {
		this.listeners = {};
		for (const listener in this.windowListeners) this.removeWindowListener(this.windowListeners[listener]);
		this.windowListeners = {};
	}
	notifyListeners(eventName, data, retainUntilConsumed) {
		const listeners = this.listeners[eventName];
		if (!listeners) {
			if (retainUntilConsumed) {
				let args = this.retainedEventArguments[eventName];
				if (!args) args = [];
				args.push(data);
				this.retainedEventArguments[eventName] = args;
			}
			return;
		}
		listeners.forEach((listener) => listener(data));
	}
	hasListeners(eventName) {
		var _a;
		return !!((_a = this.listeners[eventName]) === null || _a === void 0 ? void 0 : _a.length);
	}
	registerWindowListener(windowEventName, pluginEventName) {
		this.windowListeners[pluginEventName] = {
			registered: false,
			windowEventName,
			pluginEventName,
			handler: (event) => {
				this.notifyListeners(pluginEventName, event);
			}
		};
	}
	unimplemented(msg = "not implemented") {
		return new Capacitor.Exception(msg, ExceptionCode.Unimplemented);
	}
	unavailable(msg = "not available") {
		return new Capacitor.Exception(msg, ExceptionCode.Unavailable);
	}
	async removeListener(eventName, listenerFunc) {
		const listeners = this.listeners[eventName];
		if (!listeners) return;
		const index = listeners.indexOf(listenerFunc);
		if (index !== -1) this.listeners[eventName].splice(index, 1);
		if (!this.listeners[eventName].length) this.removeWindowListener(this.windowListeners[eventName]);
	}
	addWindowListener(handle) {
		window.addEventListener(handle.windowEventName, handle.handler);
		handle.registered = true;
	}
	removeWindowListener(handle) {
		if (!handle) return;
		window.removeEventListener(handle.windowEventName, handle.handler);
		handle.registered = false;
	}
	sendRetainedArgumentsForEvent(eventName) {
		const args = this.retainedEventArguments[eventName];
		if (!args) return;
		delete this.retainedEventArguments[eventName];
		args.forEach((arg) => {
			this.notifyListeners(eventName, arg);
		});
	}
};
/******** END WEB VIEW PLUGIN ********/
/******** COOKIES PLUGIN ********/
/**
* Safely web encode a string value (inspired by js-cookie)
* @param str The string value to encode
*/
var encode = (str) => encodeURIComponent(str).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape);
/**
* Safely web decode a string value (inspired by js-cookie)
* @param str The string value to decode
*/
var decode = (str) => str.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
var CapacitorCookiesPluginWeb = class extends WebPlugin {
	async getCookies() {
		const cookies = document.cookie;
		const cookieMap = {};
		cookies.split(";").forEach((cookie) => {
			if (cookie.length <= 0) return;
			let [key, value] = cookie.replace(/=/, "CAP_COOKIE").split("CAP_COOKIE");
			key = decode(key).trim();
			value = decode(value).trim();
			cookieMap[key] = value;
		});
		return cookieMap;
	}
	async setCookie(options) {
		try {
			const encodedKey = encode(options.key);
			const encodedValue = encode(options.value);
			const expires = options.expires ? `; expires=${options.expires.replace("expires=", "")}` : "";
			const path = (options.path || "/").replace("path=", "");
			const domain = options.url != null && options.url.length > 0 ? `domain=${options.url}` : "";
			document.cookie = `${encodedKey}=${encodedValue || ""}${expires}; path=${path}; ${domain};`;
		} catch (error) {
			return Promise.reject(error);
		}
	}
	async deleteCookie(options) {
		try {
			document.cookie = `${options.key}=; Max-Age=0`;
		} catch (error) {
			return Promise.reject(error);
		}
	}
	async clearCookies() {
		try {
			const cookies = document.cookie.split(";") || [];
			for (const cookie of cookies) document.cookie = cookie.replace(/^ +/, "").replace(/=.*/, `=;expires=${(/* @__PURE__ */ new Date()).toUTCString()};path=/`);
		} catch (error) {
			return Promise.reject(error);
		}
	}
	async clearAllCookies() {
		try {
			await this.clearCookies();
		} catch (error) {
			return Promise.reject(error);
		}
	}
};
registerPlugin("CapacitorCookies", { web: () => new CapacitorCookiesPluginWeb() });
/**
* Read in a Blob value and return it as a base64 string
* @param blob The blob value to convert to a base64 string
*/
var readBlobAsBase64 = async (blob) => new Promise((resolve, reject) => {
	const reader = new FileReader();
	reader.onload = () => {
		const base64String = reader.result;
		resolve(base64String.indexOf(",") >= 0 ? base64String.split(",")[1] : base64String);
	};
	reader.onerror = (error) => reject(error);
	reader.readAsDataURL(blob);
});
/**
* Normalize an HttpHeaders map by lowercasing all of the values
* @param headers The HttpHeaders object to normalize
*/
var normalizeHttpHeaders = (headers = {}) => {
	const originalKeys = Object.keys(headers);
	return Object.keys(headers).map((k) => k.toLocaleLowerCase()).reduce((acc, key, index) => {
		acc[key] = headers[originalKeys[index]];
		return acc;
	}, {});
};
/**
* Builds a string of url parameters that
* @param params A map of url parameters
* @param shouldEncode true if you should encodeURIComponent() the values (true by default)
*/
var buildUrlParams = (params, shouldEncode = true) => {
	if (!params) return null;
	return Object.entries(params).reduce((accumulator, entry) => {
		const [key, value] = entry;
		let encodedValue;
		let item;
		if (Array.isArray(value)) {
			item = "";
			value.forEach((str) => {
				encodedValue = shouldEncode ? encodeURIComponent(str) : str;
				item += `${key}=${encodedValue}&`;
			});
			item.slice(0, -1);
		} else {
			encodedValue = shouldEncode ? encodeURIComponent(value) : value;
			item = `${key}=${encodedValue}`;
		}
		return `${accumulator}&${item}`;
	}, "").substr(1);
};
/**
* Build the RequestInit object based on the options passed into the initial request
* @param options The Http plugin options
* @param extra Any extra RequestInit values
*/
var buildRequestInit = (options, extra = {}) => {
	const output = Object.assign({
		method: options.method || "GET",
		headers: options.headers
	}, extra);
	const type = normalizeHttpHeaders(options.headers)["content-type"] || "";
	if (typeof options.data === "string") output.body = options.data;
	else if (type.includes("application/x-www-form-urlencoded")) {
		const params = new URLSearchParams();
		for (const [key, value] of Object.entries(options.data || {})) params.set(key, value);
		output.body = params.toString();
	} else if (type.includes("multipart/form-data") || options.data instanceof FormData) {
		const form = new FormData();
		if (options.data instanceof FormData) options.data.forEach((value, key) => {
			form.append(key, value);
		});
		else for (const key of Object.keys(options.data)) form.append(key, options.data[key]);
		output.body = form;
		const headers = new Headers(output.headers);
		headers.delete("content-type");
		output.headers = headers;
	} else if (type.includes("application/json") || typeof options.data === "object") output.body = JSON.stringify(options.data);
	return output;
};
var CapacitorHttpPluginWeb = class extends WebPlugin {
	/**
	* Perform an Http request given a set of options
	* @param options Options to build the HTTP request
	*/
	async request(options) {
		const requestInit = buildRequestInit(options, options.webFetchExtra);
		const urlParams = buildUrlParams(options.params, options.shouldEncodeUrlParams);
		const url = urlParams ? `${options.url}?${urlParams}` : options.url;
		const response = await fetch(url, requestInit);
		const contentType = response.headers.get("content-type") || "";
		let { responseType = "text" } = response.ok ? options : {};
		if (contentType.includes("application/json")) responseType = "json";
		let data;
		let blob;
		switch (responseType) {
			case "arraybuffer":
			case "blob":
				blob = await response.blob();
				data = await readBlobAsBase64(blob);
				break;
			case "json":
				data = await response.json();
				break;
			default: data = await response.text();
		}
		const headers = {};
		response.headers.forEach((value, key) => {
			headers[key] = value;
		});
		return {
			data,
			headers,
			status: response.status,
			url: response.url
		};
	}
	/**
	* Perform an Http GET request given a set of options
	* @param options Options to build the HTTP request
	*/
	async get(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "GET" }));
	}
	/**
	* Perform an Http POST request given a set of options
	* @param options Options to build the HTTP request
	*/
	async post(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "POST" }));
	}
	/**
	* Perform an Http PUT request given a set of options
	* @param options Options to build the HTTP request
	*/
	async put(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "PUT" }));
	}
	/**
	* Perform an Http PATCH request given a set of options
	* @param options Options to build the HTTP request
	*/
	async patch(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "PATCH" }));
	}
	/**
	* Perform an Http DELETE request given a set of options
	* @param options Options to build the HTTP request
	*/
	async delete(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "DELETE" }));
	}
};
var CapacitorHttp = registerPlugin("CapacitorHttp", { web: () => new CapacitorHttpPluginWeb() });
/******** END HTTP PLUGIN ********/
/******** SYSTEM BARS PLUGIN ********/
/**
* Available status bar styles.
*/
var SystemBarsStyle;
(function(SystemBarsStyle) {
	/**
	* Light system bar content on a dark background.
	*
	* @since 8.0.0
	*/
	SystemBarsStyle["Dark"] = "DARK";
	/**
	* For dark system bar content on a light background.
	*
	* @since 8.0.0
	*/
	SystemBarsStyle["Light"] = "LIGHT";
	/**
	* The style is based on the device appearance or the underlying content.
	* If the device is using Dark mode, the system bars content will be light.
	* If the device is using Light mode, the system bars content will be dark.
	*
	* @since 8.0.0
	*/
	SystemBarsStyle["Default"] = "DEFAULT";
})(SystemBarsStyle || (SystemBarsStyle = {}));
/**
* Available system bar types.
*/
var SystemBarType;
(function(SystemBarType) {
	/**
	* The top status bar on both Android and iOS.
	*
	* @since 8.0.0
	*/
	SystemBarType["StatusBar"] = "StatusBar";
	/**
	* The navigation bar (or gesture bar on iOS) on both Android and iOS.
	*
	* @since 8.0.0
	*/
	SystemBarType["NavigationBar"] = "NavigationBar";
})(SystemBarType || (SystemBarType = {}));
var SystemBarsPluginWeb = class extends WebPlugin {
	async setStyle() {
		this.unavailable("not available for web");
	}
	async setAnimation() {
		this.unavailable("not available for web");
	}
	async show() {
		this.unavailable("not available for web");
	}
	async hide() {
		this.unavailable("not available for web");
	}
};
registerPlugin("SystemBars", { web: () => new SystemBarsPluginWeb() });
// node_modules/@capacitor-firebase/authentication/dist/esm/definitions.js
/**
* @since 5.2.0
*/
var Persistence;
(function(Persistence) {
	/**
	* Long term persistence using IndexedDB.
	*
	* @since 5.2.0
	*/
	Persistence["IndexedDbLocal"] = "INDEXED_DB_LOCAL";
	/**
	* No persistence.
	*
	* @since 5.2.0
	*/
	Persistence["InMemory"] = "IN_MEMORY";
	/**
	* Long term persistence using local storage.
	*
	* @since 5.2.0
	*/
	Persistence["BrowserLocal"] = "BROWSER_LOCAL";
	/**
	* Temporary persistence using session storage.
	*
	* @since 5.2.0
	*/
	Persistence["BrowserSession"] = "BROWSER_SESSION";
})(Persistence || (Persistence = {}));
var ProviderId;
(function(ProviderId) {
	ProviderId["APPLE"] = "apple.com";
	ProviderId["FACEBOOK"] = "facebook.com";
	ProviderId["GAME_CENTER"] = "gc.apple.com";
	ProviderId["GITHUB"] = "github.com";
	ProviderId["GOOGLE"] = "google.com";
	ProviderId["MICROSOFT"] = "microsoft.com";
	ProviderId["PLAY_GAMES"] = "playgames.google.com";
	ProviderId["TWITTER"] = "twitter.com";
	ProviderId["YAHOO"] = "yahoo.com";
	ProviderId["PASSWORD"] = "password";
	ProviderId["PHONE"] = "phone";
})(ProviderId || (ProviderId = {}));
// \0vite/preload-helper.js
var scriptRel = "modulepreload";
var assetsURL = function(dep) {
	return "/" + dep;
};
var seen = {};
var isCssPreloadUrl = function isCssPreloadUrl(url) {
	return url.pathname.endsWith(".css");
};
var preloadOnce = function preloadOnce(seen, href, preload) {
	if (href in seen) return seen[href];
	const promise = preload();
	if (!promise) {
		seen[href] = void 0;
		return;
	}
	const preloadPromise = promise.then(() => {
		seen[href] = void 0;
	}, (err) => {
		seen[href] = void 0;
		throw err;
	});
	seen[href] = preloadPromise;
	return preloadPromise;
};
var __vitePreload = function preload(baseModule, deps, importerUrl) {
	let promise = Promise.resolve();
	if (deps && deps.length > 0) {
		let preloadedHrefs;
		const cspNonceMeta = document.querySelector("meta[property=csp-nonce]");
		const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
		function allSettled(promises) {
			return Promise.all(promises.map((p) => Promise.resolve(p).then((value) => ({
				status: "fulfilled",
				value
			}), (reason) => ({
				status: "rejected",
				reason
			}))));
		}
		function importMetaResolve(specifier) {
			if (import.meta.resolve) return new URL(import.meta.resolve(specifier));
			return new URL(
				specifier,
				/** #__KEEP__ */
				import.meta.url
			);
		}
		promise = allSettled(deps.map((depString) => {
			depString = assetsURL(depString, importerUrl);
			const dep = importMetaResolve(depString);
			const isCss = isCssPreloadUrl(dep);
			return preloadOnce(seen, dep.href, () => {
				if (preloadedHrefs === void 0) {
					preloadedHrefs = {
						all: /* @__PURE__ */ new Set(),
						styles: /* @__PURE__ */ new Set()
					};
					const links = document.getElementsByTagName("link");
					for (let i = links.length - 1; i >= 0; i--) {
						const link = links[i];
						preloadedHrefs.all.add(link.href);
						if (link.rel === "stylesheet") preloadedHrefs.styles.add(link.href);
					}
				}
				if ((isCss ? preloadedHrefs.styles : preloadedHrefs.all).has(dep.href)) return;
				const link = document.createElement("link");
				link.rel = isCss ? "stylesheet" : scriptRel;
				if (!isCss) link.as = "script";
				link.crossOrigin = "";
				link.href = dep.href;
				if (cspNonce) link.setAttribute("nonce", cspNonce);
				document.head.appendChild(link);
				if (isCss) return new Promise((res, rej) => {
					const handleSettle = (e) => {
						link.removeEventListener("load", handleSettle);
						link.removeEventListener("error", handleSettle);
						if (e.type === "error") rej(/* @__PURE__ */ new Error(`Unable to preload CSS for ${dep}`));
						else res(e);
					};
					link.addEventListener("load", handleSettle);
					link.addEventListener("error", handleSettle);
				});
			});
		}).filter((p) => p !== void 0));
	}
	function handlePreloadError(err) {
		const e = new Event("vite:preloadError", { cancelable: true });
		e.payload = err;
		window.dispatchEvent(e);
		if (!e.defaultPrevented) throw err;
	}
	return promise.then((res) => {
		for (const item of res || []) {
			if (item.status !== "rejected") continue;
			handlePreloadError(item.reason);
		}
		return baseModule().catch(handlePreloadError);
	});
};
// node_modules/@capacitor-firebase/authentication/dist/esm/index.js
var FirebaseAuthentication = registerPlugin("FirebaseAuthentication", { web: () => __vitePreload(() => Promise.resolve().then(() => web_exports$1).then((m) => new m.FirebaseAuthenticationWeb()), void 0) });
// node_modules/@capacitor/push-notifications/dist/esm/index.js
var PushNotifications = registerPlugin("PushNotifications", {});
// node_modules/@capacitor/app/dist/esm/index.js
var App = registerPlugin("App", { web: () => __vitePreload(() => Promise.resolve().then(() => web_exports).then((m) => new m.AppWeb()), void 0) });
// node_modules/@capacitor/status-bar/dist/esm/definitions.js
var Style;
(function(Style) {
	/**
	* Light text for dark backgrounds.
	*
	* @since 1.0.0
	*/
	Style["Dark"] = "DARK";
	/**
	* Dark text for light backgrounds.
	*
	* @since 1.0.0
	*/
	Style["Light"] = "LIGHT";
	/**
	* The style is based on the device appearance.
	* If the device is using Dark mode, the statusbar text will be light.
	* If the device is using Light mode, the statusbar text will be dark.
	*
	* @since 1.0.0
	*/
	Style["Default"] = "DEFAULT";
})(Style || (Style = {}));
var Animation;
(function(Animation) {
	/**
	* No animation during show/hide.
	*
	* @since 1.0.0
	*/
	Animation["None"] = "NONE";
	/**
	* Slide animation during show/hide.
	* It doesn't work on iOS 15+.
	*
	* @deprecated Use Animation.Fade or Animation.None instead.
	*
	* @since 1.0.0
	*/
	Animation["Slide"] = "SLIDE";
	/**
	* Fade animation during show/hide.
	*
	* @since 1.0.0
	*/
	Animation["Fade"] = "FADE";
})(Animation || (Animation = {}));
// node_modules/@capacitor/status-bar/dist/esm/index.js
var StatusBar = registerPlugin("StatusBar");
// node_modules/@capacitor-firebase/authentication/dist/esm/web.js
var web_exports$1 = /* @__PURE__ */ __exportAll({ FirebaseAuthenticationWeb: () => FirebaseAuthenticationWeb });
var FirebaseAuthenticationWeb = class FirebaseAuthenticationWeb extends WebPlugin {
	constructor() {
		super();
		this.lastConfirmationResult = /* @__PURE__ */ new Map();
		const auth = getAuth();
		auth.onAuthStateChanged((user) => this.handleAuthStateChange(user));
		auth.onIdTokenChanged((user) => void this.handleIdTokenChange(user));
	}
	async applyActionCode(options) {
		const auth = getAuth();
		return applyActionCode(auth, options.oobCode);
	}
	async createUserWithEmailAndPassword(options) {
		const auth = getAuth();
		const userCredential = await createUserWithEmailAndPassword(auth, options.email, options.password);
		return this.createSignInResult(userCredential, null);
	}
	async confirmPasswordReset(options) {
		const auth = getAuth();
		return confirmPasswordReset(auth, options.oobCode, options.newPassword);
	}
	async confirmVerificationCode(options) {
		const { verificationCode, verificationId } = options;
		const confirmationResult = this.lastConfirmationResult.get(verificationId);
		if (!confirmationResult) throw new Error(FirebaseAuthenticationWeb.ERROR_CONFIRMATION_RESULT_MISSING);
		const userCredential = await confirmationResult.confirm(verificationCode);
		return this.createSignInResult(userCredential, null);
	}
	async deleteUser() {
		const currentUser = getAuth().currentUser;
		if (!currentUser) throw new Error(FirebaseAuthenticationWeb.ERROR_NO_USER_SIGNED_IN);
		return deleteUser(currentUser);
	}
	async fetchSignInMethodsForEmail(options) {
		const auth = getAuth();
		return { signInMethods: await fetchSignInMethodsForEmail(auth, options.email) };
	}
	async getPendingAuthResult() {
		throw this.unimplemented("Not implemented on web.");
	}
	async getCurrentUser() {
		const auth = getAuth();
		return { user: this.createUserResult(auth.currentUser) };
	}
	async getIdToken(options) {
		const auth = getAuth();
		if (!auth.currentUser) throw new Error(FirebaseAuthenticationWeb.ERROR_NO_USER_SIGNED_IN);
		return { token: await auth.currentUser.getIdToken(options === null || options === void 0 ? void 0 : options.forceRefresh) || "" };
	}
	async getIdTokenResult(options) {
		const auth = getAuth();
		if (!auth.currentUser) throw new Error(FirebaseAuthenticationWeb.ERROR_NO_USER_SIGNED_IN);
		const idTokenResult = await auth.currentUser.getIdTokenResult(options === null || options === void 0 ? void 0 : options.forceRefresh);
		return Object.assign(Object.assign({}, idTokenResult), {
			authTime: Date.parse(idTokenResult.authTime),
			expirationTime: Date.parse(idTokenResult.expirationTime),
			issuedAtTime: Date.parse(idTokenResult.issuedAtTime)
		});
	}
	async getRedirectResult() {
		const auth = getAuth();
		const userCredential = await getRedirectResult(auth);
		const authCredential = userCredential ? OAuthProvider.credentialFromResult(userCredential) : null;
		return this.createSignInResult(userCredential, authCredential);
	}
	async getTenantId() {
		return { tenantId: getAuth().tenantId };
	}
	async isSignInWithEmailLink(options) {
		const auth = getAuth();
		return { isSignInWithEmailLink: isSignInWithEmailLink(auth, options.emailLink) };
	}
	async linkWithApple(options) {
		const provider = new OAuthProvider(ProviderId.APPLE);
		this.applySignInOptions(options || {}, provider);
		const userCredential = await this.linkCurrentUserWithPopupOrRedirect(provider, options === null || options === void 0 ? void 0 : options.mode);
		const authCredential = OAuthProvider.credentialFromResult(userCredential);
		return this.createSignInResult(userCredential, authCredential);
	}
	async linkWithEmailAndPassword(options) {
		const authCredential = EmailAuthProvider.credential(options.email, options.password);
		const userCredential = await this.linkCurrentUserWithCredential(authCredential);
		return this.createSignInResult(userCredential, authCredential);
	}
	async linkWithEmailLink(options) {
		const authCredential = EmailAuthProvider.credentialWithLink(options.email, options.emailLink);
		const userCredential = await this.linkCurrentUserWithCredential(authCredential);
		return this.createSignInResult(userCredential, authCredential);
	}
	async linkWithFacebook(options) {
		const provider = new FacebookAuthProvider();
		this.applySignInOptions(options || {}, provider);
		const userCredential = await this.linkCurrentUserWithPopupOrRedirect(provider, options === null || options === void 0 ? void 0 : options.mode);
		const authCredential = FacebookAuthProvider.credentialFromResult(userCredential);
		return this.createSignInResult(userCredential, authCredential);
	}
	async linkWithGameCenter() {
		throw this.unimplemented("Not implemented on web.");
	}
	async linkWithGithub(options) {
		const provider = new GithubAuthProvider();
		this.applySignInOptions(options || {}, provider);
		const userCredential = await this.linkCurrentUserWithPopupOrRedirect(provider, options === null || options === void 0 ? void 0 : options.mode);
		const authCredential = GithubAuthProvider.credentialFromResult(userCredential);
		return this.createSignInResult(userCredential, authCredential);
	}
	async linkWithGoogle(options) {
		const provider = new GoogleAuthProvider();
		this.applySignInOptions(options || {}, provider);
		const userCredential = await this.linkCurrentUserWithPopupOrRedirect(provider, options === null || options === void 0 ? void 0 : options.mode);
		const authCredential = GoogleAuthProvider.credentialFromResult(userCredential);
		return this.createSignInResult(userCredential, authCredential);
	}
	async linkWithMicrosoft(options) {
		const provider = new OAuthProvider(ProviderId.MICROSOFT);
		this.applySignInOptions(options || {}, provider);
		const userCredential = await this.linkCurrentUserWithPopupOrRedirect(provider, options === null || options === void 0 ? void 0 : options.mode);
		const authCredential = OAuthProvider.credentialFromResult(userCredential);
		return this.createSignInResult(userCredential, authCredential);
	}
	async linkWithOpenIdConnect(options) {
		const provider = new OAuthProvider(options.providerId);
		this.applySignInOptions(options, provider);
		const userCredential = await this.linkCurrentUserWithPopupOrRedirect(provider, options.mode);
		const authCredential = OAuthProvider.credentialFromResult(userCredential);
		return this.createSignInResult(userCredential, authCredential);
	}
	async linkWithPhoneNumber(options) {
		const currentUser = getAuth().currentUser;
		if (!currentUser) throw new Error(FirebaseAuthenticationWeb.ERROR_NO_USER_SIGNED_IN);
		if (!options.phoneNumber) throw new Error(FirebaseAuthenticationWeb.ERROR_PHONE_NUMBER_MISSING);
		if (!options.recaptchaVerifier || !(options.recaptchaVerifier instanceof RecaptchaVerifier)) throw new Error(FirebaseAuthenticationWeb.ERROR_RECAPTCHA_VERIFIER_MISSING);
		try {
			const confirmationResult = await linkWithPhoneNumber(currentUser, options.phoneNumber, options.recaptchaVerifier);
			const { verificationId } = confirmationResult;
			this.lastConfirmationResult.set(verificationId, confirmationResult);
			const event = { verificationId };
			this.notifyListeners(FirebaseAuthenticationWeb.PHONE_CODE_SENT_EVENT, event);
		} catch (error) {
			const event = {
				message: this.getErrorMessage(error),
				code: this.getErrorCode(error)
			};
			this.notifyListeners(FirebaseAuthenticationWeb.PHONE_VERIFICATION_FAILED_EVENT, event);
		}
	}
	async linkWithPlayGames() {
		throw this.unimplemented("Not implemented on web.");
	}
	async linkWithTwitter(options) {
		const provider = new TwitterAuthProvider();
		this.applySignInOptions(options || {}, provider);
		const userCredential = await this.linkCurrentUserWithPopupOrRedirect(provider, options === null || options === void 0 ? void 0 : options.mode);
		const authCredential = TwitterAuthProvider.credentialFromResult(userCredential);
		return this.createSignInResult(userCredential, authCredential);
	}
	async linkWithYahoo(options) {
		const provider = new OAuthProvider(ProviderId.YAHOO);
		this.applySignInOptions(options || {}, provider);
		const userCredential = await this.linkCurrentUserWithPopupOrRedirect(provider, options === null || options === void 0 ? void 0 : options.mode);
		const authCredential = OAuthProvider.credentialFromResult(userCredential);
		return this.createSignInResult(userCredential, authCredential);
	}
	async reload() {
		const currentUser = getAuth().currentUser;
		if (!currentUser) throw new Error(FirebaseAuthenticationWeb.ERROR_NO_USER_SIGNED_IN);
		return reload(currentUser);
	}
	async revokeAccessToken(options) {
		const auth = getAuth();
		return revokeAccessToken(auth, options.token);
	}
	async sendEmailVerification(options) {
		const currentUser = getAuth().currentUser;
		if (!currentUser) throw new Error(FirebaseAuthenticationWeb.ERROR_NO_USER_SIGNED_IN);
		return sendEmailVerification(currentUser, options === null || options === void 0 ? void 0 : options.actionCodeSettings);
	}
	async sendPasswordResetEmail(options) {
		const auth = getAuth();
		return sendPasswordResetEmail(auth, options.email, options.actionCodeSettings);
	}
	async sendSignInLinkToEmail(options) {
		const auth = getAuth();
		return sendSignInLinkToEmail(auth, options.email, options.actionCodeSettings);
	}
	async setLanguageCode(options) {
		const auth = getAuth();
		auth.languageCode = options.languageCode;
	}
	async setPersistence(options) {
		const auth = getAuth();
		switch (options.persistence) {
			case Persistence.BrowserLocal:
				await setPersistence(auth, browserLocalPersistence);
				break;
			case Persistence.BrowserSession:
				await setPersistence(auth, browserSessionPersistence);
				break;
			case Persistence.IndexedDbLocal:
				await setPersistence(auth, indexedDBLocalPersistence);
				break;
			case Persistence.InMemory: await setPersistence(auth, inMemoryPersistence);
		}
	}
	async setTenantId(options) {
		const auth = getAuth();
		auth.tenantId = options.tenantId;
	}
	async signInAnonymously() {
		const auth = getAuth();
		const userCredential = await signInAnonymously(auth);
		return this.createSignInResult(userCredential, null);
	}
	async signInWithApple(options) {
		const provider = new OAuthProvider(ProviderId.APPLE);
		this.applySignInOptions(options || {}, provider);
		const userCredential = await this.signInWithPopupOrRedirect(provider, options === null || options === void 0 ? void 0 : options.mode);
		const authCredential = OAuthProvider.credentialFromResult(userCredential);
		return this.createSignInResult(userCredential, authCredential);
	}
	async signInWithCustomToken(options) {
		const auth = getAuth();
		const userCredential = await signInWithCustomToken(auth, options.token);
		return this.createSignInResult(userCredential, null);
	}
	async signInWithEmailAndPassword(options) {
		const auth = getAuth();
		const userCredential = await signInWithEmailAndPassword(auth, options.email, options.password);
		return this.createSignInResult(userCredential, null);
	}
	async signInWithEmailLink(options) {
		const auth = getAuth();
		const userCredential = await signInWithEmailLink(auth, options.email, options.emailLink);
		return this.createSignInResult(userCredential, null);
	}
	async signInWithFacebook(options) {
		const provider = new FacebookAuthProvider();
		this.applySignInOptions(options || {}, provider);
		const userCredential = await this.signInWithPopupOrRedirect(provider, options === null || options === void 0 ? void 0 : options.mode);
		const authCredential = FacebookAuthProvider.credentialFromResult(userCredential);
		return this.createSignInResult(userCredential, authCredential);
	}
	async signInWithGithub(options) {
		const provider = new GithubAuthProvider();
		this.applySignInOptions(options || {}, provider);
		const userCredential = await this.signInWithPopupOrRedirect(provider, options === null || options === void 0 ? void 0 : options.mode);
		const authCredential = GithubAuthProvider.credentialFromResult(userCredential);
		return this.createSignInResult(userCredential, authCredential);
	}
	async signInWithGoogle(options) {
		const provider = new GoogleAuthProvider();
		this.applySignInOptions(options || {}, provider);
		const userCredential = await this.signInWithPopupOrRedirect(provider, options === null || options === void 0 ? void 0 : options.mode);
		const authCredential = GoogleAuthProvider.credentialFromResult(userCredential);
		return this.createSignInResult(userCredential, authCredential);
	}
	async signInWithMicrosoft(options) {
		const provider = new OAuthProvider(ProviderId.MICROSOFT);
		this.applySignInOptions(options || {}, provider);
		const userCredential = await this.signInWithPopupOrRedirect(provider, options === null || options === void 0 ? void 0 : options.mode);
		const authCredential = OAuthProvider.credentialFromResult(userCredential);
		return this.createSignInResult(userCredential, authCredential);
	}
	async signInWithOpenIdConnect(options) {
		const provider = new OAuthProvider(options.providerId);
		this.applySignInOptions(options, provider);
		const userCredential = await this.signInWithPopupOrRedirect(provider, options.mode);
		const authCredential = OAuthProvider.credentialFromResult(userCredential);
		return this.createSignInResult(userCredential, authCredential);
	}
	async signInWithPhoneNumber(options) {
		if (!options.phoneNumber) throw new Error(FirebaseAuthenticationWeb.ERROR_PHONE_NUMBER_MISSING);
		if (!options.recaptchaVerifier || !(options.recaptchaVerifier instanceof RecaptchaVerifier)) throw new Error(FirebaseAuthenticationWeb.ERROR_RECAPTCHA_VERIFIER_MISSING);
		const auth = getAuth();
		try {
			const confirmationResult = await signInWithPhoneNumber(auth, options.phoneNumber, options.recaptchaVerifier);
			const { verificationId } = confirmationResult;
			this.lastConfirmationResult.set(verificationId, confirmationResult);
			const event = { verificationId };
			this.notifyListeners(FirebaseAuthenticationWeb.PHONE_CODE_SENT_EVENT, event);
		} catch (error) {
			const event = {
				message: this.getErrorMessage(error),
				code: this.getErrorCode(error)
			};
			this.notifyListeners(FirebaseAuthenticationWeb.PHONE_VERIFICATION_FAILED_EVENT, event);
		}
	}
	async signInWithPlayGames() {
		throw this.unimplemented("Not implemented on web.");
	}
	async signInWithGameCenter() {
		throw this.unimplemented("Not implemented on web.");
	}
	async signInWithTwitter(options) {
		const provider = new TwitterAuthProvider();
		this.applySignInOptions(options || {}, provider);
		const userCredential = await this.signInWithPopupOrRedirect(provider, options === null || options === void 0 ? void 0 : options.mode);
		const authCredential = TwitterAuthProvider.credentialFromResult(userCredential);
		return this.createSignInResult(userCredential, authCredential);
	}
	async signInWithYahoo(options) {
		const provider = new OAuthProvider(ProviderId.YAHOO);
		this.applySignInOptions(options || {}, provider);
		const userCredential = await this.signInWithPopupOrRedirect(provider, options === null || options === void 0 ? void 0 : options.mode);
		const authCredential = OAuthProvider.credentialFromResult(userCredential);
		return this.createSignInResult(userCredential, authCredential);
	}
	async signOut() {
		await getAuth().signOut();
	}
	async unlink(options) {
		const auth = getAuth();
		if (!auth.currentUser) throw new Error(FirebaseAuthenticationWeb.ERROR_NO_USER_SIGNED_IN);
		const user = await unlink(auth.currentUser, options.providerId);
		return { user: this.createUserResult(user) };
	}
	async updateEmail(options) {
		const currentUser = getAuth().currentUser;
		if (!currentUser) throw new Error(FirebaseAuthenticationWeb.ERROR_NO_USER_SIGNED_IN);
		return updateEmail(currentUser, options.newEmail);
	}
	async updatePassword(options) {
		const currentUser = getAuth().currentUser;
		if (!currentUser) throw new Error(FirebaseAuthenticationWeb.ERROR_NO_USER_SIGNED_IN);
		return updatePassword(currentUser, options.newPassword);
	}
	async updateProfile(options) {
		const currentUser = getAuth().currentUser;
		if (!currentUser) throw new Error(FirebaseAuthenticationWeb.ERROR_NO_USER_SIGNED_IN);
		return updateProfile(currentUser, {
			displayName: options.displayName,
			photoURL: options.photoUrl
		});
	}
	async useAppLanguage() {
		getAuth().useDeviceLanguage();
	}
	async useEmulator(options) {
		const auth = getAuth();
		const port = options.port || 9099;
		const scheme = options.scheme || "http";
		const connectOptions = options.disableWarnings === void 0 ? void 0 : { disableWarnings: options.disableWarnings };
		if (options.host.includes("://")) connectAuthEmulator(auth, `${options.host}:${port}`, connectOptions);
		else connectAuthEmulator(auth, `${scheme}://${options.host}:${port}`, connectOptions);
	}
	async verifyBeforeUpdateEmail(options) {
		const currentUser = getAuth().currentUser;
		if (!currentUser) throw new Error(FirebaseAuthenticationWeb.ERROR_NO_USER_SIGNED_IN);
		return verifyBeforeUpdateEmail(currentUser, options === null || options === void 0 ? void 0 : options.newEmail, options === null || options === void 0 ? void 0 : options.actionCodeSettings);
	}
	handleAuthStateChange(user) {
		const change = { user: this.createUserResult(user) };
		this.notifyListeners(FirebaseAuthenticationWeb.AUTH_STATE_CHANGE_EVENT, change, true);
	}
	async handleIdTokenChange(user) {
		if (!user) return;
		const result = { token: await user.getIdToken(false) };
		this.notifyListeners(FirebaseAuthenticationWeb.ID_TOKEN_CHANGE_EVENT, result, true);
	}
	applySignInOptions(options, provider) {
		if (options.customParameters) {
			const customParameters = {};
			options.customParameters.map((parameter) => {
				customParameters[parameter.key] = parameter.value;
			});
			provider.setCustomParameters(customParameters);
		}
		if (options.scopes) for (const scope of options.scopes) provider.addScope(scope);
	}
	signInWithPopupOrRedirect(provider, mode) {
		const auth = getAuth();
		if (mode === "redirect") return signInWithRedirect(auth, provider);
		else return signInWithPopup(auth, provider);
	}
	linkCurrentUserWithPopupOrRedirect(provider, mode) {
		const auth = getAuth();
		if (!auth.currentUser) throw new Error(FirebaseAuthenticationWeb.ERROR_NO_USER_SIGNED_IN);
		if (mode === "redirect") return linkWithRedirect(auth.currentUser, provider);
		else return linkWithPopup(auth.currentUser, provider);
	}
	linkCurrentUserWithCredential(credential) {
		const auth = getAuth();
		if (!auth.currentUser) throw new Error(FirebaseAuthenticationWeb.ERROR_NO_USER_SIGNED_IN);
		return linkWithCredential(auth.currentUser, credential);
	}
	requestAppTrackingTransparencyPermission() {
		throw this.unimplemented("Not implemented on web.");
	}
	checkAppTrackingTransparencyPermission() {
		throw this.unimplemented("Not implemented on web.");
	}
	createSignInResult(userCredential, authCredential) {
		return {
			user: this.createUserResult((userCredential === null || userCredential === void 0 ? void 0 : userCredential.user) || null),
			credential: this.createCredentialResult(authCredential),
			additionalUserInfo: this.createAdditionalUserInfoResult(userCredential)
		};
	}
	createCredentialResult(credential) {
		if (!credential) return null;
		const result = { providerId: credential.providerId };
		if (credential instanceof OAuthCredential) {
			result.accessToken = credential.accessToken;
			result.idToken = credential.idToken;
			result.secret = credential.secret;
		}
		return result;
	}
	createUserResult(user) {
		if (!user) return null;
		return {
			displayName: user.displayName,
			email: user.email,
			emailVerified: user.emailVerified,
			isAnonymous: user.isAnonymous,
			metadata: this.createUserMetadataResult(user.metadata),
			phoneNumber: user.phoneNumber,
			photoUrl: user.photoURL,
			providerData: this.createUserProviderDataResult(user.providerData),
			providerId: user.providerId,
			tenantId: user.tenantId,
			uid: user.uid
		};
	}
	createUserMetadataResult(metadata) {
		const result = {};
		if (metadata.creationTime) result.creationTime = Date.parse(metadata.creationTime);
		if (metadata.lastSignInTime) result.lastSignInTime = Date.parse(metadata.lastSignInTime);
		return result;
	}
	createUserProviderDataResult(providerData) {
		return providerData.map((data) => ({
			displayName: data.displayName,
			email: data.email,
			phoneNumber: data.phoneNumber,
			photoUrl: data.photoURL,
			providerId: data.providerId,
			uid: data.uid
		}));
	}
	createAdditionalUserInfoResult(credential) {
		if (!credential) return null;
		const additionalUserInfo = getAdditionalUserInfo(credential);
		if (!additionalUserInfo) return null;
		const { isNewUser, profile, providerId, username } = additionalUserInfo;
		const result = { isNewUser };
		if (providerId !== null) result.providerId = providerId;
		if (profile !== null) result.profile = profile;
		if (username !== null && username !== void 0) result.username = username;
		return result;
	}
	getErrorCode(error) {
		if (error instanceof Object && "code" in error && typeof error["code"] === "string") return error["code"];
	}
	getErrorMessage(error) {
		if (error instanceof Object && "message" in error && typeof error["message"] === "string") return error["message"];
		return JSON.stringify(error);
	}
};
FirebaseAuthenticationWeb.AUTH_STATE_CHANGE_EVENT = "authStateChange";
FirebaseAuthenticationWeb.ID_TOKEN_CHANGE_EVENT = "idTokenChange";
FirebaseAuthenticationWeb.PHONE_CODE_SENT_EVENT = "phoneCodeSent";
FirebaseAuthenticationWeb.PHONE_VERIFICATION_FAILED_EVENT = "phoneVerificationFailed";
FirebaseAuthenticationWeb.ERROR_NO_USER_SIGNED_IN = "No user is signed in.";
FirebaseAuthenticationWeb.ERROR_PHONE_NUMBER_MISSING = "phoneNumber must be provided.";
FirebaseAuthenticationWeb.ERROR_RECAPTCHA_VERIFIER_MISSING = "recaptchaVerifier must be provided and must be an instance of RecaptchaVerifier.";
FirebaseAuthenticationWeb.ERROR_CONFIRMATION_RESULT_MISSING = "No confirmation result with this verification id was found.";
// node_modules/@capacitor/app/dist/esm/web.js
var web_exports = /* @__PURE__ */ __exportAll({ AppWeb: () => AppWeb });
var AppWeb = class extends WebPlugin {
	constructor() {
		super();
		this.handleVisibilityChange = () => {
			const data = { isActive: document.hidden !== true };
			this.notifyListeners("appStateChange", data);
			if (document.hidden) this.notifyListeners("pause", null);
			else this.notifyListeners("resume", null);
		};
		document.addEventListener("visibilitychange", this.handleVisibilityChange, false);
	}
	exitApp() {
		throw this.unimplemented("Not implemented on web.");
	}
	async getInfo() {
		throw this.unimplemented("Not implemented on web.");
	}
	async getLaunchUrl() {
		return { url: "" };
	}
	async getState() {
		return { isActive: document.hidden !== true };
	}
	async minimizeApp() {
		throw this.unimplemented("Not implemented on web.");
	}
	async toggleBackButtonHandler() {
		throw this.unimplemented("Not implemented on web.");
	}
	async getAppLanguage() {
		return { value: navigator.language.split("-")[0].toLowerCase() };
	}
};
export { FirebaseAuthentication as a, CapacitorHttp as c, PushNotifications as i, registerPlugin as l, Style as n, __vitePreload as o, App as r, Capacitor as s, StatusBar as t };

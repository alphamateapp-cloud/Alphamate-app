import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { o as safeImageSrc } from "./imageHd-D9_FUHqa.js";
import { s as Capacitor } from "./vendor-capacitor-D47W6Yzz.js";
import { A as subscribeGiftMediaCache, L as toFirestoreGiftAssetUrl, P as isFirestoreGiftAssetUrl, b as downloadMediaUrlToCache, f as resolvePlayableGiftUrl, k as resolveCachedGiftMediaUrl, l as normalizeDeployedAssetRuntimeUrl, v as cacheMediaUrlAfterPlayback, x as getCachedGiftMediaUrlSync } from "./giftAnimationEngine-DTdHTqKM.js";
import { P as Sparkles, l as VolumeX, u as Volume2 } from "./vendor-icons-DBNWhXIh.js";
import { Ht as audioManager } from "./index-CcWP2ids.js";
import { t as require_svga_min } from "./vendor-svga-BQr-DHsV.js";
// src/components/live/ChromaKeyVideoCanvas.tsx
var import_svga_min = /* @__PURE__ */ __toESM(require_svga_min(), 1);
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function hexToRgb255(hex) {
	const clean = String(hex || "#14ed13").trim().replace(/^#/, "");
	if (/^[0-9a-f]{3}$/i.test(clean)) return [
		parseInt(clean[0] + clean[0], 16),
		parseInt(clean[1] + clean[1], 16),
		parseInt(clean[2] + clean[2], 16)
	];
	if (/^[0-9a-f]{6}$/i.test(clean)) return [
		parseInt(clean.slice(0, 2), 16),
		parseInt(clean.slice(2, 4), 16),
		parseInt(clean.slice(4, 6), 16)
	];
	return [
		20,
		237,
		19
	];
}
function rgb255ToHex(r, g, b) {
	const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
	return "#" + [
		clamp(r),
		clamp(g),
		clamp(b)
	].map((n) => n.toString(16).padStart(2, "0")).join("");
}
function rgbToCbCr(r01, g01, b01) {
	return [-.168736 * r01 - .331264 * g01 + .5 * b01, .5 * r01 - .418688 * g01 - .081312 * b01];
}
function smoothstep(edge0, edge1, x) {
	const denom = Math.max(1e-4, edge1 - edge0);
	const t = Math.max(0, Math.min(1, (x - edge0) / denom));
	return t * t * (3 - 2 * t);
}
/**
* Inspects a decoded video frame's perimeter pixels to detect:
* 1. Whether the video already carries native transparency (VP9/VP8 alpha), OR
* 2. Whether it has a solid green-screen background (and extracts the exact green hex).
*/
function detectGreenScreenFromVideo(video) {
	if (!video || video.readyState < 2 || video.videoWidth < 8 || video.videoHeight < 8) return null;
	try {
		const sampleW = 64;
		const sampleH = 64;
		const canvas = document.createElement("canvas");
		canvas.width = sampleW;
		canvas.height = sampleH;
		const ctx = canvas.getContext("2d", { willReadFrequently: true });
		if (!ctx) return null;
		ctx.clearRect(0, 0, sampleW, sampleH);
		ctx.drawImage(video, 0, 0, sampleW, sampleH);
		const data = ctx.getImageData(0, 0, sampleW, sampleH).data;
		const coords = [
			[3, 3],
			[60, 3],
			[3, 60],
			[60, 60],
			[Math.floor(sampleW * .25), 3],
			[Math.floor(sampleW * .75), 3],
			[Math.floor(sampleW * .25), 60],
			[Math.floor(sampleW * .75), 60],
			[3, Math.floor(sampleH * .3)],
			[3, Math.floor(sampleH * .7)],
			[60, Math.floor(sampleH * .3)],
			[60, Math.floor(sampleH * .7)]
		];
		let transparentCorners = 0;
		const greenSamples = [];
		for (const [x, y] of coords) {
			const idx = (y * sampleW + x) * 4;
			const r = data[idx];
			const g = data[idx + 1];
			const b = data[idx + 2];
			if (data[idx + 3] < 40) {
				transparentCorners++;
				continue;
			}
			const greenDiff = g - Math.max(r, b);
			if (g >= 80 && greenDiff >= 36 && g >= r * 1.22 && g >= b * 1.22) greenSamples.push([
				r,
				g,
				b
			]);
		}
		if (transparentCorners >= 6) return {
			detected: false,
			hasNativeAlpha: true,
			hexColor: "#14ed13",
			confidence: 0
		};
		const confidence = greenSamples.length / coords.length;
		if (greenSamples.length >= 7) {
			const sortedR = greenSamples.map((s) => s[0]).sort((a, b) => a - b);
			const sortedG = greenSamples.map((s) => s[1]).sort((a, b) => a - b);
			const sortedB = greenSamples.map((s) => s[2]).sort((a, b) => a - b);
			const mid = Math.floor(greenSamples.length / 2);
			return {
				detected: true,
				hasNativeAlpha: false,
				hexColor: rgb255ToHex(sortedR[mid], sortedG[mid], sortedB[mid]),
				confidence
			};
		}
		return {
			detected: false,
			hasNativeAlpha: false,
			hexColor: "#14ed13",
			confidence
		};
	} catch {
		return null;
	}
}
/**
* Inspects a local uploaded File (WebM / MP4 / MOV) offscreen to detect green screen
* and optionally extract a clean transparent PNG thumbnail in one pass.
*/
async function detectGreenScreenFromFile(file) {
	if (typeof window === "undefined" || !file) return null;
	const objectUrl = URL.createObjectURL(file);
	const video = document.createElement("video");
	video.muted = true;
	video.playsInline = true;
	video.preload = "auto";
	video.src = objectUrl;
	try {
		await new Promise((resolve, reject) => {
			const timeout = window.setTimeout(() => reject(/* @__PURE__ */ new Error("timeout")), 6e3);
			const cleanup = () => window.clearTimeout(timeout);
			video.onloadeddata = () => {
				cleanup();
				resolve();
			};
			video.onerror = () => {
				cleanup();
				reject(/* @__PURE__ */ new Error("load error"));
			};
		});
		if (Number.isFinite(video.duration) && video.duration > .6) {
			const targetTime = Math.min(video.duration * .25, 1.2);
			await new Promise((resolve) => {
				const timer = window.setTimeout(resolve, 1200);
				video.onseeked = () => {
					window.clearTimeout(timer);
					resolve();
				};
				try {
					video.currentTime = targetTime;
				} catch {
					window.clearTimeout(timer);
					resolve();
				}
			});
		}
		return detectGreenScreenFromVideo(video);
	} catch {
		return null;
	} finally {
		try {
			video.pause();
			video.removeAttribute("src");
			video.load();
		} catch {}
		URL.revokeObjectURL(objectUrl);
	}
}
/**
* Runs CPU YCbCr chroma-key + spill removal on ImageData (used by 2D fallback & PNG thumbnail extractor).
*/
function applyChromaKeyToImageData(imageData, keyColorHex, similarity, smoothness, spill) {
	const data = imageData.data;
	const [kr255, kg255, kb255] = hexToRgb255(keyColorHex);
	const kr = kr255 / 255;
	const kg = kg255 / 255;
	const kb = kb255 / 255;
	const [keyCb, keyCr] = rgbToCbCr(kr, kg, kb);
	const isGreenKey = kg > kr + .14 && kg > kb + .14;
	const isBlueKey = !isGreenKey && kb > kr + .14 && kb > kg + .14;
	const sim = Math.max(.05, Math.min(.65, similarity));
	const smooth = Math.max(.01, Math.min(.35, smoothness));
	const spillStrength = Math.max(0, Math.min(1, spill));
	for (let i = 0; i < data.length; i += 4) {
		const srcA = data[i + 3];
		if (srcA === 0) continue;
		let r = data[i] / 255;
		let g = data[i + 1] / 255;
		let b = data[i + 2] / 255;
		const [cb, cr] = rgbToCbCr(r, g, b);
		const dCb = cb - keyCb;
		const dCr = cr - keyCr;
		const dist = Math.sqrt(dCb * dCb + dCr * dCr);
		let keyMask = smoothstep(sim, sim + smooth, dist);
		if (isGreenKey) {
			const dominance = smoothstep(.005, .055, g - Math.max(r, b));
			keyMask = 1 - (1 - keyMask) * dominance;
			const spillZone = 1 - smoothstep(sim, sim + smooth * 2.8 + .12, dist);
			const rbMax = Math.max(r, b);
			if (g > rbMax) {
				const despillFactor = Math.min(1, spillStrength * (.35 + .65 * spillZone));
				g = g - (g - rbMax) * despillFactor;
			}
		} else if (isBlueKey) {
			const dominance = smoothstep(.005, .055, b - Math.max(r, g));
			keyMask = 1 - (1 - keyMask) * dominance;
			const spillZone = 1 - smoothstep(sim, sim + smooth * 2.8 + .12, dist);
			const rgMax = Math.max(r, g);
			if (b > rgMax) {
				const despillFactor = Math.min(1, spillStrength * (.35 + .65 * spillZone));
				b = b - (b - rgMax) * despillFactor;
			}
		}
		const outA = Math.round(srcA / 255 * keyMask * 255);
		data[i] = Math.round(r * 255);
		data[i + 1] = Math.round(g * 255);
		data[i + 2] = Math.round(b * 255);
		data[i + 3] = outA;
	}
}
/**
* Extracts a crisp, tightly-cropped transparent PNG File from a green-screen (or alpha) video File
* so Super Admins get an automatic transparent gift icon without external tools.
*/
async function extractTransparentThumbnailFromFile(file, settings) {
	if (typeof window === "undefined" || !file) return null;
	const objectUrl = URL.createObjectURL(file);
	const video = document.createElement("video");
	video.muted = true;
	video.playsInline = true;
	video.preload = "auto";
	video.src = objectUrl;
	try {
		await new Promise((resolve, reject) => {
			const timeout = window.setTimeout(() => reject(/* @__PURE__ */ new Error("timeout")), 7e3);
			const cleanup = () => window.clearTimeout(timeout);
			video.onloadeddata = () => {
				cleanup();
				resolve();
			};
			video.onerror = () => {
				cleanup();
				reject(/* @__PURE__ */ new Error("video load failed"));
			};
		});
		if (Number.isFinite(video.duration) && video.duration > .5) {
			const targetTime = Math.min(video.duration * .45, video.duration - .15);
			await new Promise((resolve) => {
				const timer = window.setTimeout(resolve, 1500);
				video.onseeked = () => {
					window.clearTimeout(timer);
					resolve();
				};
				try {
					video.currentTime = Math.max(.1, targetTime);
				} catch {
					window.clearTimeout(timer);
					resolve();
				}
			});
		}
		const vw = video.videoWidth || 512;
		const vh = video.videoHeight || 512;
		const scale = Math.min(1, 480 / Math.max(vw, vh));
		const cw = Math.max(16, Math.round(vw * scale));
		const ch = Math.max(16, Math.round(vh * scale));
		const canvas = document.createElement("canvas");
		canvas.width = cw;
		canvas.height = ch;
		const ctx = canvas.getContext("2d", { willReadFrequently: true });
		if (!ctx) return null;
		ctx.clearRect(0, 0, cw, ch);
		ctx.drawImage(video, 0, 0, cw, ch);
		const img = ctx.getImageData(0, 0, cw, ch);
		if (settings.enabled) {
			applyChromaKeyToImageData(img, settings.keyColor, settings.similarity, settings.smoothness, settings.spill);
			ctx.putImageData(img, 0, 0);
		}
		const d = img.data;
		let minX = cw;
		let minY = ch;
		let maxX = 0;
		let maxY = 0;
		let opaqueCount = 0;
		for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) if (d[(y * cw + x) * 4 + 3] > 28) {
			opaqueCount++;
			if (x < minX) minX = x;
			if (x > maxX) maxX = x;
			if (y < minY) minY = y;
			if (y > maxY) maxY = y;
		}
		let outCanvas = canvas;
		if (opaqueCount > 40 && maxX > minX + 8 && maxY > minY + 8) {
			const pad = Math.round(Math.max(maxX - minX, maxY - minY) * .06);
			const sx = Math.max(0, minX - pad);
			const sy = Math.max(0, minY - pad);
			const sw = Math.min(cw - sx, maxX - minX + 1 + pad * 2);
			const sh = Math.min(ch - sy, maxY - minY + 1 + pad * 2);
			const cropped = document.createElement("canvas");
			cropped.width = sw;
			cropped.height = sh;
			const cctx = cropped.getContext("2d");
			if (cctx) {
				cctx.drawImage(canvas, sx, sy, sw, sh, 0, 0, sw, sh);
				outCanvas = cropped;
			}
		}
		const blob = await new Promise((resolve) => outCanvas.toBlob((b) => resolve(b), "image/png"));
		if (!blob) return null;
		const baseName = file.name.replace(/\.[^.]+$/, "") || "gift";
		return new File([blob], `${baseName}_alpha_thumb.png`, { type: "image/png" });
	} catch {
		return null;
	} finally {
		try {
			video.pause();
			video.removeAttribute("src");
			video.load();
		} catch {}
		URL.revokeObjectURL(objectUrl);
	}
}
var VERTEX_SHADER_SRC = `
attribute vec2 a_position;
attribute vec2 a_texCoord;
varying vec2 v_texCoord;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
  v_texCoord = a_texCoord;
}
`;
var FRAGMENT_SHADER_SRC = `
precision mediump float;
uniform sampler2D u_video;
uniform vec3 u_keyRgb;
uniform float u_similarity;
uniform float u_smoothness;
uniform float u_spill;
varying vec2 v_texCoord;

vec2 rgbToCbCr(vec3 c) {
  float cb = -0.168736 * c.r - 0.331264 * c.g + 0.500000 * c.b;
  float cr =  0.500000 * c.r - 0.418688 * c.g - 0.081312 * c.b;
  return vec2(cb, cr);
}

void main() {
  vec4 tex = texture2D(u_video, v_texCoord);
  vec3 rgb = tex.rgb;
  vec2 keyCbCr = rgbToCbCr(u_keyRgb);
  vec2 pxCbCr = rgbToCbCr(rgb);
  float dist = distance(pxCbCr, keyCbCr);

  float alpha = smoothstep(u_similarity, u_similarity + max(0.01, u_smoothness), dist);

  bool isGreenKey = (u_keyRgb.g > u_keyRgb.r + 0.14) && (u_keyRgb.g > u_keyRgb.b + 0.14);
  bool isBlueKey  = !isGreenKey && (u_keyRgb.b > u_keyRgb.r + 0.14) && (u_keyRgb.b > u_keyRgb.g + 0.14);

  if (isGreenKey) {
    float rbMax = max(rgb.r, rgb.b);
    float greenExcess = rgb.g - rbMax;
    float dominance = smoothstep(0.005, 0.055, greenExcess);
    alpha = 1.0 - (1.0 - alpha) * dominance;

    float spillZone = 1.0 - smoothstep(u_similarity, u_similarity + u_smoothness * 2.8 + 0.12, dist);
    if (rgb.g > rbMax) {
      float despillAmt = clamp(u_spill * (0.35 + 0.65 * spillZone), 0.0, 1.0);
      rgb.g = mix(rgb.g, rbMax, despillAmt);
    }
  } else if (isBlueKey) {
    float rgMax = max(rgb.r, rgb.g);
    float blueExcess = rgb.b - rgMax;
    float dominance = smoothstep(0.005, 0.055, blueExcess);
    alpha = 1.0 - (1.0 - alpha) * dominance;

    float spillZone = 1.0 - smoothstep(u_similarity, u_similarity + u_smoothness * 2.8 + 0.12, dist);
    if (rgb.b > rgMax) {
      float despillAmt = clamp(u_spill * (0.35 + 0.65 * spillZone), 0.0, 1.0);
      rgb.b = mix(rgb.b, rgMax, despillAmt);
    }
  }

  float finalAlpha = tex.a * alpha;
  gl_FragColor = vec4(rgb * finalAlpha, finalAlpha);
}
`;
/**
* Hardware-accelerated (WebGL1) real-time Chroma Key / Green-Screen transparent video renderer
* with automatic Canvas2D fallback and clean GPU disposal (Mali/Android WebView safe).
*/
var ChromaKeyVideoCanvas = ({ videoRef, isActive, keyColor = "#14ed13", similarity = .3, smoothness = .1, spill = .78, objectFit = "contain", className = "", onTaintFallback }) => {
	const canvasRef = (0, import_react.useRef)(null);
	const paramsRef = (0, import_react.useRef)({
		keyColor,
		similarity,
		smoothness,
		spill
	});
	paramsRef.current = {
		keyColor,
		similarity,
		smoothness,
		spill
	};
	const onTaintFallbackRef = (0, import_react.useRef)(onTaintFallback);
	onTaintFallbackRef.current = onTaintFallback;
	(0, import_react.useEffect)(() => {
		if (!isActive) return;
		const canvas = canvasRef.current;
		if (!canvas) return;
		const isAndroidNative = Capacitor.isNativePlatform() && Capacitor.getPlatform() === "android";
		const maxWebGlDim = isAndroidNative ? 720 : 960;
		const max2dDim = isAndroidNative ? 360 : 480;
		let destroyed = false;
		let rafId = null;
		let rvfcId = null;
		let lastRenderedTime = -1;
		let lastParamsSig = "";
		let gl = null;
		let program = null;
		let texture = null;
		let posBuffer = null;
		let texBuffer = null;
		let locKeyRgb = null;
		let locSimilarity = null;
		let locSmoothness = null;
		let locSpill = null;
		let ctx2d = null;
		const initWebGL = () => {
			try {
				const context = canvas.getContext("webgl", {
					alpha: true,
					premultipliedAlpha: true,
					antialias: false,
					depth: false,
					stencil: false,
					preserveDrawingBuffer: false
				});
				if (!context) return false;
				const compileShader = (type, source) => {
					const shader = context.createShader(type);
					if (!shader) return null;
					context.shaderSource(shader, source);
					context.compileShader(shader);
					if (!context.getShaderParameter(shader, context.COMPILE_STATUS)) {
						context.deleteShader(shader);
						return null;
					}
					return shader;
				};
				const vs = compileShader(context.VERTEX_SHADER, VERTEX_SHADER_SRC);
				const fs = compileShader(context.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
				if (!vs || !fs) {
					if (vs) context.deleteShader(vs);
					if (fs) context.deleteShader(fs);
					return false;
				}
				const prog = context.createProgram();
				if (!prog) {
					context.deleteShader(vs);
					context.deleteShader(fs);
					return false;
				}
				context.attachShader(prog, vs);
				context.attachShader(prog, fs);
				context.linkProgram(prog);
				context.deleteShader(vs);
				context.deleteShader(fs);
				if (!context.getProgramParameter(prog, context.LINK_STATUS)) {
					context.deleteProgram(prog);
					return false;
				}
				context.useProgram(prog);
				const posLoc = context.getAttribLocation(prog, "a_position");
				const texLoc = context.getAttribLocation(prog, "a_texCoord");
				const pb = context.createBuffer();
				context.bindBuffer(context.ARRAY_BUFFER, pb);
				context.bufferData(context.ARRAY_BUFFER, new Float32Array([
					-1,
					-1,
					1,
					-1,
					-1,
					1,
					-1,
					1,
					1,
					-1,
					1,
					1
				]), context.STATIC_DRAW);
				context.enableVertexAttribArray(posLoc);
				context.vertexAttribPointer(posLoc, 2, context.FLOAT, false, 0, 0);
				const tb = context.createBuffer();
				context.bindBuffer(context.ARRAY_BUFFER, tb);
				context.bufferData(context.ARRAY_BUFFER, new Float32Array([
					0,
					1,
					1,
					1,
					0,
					0,
					0,
					0,
					1,
					1,
					1,
					0
				]), context.STATIC_DRAW);
				context.enableVertexAttribArray(texLoc);
				context.vertexAttribPointer(texLoc, 2, context.FLOAT, false, 0, 0);
				const tex = context.createTexture();
				context.bindTexture(context.TEXTURE_2D, tex);
				context.texParameteri(context.TEXTURE_2D, context.TEXTURE_WRAP_S, context.CLAMP_TO_EDGE);
				context.texParameteri(context.TEXTURE_2D, context.TEXTURE_WRAP_T, context.CLAMP_TO_EDGE);
				context.texParameteri(context.TEXTURE_2D, context.TEXTURE_MIN_FILTER, context.LINEAR);
				context.texParameteri(context.TEXTURE_2D, context.TEXTURE_MAG_FILTER, context.LINEAR);
				gl = context;
				program = prog;
				texture = tex;
				posBuffer = pb;
				texBuffer = tb;
				locKeyRgb = context.getUniformLocation(prog, "u_keyRgb");
				locSimilarity = context.getUniformLocation(prog, "u_similarity");
				locSmoothness = context.getUniformLocation(prog, "u_smoothness");
				locSpill = context.getUniformLocation(prog, "u_spill");
				context.clearColor(0, 0, 0, 0);
				return true;
			} catch {
				return false;
			}
		};
		const usingWebGL = initWebGL();
		if (!usingWebGL) ctx2d = canvas.getContext("2d", { willReadFrequently: true });
		const renderFrame = () => {
			if (destroyed) return;
			const vid = videoRef.current;
			if (!vid || vid.readyState < 2 || vid.videoWidth < 2 || vid.videoHeight < 2) return;
			const { keyColor: kc, similarity: sim, smoothness: sm, spill: sp } = paramsRef.current;
			const paramsSig = `${kc}|${sim.toFixed(3)}|${sm.toFixed(3)}|${sp.toFixed(3)}`;
			const ct = vid.currentTime;
			if (Math.abs(ct - lastRenderedTime) < 5e-4 && paramsSig === lastParamsSig) return;
			lastRenderedTime = ct;
			lastParamsSig = paramsSig;
			const scale = Math.min(1, (usingWebGL ? maxWebGlDim : max2dDim) / Math.max(vid.videoWidth, vid.videoHeight));
			const targetW = Math.max(2, Math.round(vid.videoWidth * scale));
			const targetH = Math.max(2, Math.round(vid.videoHeight * scale));
			if (canvas.width !== targetW || canvas.height !== targetH) {
				canvas.width = targetW;
				canvas.height = targetH;
			}
			try {
				if (usingWebGL && gl && program && texture) {
					gl.viewport(0, 0, targetW, targetH);
					gl.clear(gl.COLOR_BUFFER_BIT);
					gl.useProgram(program);
					gl.bindTexture(gl.TEXTURE_2D, texture);
					gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, vid);
					const [kr, kg, kb] = hexToRgb255(kc);
					if (locKeyRgb) gl.uniform3f(locKeyRgb, kr / 255, kg / 255, kb / 255);
					if (locSimilarity) gl.uniform1f(locSimilarity, Math.max(.05, Math.min(.65, sim)));
					if (locSmoothness) gl.uniform1f(locSmoothness, Math.max(.01, Math.min(.35, sm)));
					if (locSpill) gl.uniform1f(locSpill, Math.max(0, Math.min(1, sp)));
					gl.drawArrays(gl.TRIANGLES, 0, 6);
				} else if (ctx2d) {
					ctx2d.clearRect(0, 0, targetW, targetH);
					ctx2d.drawImage(vid, 0, 0, targetW, targetH);
					const img = ctx2d.getImageData(0, 0, targetW, targetH);
					applyChromaKeyToImageData(img, kc, sim, sm, sp);
					ctx2d.putImageData(img, 0, 0);
				}
			} catch (err) {
				const msg = String(err?.name || err?.message || "").toLowerCase();
				if (msg.includes("security") || msg.includes("taint") || msg.includes("cross-origin")) {
					destroyed = true;
					onTaintFallbackRef.current?.();
				}
			}
		};
		const scheduleNext = () => {
			if (destroyed) return;
			const vid = videoRef.current;
			if (vid && typeof vid.requestVideoFrameCallback === "function" && !vid.paused) rvfcId = vid.requestVideoFrameCallback(() => {
				rvfcId = null;
				renderFrame();
				scheduleNext();
			});
			else rafId = window.requestAnimationFrame(() => {
				rafId = null;
				renderFrame();
				scheduleNext();
			});
		};
		renderFrame();
		scheduleNext();
		return () => {
			destroyed = true;
			if (rafId !== null) {
				window.cancelAnimationFrame(rafId);
				rafId = null;
			}
			const vid = videoRef.current;
			if (rvfcId !== null && vid && typeof vid.cancelVideoFrameCallback === "function") {
				try {
					vid.cancelVideoFrameCallback(rvfcId);
				} catch {}
				rvfcId = null;
			}
			if (gl) {
				try {
					if (texture) gl.deleteTexture(texture);
					if (posBuffer) gl.deleteBuffer(posBuffer);
					if (texBuffer) gl.deleteBuffer(texBuffer);
					if (program) gl.deleteProgram(program);
					gl.getExtension("WEBGL_lose_context")?.loseContext();
				} catch {}
				gl = null;
			}
		};
	}, [isActive, videoRef]);
	if (!isActive) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref: canvasRef,
		className: `w-full h-full ${objectFit === "cover" ? "object-cover" : "object-contain"} block select-none pointer-events-none ${className}`,
		style: {
			backgroundColor: "transparent",
			transform: "translateZ(0)"
		}
	});
};
// src/components/live/UniversalGiftPlayer.tsx
var POSITION_CLASSES = {
	center: "items-center justify-center",
	top: "items-start justify-center",
	bottom: "items-end justify-center",
	fullscreen: "items-center justify-center"
};
/**
* Multi-axis nested CSS alpha feathering masks.
* Eliminates all 4 rectangular corners and hard top/bottom/side clip borders so uploaded
* WebM/MP4/MOV videos melt organically into the live screen on every WebView & browser.
*/
var VERTICAL_FEATHER_MASK = {
	WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.42) 6%, #000 18%, #000 82%, rgba(0,0,0,0.42) 94%, transparent 100%)",
	maskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.42) 6%, #000 18%, #000 82%, rgba(0,0,0,0.42) 94%, transparent 100%)"
};
var HORIZONTAL_FEATHER_MASK = {
	WebkitMaskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.52) 4%, #000 11%, #000 89%, rgba(0,0,0,0.52) 96%, transparent 100%)",
	maskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.52) 4%, #000 11%, #000 89%, rgba(0,0,0,0.52) 96%, transparent 100%)"
};
var RADIAL_CORNER_FEATHER_MASK = {
	WebkitMaskImage: "radial-gradient(ellipse 88% 84% at 50% 50%, #000 56%, rgba(0,0,0,0.84) 74%, rgba(0,0,0,0.34) 89%, transparent 100%)",
	maskImage: "radial-gradient(ellipse 88% 84% at 50% 50%, #000 56%, rgba(0,0,0,0.84) 74%, rgba(0,0,0,0.34) 89%, transparent 100%)"
};
/**
* Vertical top/bottom feathered dissolve mask for PK / 1v1 / Multi-Guest lower gift viewport.
* Keeps 100% full edge-to-edge width (zero empty left/right gaps) while softly feathering
* the top edge (Cancel PK / MVP / Guest video divider) and bottom edge.
*/
var PK_TIKTOK_FEATHER_MASK = {
	WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.48) 5%, #000 13%, #000 90%, rgba(0,0,0,0.58) 97%, transparent 100%)",
	maskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.48) 5%, #000 13%, #000 90%, rgba(0,0,0,0.58) 97%, transparent 100%)"
};
/**
* Ambient non-blocking particle layer (Layer 3, z-[8]) for Mode 2 (Semi-Transparent) & Mode 3 (Overlay/Background).
*/
var GiftParticlesLayer = ({ active, accentColor = "#F59E0B" }) => {
	const particles = (0, import_react.useMemo)(() => Array.from({ length: 18 }, (_, i) => ({
		id: i,
		left: `${6 + i * 19 % 88}%`,
		top: `${12 + i * 23 % 72}%`,
		size: 4 + i % 4 * 2.5,
		delay: `${i % 6 * .28}s`,
		duration: `${2.2 + i % 4 * .65}s`,
		color: i % 3 === 0 ? accentColor : i % 3 === 1 ? "#EC4899" : "#38BDF8"
	})), [accentColor]);
	if (!active) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute inset-0 z-[8] pointer-events-none overflow-hidden",
		"aria-hidden": "true",
		children: particles.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "absolute rounded-full animate-pulse",
			style: {
				left: p.left,
				top: p.top,
				width: `${p.size}px`,
				height: `${p.size}px`,
				backgroundColor: p.color,
				boxShadow: `0 0 ${p.size * 2.5}px ${p.color}`,
				opacity: .72,
				animationDelay: p.delay,
				animationDuration: p.duration,
				transform: "translateZ(0)"
			}
		}, p.id))
	});
};
/**
* Native Transparent SVGA Canvas Renderer (100% transparent background, zero box).
*/
var SvgaGiftCanvas = ({ url, shouldLoop, contentMode, onReady, onFinished, onError }) => {
	const containerRef = (0, import_react.useRef)(null);
	const onReadyRef = (0, import_react.useRef)(onReady);
	const onFinishedRef = (0, import_react.useRef)(onFinished);
	const onErrorRef = (0, import_react.useRef)(onError);
	onReadyRef.current = onReady;
	onFinishedRef.current = onFinished;
	onErrorRef.current = onError;
	(0, import_react.useEffect)(() => {
		const container = containerRef.current;
		if (!container || !url) return;
		let cancelled = false;
		let player = null;
		try {
			const svgaRuntime = import_svga_min.default || import_svga_min;
			player = new svgaRuntime.Player(container);
			player.loops = shouldLoop ? 0 : 1;
			player.clearsAfterStop = true;
			player.setContentMode(contentMode);
			player.onFinished(() => {
				if (!cancelled && !shouldLoop) onFinishedRef.current();
			});
			new svgaRuntime.Parser().load(url, (videoItem) => {
				if (cancelled || !player) return;
				try {
					player.setVideoItem(videoItem);
					player.startAnimation();
					const fps = Number(videoItem?.FPS || 30);
					const frames = Number(videoItem?.frames || 0);
					const durationMs = fps > 0 && frames > 0 ? Math.round(frames / fps * 1e3) : void 0;
					onReadyRef.current(durationMs);
				} catch {
					onErrorRef.current();
				}
			}, () => {
				if (!cancelled) onErrorRef.current();
			});
		} catch {
			onErrorRef.current();
		}
		return () => {
			cancelled = true;
			if (player) try {
				player.stopAnimation(true);
				player.clear();
			} catch {}
			if (container) container.innerHTML = "";
		};
	}, [
		url,
		shouldLoop,
		contentMode
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: containerRef,
		className: `w-full h-full select-none pointer-events-none ${contentMode === "AspectFill" ? "[&_canvas]:!w-full [&_canvas]:!h-full [&_canvas]:object-cover" : ""}`,
		style: {
			backgroundColor: "transparent",
			transform: "translateZ(0)"
		}
	});
};
var UniversalGiftPlayer = ({ event, layer, overrideConfig, forceMuted = false, voiceSafeAudio = false, roomSpeakerMuted = false, slotIndex = 0, previewLoopOverride = false, onComplete, onDurationDetected, onProgress, onChromaKeyDetected, pkLowerViewport = false, pkLowerTopPx, bannerTopPx, foregroundOverComments = false }) => {
	const videoRef = (0, import_react.useRef)(null);
	const completedIdRef = (0, import_react.useRef)(null);
	const endTimerRef = (0, import_react.useRef)(void 0);
	const exitTimerRef = (0, import_react.useRef)(void 0);
	const playRetryTimerRef = (0, import_react.useRef)(void 0);
	const silentAudioCheckTimerRef = (0, import_react.useRef)(void 0);
	const gestureUnmuteCleanupRef = (0, import_react.useRef)(null);
	const lastHeartbeatEmitAtRef = (0, import_react.useRef)(0);
	const stopMediaAudioRef = (0, import_react.useRef)(null);
	const audioTriggeredEventIdRef = (0, import_react.useRef)(null);
	const chromaProbeDoneEventRef = (0, import_react.useRef)(null);
	const onCompleteRef = (0, import_react.useRef)(onComplete);
	onCompleteRef.current = onComplete;
	const onDurationDetectedRef = (0, import_react.useRef)(onDurationDetected);
	onDurationDetectedRef.current = onDurationDetected;
	const onProgressRef = (0, import_react.useRef)(onProgress);
	onProgressRef.current = onProgress;
	const onChromaKeyDetectedRef = (0, import_react.useRef)(onChromaKeyDetected);
	onChromaKeyDetectedRef.current = onChromaKeyDetected;
	const [phase, setPhase] = (0, import_react.useState)("enter");
	const [isMediaReady, setIsMediaReady] = (0, import_react.useState)(false);
	const [videoDecodeFailed, setVideoDecodeFailed] = (0, import_react.useState)(false);
	const [videoAspect, setVideoAspect] = (0, import_react.useState)(null);
	const [isSfxMuted, setIsSfxMuted] = (0, import_react.useState)(() => audioManager.getIsMuted());
	const [autoDetectedChromaHex, setAutoDetectedChromaHex] = (0, import_react.useState)(null);
	const [chromaKeyTainted, setChromaKeyTainted] = (0, import_react.useState)(false);
	const [disableVideoCors, setDisableVideoCors] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		return audioManager.subscribeMute(setIsSfxMuted);
	}, []);
	const baseConfig = event?.gift.advancedConfig;
	const config = (0, import_react.useMemo)(() => {
		if (!baseConfig) return null;
		return overrideConfig ? {
			...baseConfig,
			...overrideConfig
		} : baseConfig;
	}, [baseConfig, overrideConfig]);
	const displayMode = config?.displayMode || "semi_transparent";
	const isOverlayBackgroundMode = !pkLowerViewport && displayMode === "overlay_background";
	const shouldRenderAnimationOnThisLayer = (0, import_react.useMemo)(() => {
		if (!event || !config) return false;
		if (layer === "both") return true;
		if (layer === "background") return isOverlayBackgroundMode;
		return !isOverlayBackgroundMode;
	}, [
		event?.id,
		config?.id,
		layer,
		isOverlayBackgroundMode
	]);
	const shouldRenderSenderCapsule = Boolean(event && config && (layer === "foreground" || layer === "both"));
	const ownsCompletionLifecycle = shouldRenderAnimationOnThisLayer;
	const resolvedMedia = (0, import_react.useMemo)(() => {
		if (!config) return null;
		return resolvePlayableGiftUrl(config);
	}, [
		config?.optimizedFileUrl,
		config?.conversionStatus,
		config?.animationUrl,
		config?.originalFileUrl,
		config?.animationAssetId,
		config?.format
	]);
	const effectiveFormat = resolvedMedia?.effectiveFormat || config?.format || "webm";
	const remoteMediaUrl = resolvedMedia?.url || "";
	const isVideoFormat = effectiveFormat === "webm" || effectiveFormat === "mov" || effectiveFormat === "mp4";
	const isSvgaFormat = effectiveFormat === "svga";
	const lastProgressAtRef = (0, import_react.useRef)(Date.now());
	const startedPlayingAtRef = (0, import_react.useRef)(0);
	const mountedAtRef = (0, import_react.useRef)(Date.now());
	const lastVideoTimeRef = (0, import_react.useRef)(0);
	const stallRecoveryAttemptsRef = (0, import_react.useRef)(0);
	const stallPollIntervalRef = (0, import_react.useRef)(void 0);
	const triedProxyDownloadFallbackRef = (0, import_react.useRef)(false);
	const isLocalBundledAsset = /^\/assets\/(?:aistudio|gifts|backgrounds|party-backgrounds)\//i.test(remoteMediaUrl.trim());
	const isVirtualFirestoreAsset = isFirestoreGiftAssetUrl(remoteMediaUrl);
	const isDataUriAsset = remoteMediaUrl.trim().startsWith("data:");
	const [resolvedPlayableUrl, setResolvedPlayableUrl] = (0, import_react.useState)(() => {
		if (!remoteMediaUrl) return "";
		if (Capacitor.isNativePlatform() && isLocalBundledAsset) return remoteMediaUrl;
		const syncBlob = getCachedGiftMediaUrlSync(remoteMediaUrl);
		if (syncBlob) return syncBlob;
		if (isVirtualFirestoreAsset) return "";
		return remoteMediaUrl;
	});
	(0, import_react.useEffect)(() => {
		triedProxyDownloadFallbackRef.current = false;
		chromaProbeDoneEventRef.current = null;
		setAutoDetectedChromaHex(null);
		setChromaKeyTainted(false);
		setDisableVideoCors(false);
		if (!event?.id || !remoteMediaUrl) {
			setResolvedPlayableUrl("");
			return;
		}
		if (Capacitor.isNativePlatform() && isLocalBundledAsset) {
			setResolvedPlayableUrl(remoteMediaUrl);
			return;
		}
		const cachedSync = getCachedGiftMediaUrlSync(remoteMediaUrl);
		if (cachedSync) {
			setResolvedPlayableUrl(cachedSync);
			return;
		}
		let cancelled = false;
		const targetGiftId = event.gift.id || config?.id || "gift";
		lastProgressAtRef.current = Date.now();
		onProgressRef.current?.(event.id, 0, Math.max(1e4, config?.durationMs || 1e4));
		if (isVirtualFirestoreAsset || isDataUriAsset) {
			setResolvedPlayableUrl("");
			const heartbeatInterval = window.setInterval(() => {
				if (!cancelled) {
					mountedAtRef.current = Date.now();
					lastProgressAtRef.current = Date.now();
					onProgressRef.current?.(event.id, 0, Math.max(12e3, config?.durationMs || 12e3));
				}
			}, 1500);
			(async () => {
				try {
					let blobUrl = await downloadMediaUrlToCache(remoteMediaUrl, targetGiftId);
					if (!blobUrl && !cancelled) {
						await new Promise((r) => window.setTimeout(r, 450));
						if (!cancelled) blobUrl = await downloadMediaUrlToCache(remoteMediaUrl, targetGiftId);
					}
					if (cancelled) return;
					if (blobUrl) {
						mountedAtRef.current = Date.now();
						lastProgressAtRef.current = Date.now();
						setResolvedPlayableUrl(blobUrl);
					} else {
						setVideoDecodeFailed(true);
						setIsMediaReady(true);
					}
				} catch {
					if (!cancelled) {
						setVideoDecodeFailed(true);
						setIsMediaReady(true);
					}
				} finally {
					window.clearInterval(heartbeatInterval);
				}
			})();
			return () => {
				cancelled = true;
				window.clearInterval(heartbeatInterval);
			};
		}
		(async () => {
			try {
				const idbResult = await Promise.race([resolveCachedGiftMediaUrl(remoteMediaUrl, {
					giftId: targetGiftId,
					autoCache: false,
					awaitVirtualAsset: false
				}), new Promise((resolve) => window.setTimeout(() => resolve(null), 60))]);
				if (cancelled) return;
				if (idbResult && idbResult.fromCache && idbResult.playableUrl) {
					setResolvedPlayableUrl(idbResult.playableUrl);
					return;
				}
				setResolvedPlayableUrl(remoteMediaUrl);
			} catch {
				if (!cancelled) setResolvedPlayableUrl(remoteMediaUrl);
			}
		})();
		return () => {
			cancelled = true;
		};
	}, [
		event?.id,
		remoteMediaUrl,
		isVideoFormat,
		isLocalBundledAsset,
		isVirtualFirestoreAsset,
		isDataUriAsset
	]);
	const mediaUrl = resolvedPlayableUrl;
	const rawNotificationThumb = config?.thumbnailUrl || config?.previewImageUrl || event?.gift.thumbnailUrl || (config?.thumbnailAssetId ? toFirestoreGiftAssetUrl(config.thumbnailAssetId) : "");
	const [resolvedNotificationThumb, setResolvedNotificationThumb] = (0, import_react.useState)(() => {
		if (!rawNotificationThumb) return "";
		const cached = getCachedGiftMediaUrlSync(rawNotificationThumb);
		if (cached) return cached;
		return isFirestoreGiftAssetUrl(rawNotificationThumb) ? "" : rawNotificationThumb;
	});
	(0, import_react.useEffect)(() => {
		if (!rawNotificationThumb) {
			setResolvedNotificationThumb("");
			return;
		}
		const cached = getCachedGiftMediaUrlSync(rawNotificationThumb);
		if (cached) {
			setResolvedNotificationThumb(cached);
			return;
		}
		if (!isFirestoreGiftAssetUrl(rawNotificationThumb)) {
			setResolvedNotificationThumb(rawNotificationThumb);
			return;
		}
		let cancelled = false;
		downloadMediaUrlToCache(rawNotificationThumb, `${event?.gift.id || config?.id || "gift"}_thumb`).then((blobUrl) => {
			if (!cancelled && blobUrl) setResolvedNotificationThumb(blobUrl);
		});
		return () => {
			cancelled = true;
		};
	}, [
		rawNotificationThumb,
		event?.gift.id,
		config?.id
	]);
	const isNativeTransparentAsset = isSvgaFormat || effectiveFormat === "svg" || effectiveFormat === "png" || config?.transparencyStatus === "alpha_verified" && config?.chromaKeyEnabled !== true;
	const isChromaKeyWanted = isVideoFormat && !chromaKeyTainted && (config?.chromaKeyEnabled === true || config?.chromaKeyEnabled !== false && Boolean(autoDetectedChromaHex));
	const shouldProbeGreenScreen = isVideoFormat && !chromaKeyTainted && config?.chromaKeyEnabled !== false && (config?.chromaKeyAutoDetect === true || config?.chromaKeyEnabled === void 0 && !isNativeTransparentAsset);
	const effectiveChromaKeyColor = config?.chromaKeyColor || autoDetectedChromaHex || "#14ed13";
	const effectiveChromaKeySimilarity = config?.chromaKeySimilarity ?? .3;
	const effectiveChromaKeySmoothness = config?.chromaKeySmoothness ?? .1;
	const effectiveChromaKeySpill = config?.chromaKeySpill ?? .78;
	const analysisDurationMs = config?.analysis?.durationSec && Number.isFinite(config.analysis.durationSec) ? Math.round(config.analysis.durationSec * 1e3) : 0;
	const configuredDurationMs = Math.max(1500, Math.min(18e4, Math.max(config?.durationMs || 1e4, analysisDurationMs)));
	const rawOpacityVal = Number(config?.opacity);
	const opacityFraction = Number.isFinite(rawOpacityVal) ? Math.min(1, Math.max(0, rawOpacityVal / 100)) : displayMode === "transparent" || isNativeTransparentAsset || isChromaKeyWanted ? 1 : .9;
	const rawVolumeVal = Number(config?.volume);
	const configuredVolumeFraction = Number.isFinite(rawVolumeVal) ? Math.min(1, Math.max(0, rawVolumeVal / 100)) : 1;
	const effectiveVideoVolume = Math.min(1, Math.max(0, configuredVolumeFraction * (voiceSafeAudio ? .92 : 1)));
	const effectiveSfxVolume = Math.min(1, Math.max(0, configuredVolumeFraction * (voiceSafeAudio ? .92 : 1)));
	const isZeroVolume = configuredVolumeFraction <= .001;
	const scale = Math.min(1.5, Math.max(.4, config?.scale ?? 1));
	const position = config?.position || "fullscreen";
	const playbackSpeed = Math.min(2, Math.max(.5, config?.playbackSpeed ?? 1));
	const shouldLoop = previewLoopOverride || !isVideoFormat && Boolean(config?.loop);
	const shouldFeatherEdges = isChromaKeyWanted ? false : config?.edgeFeather !== void 0 ? config.edgeFeather : isVideoFormat && !isNativeTransparentAsset;
	const blendMode = config?.blendMode === "screen" || config?.blendMode === "lighten" ? config.blendMode : "normal";
	const emitProgressHeartbeat = (eventId, currentTimeMs, durationMs, force = false) => {
		const now = Date.now();
		if (!force && now - lastHeartbeatEmitAtRef.current < 900) return;
		lastHeartbeatEmitAtRef.current = now;
		onProgressRef.current?.(eventId, currentTimeMs, durationMs);
	};
	const stopActiveGiftAudio = () => {
		if (silentAudioCheckTimerRef.current !== void 0) {
			window.clearTimeout(silentAudioCheckTimerRef.current);
			silentAudioCheckTimerRef.current = void 0;
		}
		if (gestureUnmuteCleanupRef.current) {
			try {
				gestureUnmuteCleanupRef.current();
			} catch {}
			gestureUnmuteCleanupRef.current = null;
		}
		if (stopMediaAudioRef.current) {
			try {
				stopMediaAudioRef.current();
			} catch {}
			stopMediaAudioRef.current = null;
		}
	};
	/**
	* Attaches a one-shot gesture listener if a strict browser blocked unmuted <video> autoplay,
	* so the user's very first tap immediately restores the video's real native soundtrack.
	*/
	const armGestureUnmuteForVideo = (eventId) => {
		if (typeof window === "undefined") return;
		if (gestureUnmuteCleanupRef.current) {
			gestureUnmuteCleanupRef.current();
			gestureUnmuteCleanupRef.current = null;
		}
		const handleFirstTap = () => {
			cleanup();
			audioManager.unlock();
			if (completedIdRef.current === eventId || forceMuted || roomSpeakerMuted || audioManager.getIsMuted() || config?.enableSound === false) return;
			const vid = videoRef.current;
			if (vid && !vid.ended) {
				stopActiveGiftAudio();
				vid.muted = isZeroVolume;
				vid.volume = effectiveVideoVolume;
				vid.play().catch(() => {});
			}
		};
		const cleanup = () => {
			window.removeEventListener("pointerdown", handleFirstTap, true);
			window.removeEventListener("touchstart", handleFirstTap, true);
			window.removeEventListener("click", handleFirstTap, true);
			gestureUnmuteCleanupRef.current = null;
		};
		gestureUnmuteCleanupRef.current = cleanup;
		window.addEventListener("pointerdown", handleFirstTap, {
			capture: true,
			passive: true
		});
		window.addEventListener("touchstart", handleFirstTap, {
			capture: true,
			passive: true
		});
		window.addEventListener("click", handleFirstTap, {
			capture: true,
			passive: true
		});
	};
	/**
	* Unified Gift Audio Fallback / SFX Trigger:
	* - Fires ONCE per gift event on the owning layer only (never doubled across bg + fg layers).
	* - Respects configured 0%-100% animation volume & mute states.
	*/
	const triggerGiftAudioForEvent = (tryDecodeVideoTrack) => {
		if (!event || !config || !ownsCompletionLifecycle || forceMuted || roomSpeakerMuted || isZeroVolume || config.enableSound === false || audioManager.getIsMuted() || completedIdRef.current === event.id) return;
		const targetEventId = event.id;
		if (audioTriggeredEventIdRef.current === targetEventId) return;
		audioTriggeredEventIdRef.current = targetEventId;
		const targetGift = event.gift;
		const targetCombo = event.comboCount;
		const sfxVol = effectiveSfxVolume;
		if (isVideoFormat && tryDecodeVideoTrack && mediaUrl && config.analysis?.hasAudio !== false) {
			const targetUrl = mediaUrl;
			const stableCacheKey = remoteMediaUrl || mediaUrl;
			audioManager.playMediaAudioTrack(targetUrl, {
				cacheKey: stableCacheKey,
				volume: effectiveVideoVolume,
				playbackRate: playbackSpeed,
				getOffsetSec: () => {
					const v = videoRef.current;
					return v && Number.isFinite(v.currentTime) ? v.currentTime : 0;
				}
			}).then((res) => {
				if (completedIdRef.current === targetEventId || audioTriggeredEventIdRef.current !== targetEventId || audioManager.getIsMuted() || roomSpeakerMuted || forceMuted) {
					res.stop();
					return;
				}
				if (res.played) {
					stopMediaAudioRef.current?.();
					stopMediaAudioRef.current = res.stop;
					return;
				}
				if (res.reason !== "muted") audioManager.playGiftSfx(targetGift, {
					comboCount: targetCombo,
					volume: sfxVol
				});
			}).catch(() => {
				if (completedIdRef.current !== targetEventId && audioTriggeredEventIdRef.current === targetEventId && !audioManager.getIsMuted() && !roomSpeakerMuted && !forceMuted) audioManager.playGiftSfx(targetGift, {
					comboCount: targetCombo,
					volume: sfxVol
				});
			});
			return;
		}
		const rawSoundUrl = targetGift.soundUrl || config.soundUrl || (config.soundAssetId ? toFirestoreGiftAssetUrl(config.soundAssetId) : "");
		if (rawSoundUrl) {
			const playableSoundUrl = getCachedGiftMediaUrlSync(rawSoundUrl) || (!isFirestoreGiftAssetUrl(rawSoundUrl) ? rawSoundUrl : "");
			if (playableSoundUrl) {
				audioManager.playMediaAudioTrack(playableSoundUrl, {
					cacheKey: rawSoundUrl,
					volume: sfxVol,
					playbackRate: 1
				}).then((res) => {
					if (completedIdRef.current === targetEventId || audioTriggeredEventIdRef.current !== targetEventId || audioManager.getIsMuted() || roomSpeakerMuted || forceMuted) {
						res.stop();
						return;
					}
					if (res.played) {
						stopMediaAudioRef.current?.();
						stopMediaAudioRef.current = res.stop;
					} else if (res.reason !== "muted") audioManager.playGiftSfx(targetGift, {
						comboCount: targetCombo,
						volume: sfxVol
					});
				}).catch(() => {
					audioManager.playGiftSfx(targetGift, {
						comboCount: targetCombo,
						volume: sfxVol
					});
				});
				return;
			}
		}
		audioManager.playGiftSfx(targetGift, {
			comboCount: targetCombo,
			volume: sfxVol
		});
	};
	const finishPlayback = (eventId, withFade = true) => {
		if (completedIdRef.current === eventId) return;
		completedIdRef.current = eventId;
		stopActiveGiftAudio();
		if (stallPollIntervalRef.current !== void 0) {
			window.clearInterval(stallPollIntervalRef.current);
			stallPollIntervalRef.current = void 0;
		}
		if (playRetryTimerRef.current !== void 0) {
			window.clearTimeout(playRetryTimerRef.current);
			playRetryTimerRef.current = void 0;
		}
		if (exitTimerRef.current !== void 0) {
			window.clearTimeout(exitTimerRef.current);
			exitTimerRef.current = void 0;
		}
		if (endTimerRef.current !== void 0) {
			window.clearTimeout(endTimerRef.current);
			endTimerRef.current = void 0;
		}
		if (remoteMediaUrl && mediaUrl && !mediaUrl.startsWith("blob:")) cacheMediaUrlAfterPlayback(remoteMediaUrl, event?.gift.id || config?.id || "gift");
		if (withFade) {
			setPhase("exit");
			endTimerRef.current = window.setTimeout(() => {
				onCompleteRef.current?.(eventId);
			}, 280);
		} else onCompleteRef.current?.(eventId);
	};
	/**
	* High-precision 1s video completion & anti-freeze monitor:
	* - Detects final-frame completion even when Android WebView skips `onEnded`.
	* - Nudges stalled decoders after 2.5s of zero frame advancement.
	* - Cleanly auto-dismisses after 7.5s of hard freeze OR exact duration + 3.5s ceiling
	*   so NO gift animation can ever stay stuck on screen or block the next queued gift.
	*/
	const startVideoPlaybackMonitor = (eventId) => {
		if (previewLoopOverride || !ownsCompletionLifecycle || shouldLoop) return;
		if (stallPollIntervalRef.current !== void 0) {
			window.clearInterval(stallPollIntervalRef.current);
			stallPollIntervalRef.current = void 0;
		}
		stallPollIntervalRef.current = window.setInterval(() => {
			if (completedIdRef.current === eventId) {
				if (stallPollIntervalRef.current !== void 0) {
					window.clearInterval(stallPollIntervalRef.current);
					stallPollIntervalRef.current = void 0;
				}
				return;
			}
			const now = Date.now();
			const vid = videoRef.current;
			if (!vid) {
				if (now - mountedAtRef.current >= 22e3) finishPlayback(eventId, false);
				return;
			}
			const hasRealDuration = Number.isFinite(vid.duration) && vid.duration > .3;
			const expectedMs = hasRealDuration ? Math.ceil(vid.duration * 1e3 / playbackSpeed) : configuredDurationMs;
			if (vid.ended || hasRealDuration && startedPlayingAtRef.current > 0 && vid.currentTime >= vid.duration - .12) {
				finishPlayback(eventId, true);
				return;
			}
			if (startedPlayingAtRef.current > 0 && now - startedPlayingAtRef.current >= expectedMs + 3500) {
				finishPlayback(eventId, true);
				return;
			}
			if (startedPlayingAtRef.current === 0 && now - mountedAtRef.current >= 18e3) {
				finishPlayback(eventId, false);
				return;
			}
			const silentMs = now - lastProgressAtRef.current;
			if (startedPlayingAtRef.current > 0 && silentMs >= 2500 && stallRecoveryAttemptsRef.current < 3) {
				stallRecoveryAttemptsRef.current += 1;
				try {
					if (vid.paused && !vid.ended) vid.play().catch(() => {
						vid.muted = true;
						vid.play().catch(() => {});
					});
					else if (hasRealDuration && vid.readyState >= 2 && vid.currentTime < vid.duration - .25) {
						vid.currentTime = Math.min(vid.duration - .05, vid.currentTime + .05);
						vid.play().catch(() => {});
					}
				} catch {}
				return;
			}
			if (startedPlayingAtRef.current > 0 && silentMs >= 7500) finishPlayback(eventId, true);
		}, 1e3);
	};
	(0, import_react.useEffect)(() => {
		if (!event || !config) return;
		const currentEventId = event.id;
		const now = Date.now();
		completedIdRef.current = null;
		audioTriggeredEventIdRef.current = null;
		stopActiveGiftAudio();
		mountedAtRef.current = now;
		startedPlayingAtRef.current = 0;
		lastProgressAtRef.current = now;
		lastVideoTimeRef.current = 0;
		stallRecoveryAttemptsRef.current = 0;
		setVideoDecodeFailed(false);
		setIsMediaReady(!isVideoFormat && !isSvgaFormat);
		setVideoAspect(config.analysis?.width && config.analysis?.height ? config.analysis.width > config.analysis.height ? "landscape" : "portrait" : null);
		setPhase("enter");
		const enterTimer = window.setTimeout(() => setPhase("visible"), 25);
		if (!isVideoFormat && !isSvgaFormat && ownsCompletionLifecycle) triggerGiftAudioForEvent(false);
		if (!previewLoopOverride && ownsCompletionLifecycle) {
			if (isVideoFormat && !shouldLoop) startVideoPlaybackMonitor(currentEventId);
			else if (isSvgaFormat && !shouldLoop) {
				const stallSafetyMs = Math.min(6e4, Math.round(configuredDurationMs / playbackSpeed) + 6e3);
				endTimerRef.current = window.setTimeout(() => {
					finishPlayback(currentEventId, true);
				}, stallSafetyMs);
			} else {
				const effectiveMs = Math.round(configuredDurationMs / playbackSpeed);
				const fadeOutLeadMs = Math.min(360, Math.round(effectiveMs * .12));
				exitTimerRef.current = window.setTimeout(() => {
					setPhase("exit");
				}, Math.max(400, effectiveMs - fadeOutLeadMs));
				endTimerRef.current = window.setTimeout(() => {
					finishPlayback(currentEventId, false);
				}, effectiveMs);
			}
		}
		return () => {
			stopActiveGiftAudio();
			audioTriggeredEventIdRef.current = null;
			window.clearTimeout(enterTimer);
			if (stallPollIntervalRef.current !== void 0) {
				window.clearInterval(stallPollIntervalRef.current);
				stallPollIntervalRef.current = void 0;
			}
			if (playRetryTimerRef.current !== void 0) {
				window.clearTimeout(playRetryTimerRef.current);
				playRetryTimerRef.current = void 0;
			}
			if (exitTimerRef.current !== void 0) {
				window.clearTimeout(exitTimerRef.current);
				exitTimerRef.current = void 0;
			}
			if (endTimerRef.current !== void 0) {
				window.clearTimeout(endTimerRef.current);
				endTimerRef.current = void 0;
			}
			const v = videoRef.current;
			if (v) try {
				v.pause();
				if (v.srcObject !== null) v.srcObject = null;
				v.removeAttribute("src");
				v.load();
			} catch {}
		};
	}, [
		event?.id,
		isVideoFormat,
		isSvgaFormat,
		shouldLoop,
		previewLoopOverride,
		ownsCompletionLifecycle
	]);
	(0, import_react.useEffect)(() => {
		if (forceMuted || roomSpeakerMuted || isSfxMuted || isZeroVolume || config?.enableSound === false) {
			stopActiveGiftAudio();
			audioTriggeredEventIdRef.current = null;
			if (videoRef.current) {
				videoRef.current.muted = true;
				videoRef.current.volume = 0;
			}
			return;
		}
		if (videoRef.current) videoRef.current.volume = effectiveVideoVolume;
		if (event?.id && ownsCompletionLifecycle && completedIdRef.current !== event.id) {
			if (isVideoFormat) {
				if (config?.analysis?.hasAudio === false) {
					if (audioTriggeredEventIdRef.current !== event.id) triggerGiftAudioForEvent(false);
				} else if (videoRef.current) {
					stopActiveGiftAudio();
					videoRef.current.muted = false;
					videoRef.current.volume = effectiveVideoVolume;
					if (videoRef.current.paused && !videoRef.current.ended) videoRef.current.play().catch(() => {});
				}
			} else if (audioTriggeredEventIdRef.current !== event.id) triggerGiftAudioForEvent(false);
		}
	}, [
		isSfxMuted,
		roomSpeakerMuted,
		forceMuted,
		isZeroVolume,
		effectiveVideoVolume,
		voiceSafeAudio,
		config?.enableSound,
		config?.analysis?.hasAudio,
		event?.id,
		isVideoFormat,
		ownsCompletionLifecycle
	]);
	(0, import_react.useEffect)(() => {
		const v = videoRef.current;
		if (!v || !isVideoFormat || !shouldRenderAnimationOnThisLayer || !mediaUrl) return;
		let cancelled = false;
		const isKnownSilentVideo = config?.analysis?.hasAudio === false;
		const shouldMuteVideoEl = forceMuted || roomSpeakerMuted || isSfxMuted || isZeroVolume || config?.enableSound === false || isKnownSilentVideo;
		v.muted = shouldMuteVideoEl;
		v.volume = shouldMuteVideoEl ? 0 : effectiveVideoVolume;
		v.playbackRate = playbackSpeed;
		v.loop = shouldLoop;
		const attemptStart = async (retryCount = 0) => {
			if (cancelled || !videoRef.current || completedIdRef.current === event?.id) return;
			const el = videoRef.current;
			if (retryCount === 0 && el.currentTime > .05 && el.ended) try {
				el.currentTime = 0;
			} catch {}
			try {
				await el.play();
			} catch {
				if (cancelled) return;
				try {
					el.muted = true;
					await el.play();
					if (event?.id && !forceMuted && !roomSpeakerMuted && !audioManager.getIsMuted() && config?.enableSound !== false) {
						triggerGiftAudioForEvent(true);
						if (!isKnownSilentVideo) armGestureUnmuteForVideo(event.id);
					}
				} catch {
					if (cancelled) return;
					if (retryCount < 4) playRetryTimerRef.current = window.setTimeout(() => {
						attemptStart(retryCount + 1);
					}, 350 * (retryCount + 1));
				}
			}
		};
		attemptStart(0);
		return () => {
			cancelled = true;
			if (playRetryTimerRef.current !== void 0) {
				window.clearTimeout(playRetryTimerRef.current);
				playRetryTimerRef.current = void 0;
			}
		};
	}, [
		event?.id,
		mediaUrl,
		isVideoFormat,
		shouldRenderAnimationOnThisLayer,
		playbackSpeed,
		shouldLoop,
		forceMuted,
		voiceSafeAudio,
		roomSpeakerMuted,
		config?.enableSound,
		config?.analysis?.hasAudio,
		previewLoopOverride,
		ownsCompletionLifecycle
	]);
	if (!event || !config) return null;
	if (!shouldRenderAnimationOnThisLayer && !shouldRenderSenderCapsule) return null;
	const isWaitingMedia = (isVideoFormat || isSvgaFormat) && !isMediaReady;
	const animatedOpacity = isWaitingMedia ? 0 : phase === "enter" ? 0 : phase === "exit" ? 0 : opacityFraction;
	const isAndroidNative = Capacitor.isNativePlatform() && Capacitor.getPlatform() === "android";
	const animatedScale = phase === "enter" ? scale * 1.05 : phase === "exit" ? scale * 1.03 : scale;
	const animatedBlurPx = !isAndroidNative && shouldFeatherEdges && (phase === "enter" || phase === "exit") ? 6 : 0;
	const renderForegroundOverComments = Boolean(foregroundOverComments || pkLowerViewport);
	const layerZIndexClass = layer === "background" ? "z-[5]" : layer === "foreground" ? renderForegroundOverComments ? "z-[42]" : "z-[35]" : isOverlayBackgroundMode ? "z-[5]" : renderForegroundOverComments ? "z-[42]" : "z-[35]";
	const capsuleZIndexClass = renderForegroundOverComments ? "z-[46]" : "z-[36]";
	const sfxToggleZIndexClass = renderForegroundOverComments ? "z-[47]" : "z-[37]";
	const isTransparentFloatingVideo = isNativeTransparentAsset || isChromaKeyWanted;
	const isFullViewportCover = !pkLowerViewport && !isTransparentFloatingVideo && (position === "fullscreen" || isOverlayBackgroundMode || isVideoFormat && videoAspect !== "landscape");
	const pkObjectPositionClass = videoAspect === "landscape" || isTransparentFloatingVideo ? "object-center" : "object-[center_20%]";
	const videoSizingClass = pkLowerViewport ? `w-full h-full object-cover ${pkObjectPositionClass}` : isTransparentFloatingVideo ? "w-full h-full object-contain" : isFullViewportCover ? "w-full h-full object-cover" : "w-full h-auto max-h-full object-contain";
	const rasterSizingClass = pkLowerViewport ? `w-full h-full object-cover ${isNativeTransparentAsset ? "object-center" : "object-[center_20%]"}` : position === "fullscreen" || isOverlayBackgroundMode ? "w-full h-full object-contain" : "w-full h-full object-contain";
	const notificationGiftThumb = resolvedNotificationThumb || void 0;
	const renderCoreMedia = () => {
		if (isSvgaFormat) {
			if (!mediaUrl) return null;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SvgaGiftCanvas, {
				url: mediaUrl,
				shouldLoop,
				contentMode: pkLowerViewport ? "AspectFill" : position === "fullscreen" || isOverlayBackgroundMode ? "AspectFill" : "AspectFit",
				onReady: (svgaDurationMs) => {
					setIsMediaReady(true);
					triggerGiftAudioForEvent(false);
					if (!shouldLoop && !previewLoopOverride && ownsCompletionLifecycle && svgaDurationMs && svgaDurationMs > 0) {
						if (endTimerRef.current !== void 0) window.clearTimeout(endTimerRef.current);
						endTimerRef.current = window.setTimeout(() => {
							finishPlayback(event.id, true);
						}, Math.min(68e3, svgaDurationMs + 4e3));
					}
				},
				onFinished: () => {
					if (!shouldLoop && !previewLoopOverride && ownsCompletionLifecycle) finishPlayback(event.id, true);
				},
				onError: () => {
					if (!previewLoopOverride && ownsCompletionLifecycle) finishPlayback(event.id, false);
				}
			}, `${event.id}_${mediaUrl}`);
		}
		if (isVideoFormat) {
			if (videoDecodeFailed) {
				const fallbackArt = notificationGiftThumb;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative w-full h-full flex items-center justify-center pointer-events-none select-none overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute w-72 h-72 rounded-full blur-3xl opacity-65 animate-pulse",
						style: { background: "radial-gradient(circle, rgba(251,191,36,0.75) 0%, rgba(236,72,153,0.55) 48%, rgba(121,40,202,0) 75%)" }
					}), fallbackArt ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: fallbackArt,
						alt: event.gift.name,
						className: pkLowerViewport ? "relative z-10 w-full h-full object-cover object-center drop-shadow-[0_0_38px_rgba(251,191,36,0.8)]" : "relative z-10 w-[72vw] max-w-[320px] max-h-[58vh] object-contain drop-shadow-[0_0_38px_rgba(251,191,36,0.8)] animate-bounce",
						style: pkLowerViewport ? void 0 : { animationDuration: "2.4s" }
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "relative z-10 text-8xl drop-shadow-[0_0_30px_rgba(251,191,36,0.85)] animate-bounce",
						children: event.gift.icon || "🎁"
					})]
				});
			}
			if (!mediaUrl) return null;
			const shouldRequestVideoCors = !disableVideoCors && (isChromaKeyWanted || shouldProbeGreenScreen) && !mediaUrl.startsWith("blob:") && !mediaUrl.startsWith("data:");
			const runGreenScreenProbeOnce = (vid) => {
				if (!shouldProbeGreenScreen || !event?.id) return;
				const probeKey = `${event.id}_${mediaUrl}`;
				if (chromaProbeDoneEventRef.current === probeKey) return;
				const result = detectGreenScreenFromVideo(vid);
				if (!result) return;
				chromaProbeDoneEventRef.current = probeKey;
				if (result.detected && !result.hasNativeAlpha) {
					setAutoDetectedChromaHex(result.hexColor);
					onChromaKeyDetectedRef.current?.(result.hexColor);
				}
			};
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				ref: videoRef,
				src: mediaUrl,
				crossOrigin: shouldRequestVideoCors ? "anonymous" : void 0,
				playsInline: true,
				autoPlay: true,
				loop: shouldLoop,
				preload: "auto",
				muted: forceMuted || roomSpeakerMuted || isSfxMuted || config.enableSound === false || config.analysis?.hasAudio === false,
				onLoadedMetadata: (e) => {
					const vid = e.currentTarget;
					lastProgressAtRef.current = Date.now();
					if (vid.videoWidth > 0 && vid.videoHeight > 0) setVideoAspect(vid.videoWidth > vid.videoHeight ? "landscape" : "portrait");
					if (!shouldLoop && !previewLoopOverride && ownsCompletionLifecycle && Number.isFinite(vid.duration) && vid.duration > 0) {
						const realDurationMs = Math.ceil(vid.duration * 1e3 / playbackSpeed);
						onDurationDetectedRef.current?.(event.id, realDurationMs);
						emitProgressHeartbeat(event.id, 0, realDurationMs, true);
					}
				},
				onLoadedData: (e) => {
					lastProgressAtRef.current = Date.now();
					runGreenScreenProbeOnce(e.currentTarget);
					setIsMediaReady(true);
				},
				onPlaying: (e) => {
					const now = Date.now();
					if (startedPlayingAtRef.current === 0) {
						startedPlayingAtRef.current = now;
						if (remoteMediaUrl && !mediaUrl.startsWith("blob:") && !isLocalBundledAsset) downloadMediaUrlToCache(remoteMediaUrl, event.gift.id || config?.id || "gift");
					}
					lastProgressAtRef.current = now;
					stallRecoveryAttemptsRef.current = 0;
					const vid = e.currentTarget;
					runGreenScreenProbeOnce(vid);
					setIsMediaReady(true);
					const soundAllowed = !forceMuted && !roomSpeakerMuted && !audioManager.getIsMuted() && config.enableSound !== false;
					const isKnownSilentVideo = config.analysis?.hasAudio === false;
					if (soundAllowed) {
						if (isKnownSilentVideo) triggerGiftAudioForEvent(false);
						else if (vid.muted) {
							triggerGiftAudioForEvent(true);
							armGestureUnmuteForVideo(event.id);
						} else {
							vid.volume = effectiveVideoVolume;
							if (silentAudioCheckTimerRef.current !== void 0) window.clearTimeout(silentAudioCheckTimerRef.current);
							const checkEventId = event.id;
							silentAudioCheckTimerRef.current = window.setTimeout(() => {
								silentAudioCheckTimerRef.current = void 0;
								if (completedIdRef.current === checkEventId) return;
								const activeVid = videoRef.current;
								if (!activeVid || activeVid.muted || activeVid.paused || activeVid.currentTime < .2) return;
								const anyVid = activeVid;
								if (anyVid.mozHasAudio === false || anyVid.audioTracks !== void 0 && anyVid.audioTracks.length === 0 || typeof anyVid.webkitAudioDecodedByteCount === "number" && anyVid.webkitAudioDecodedByteCount === 0) triggerGiftAudioForEvent(false);
							}, 420);
						}
					}
					const realDurationMs = Number.isFinite(vid.duration) && vid.duration > 0 ? Math.ceil(vid.duration * 1e3 / playbackSpeed) : configuredDurationMs;
					onDurationDetectedRef.current?.(event.id, realDurationMs);
					emitProgressHeartbeat(event.id, Math.round((vid.currentTime || 0) * 1e3), realDurationMs, true);
				},
				onTimeUpdate: (e) => {
					const vid = e.currentTarget;
					const ct = vid.currentTime;
					if (ct > lastVideoTimeRef.current + .01) {
						if (startedPlayingAtRef.current === 0) startedPlayingAtRef.current = Date.now();
						lastVideoTimeRef.current = ct;
						lastProgressAtRef.current = Date.now();
						stallRecoveryAttemptsRef.current = 0;
						const realDurationMs = Number.isFinite(vid.duration) && vid.duration > 0 ? Math.ceil(vid.duration * 1e3 / playbackSpeed) : configuredDurationMs;
						emitProgressHeartbeat(event.id, Math.round(ct * 1e3), realDurationMs);
					}
				},
				onCanPlay: (e) => {
					lastProgressAtRef.current = Date.now();
					setIsMediaReady(true);
					const vid = e.currentTarget;
					if (vid.paused && !vid.ended) vid.play().catch(() => {
						vid.muted = true;
						vid.play().catch(() => {});
					});
				},
				onWaiting: () => {},
				onStalled: (e) => {
					const vid = e.currentTarget;
					if (vid.paused && !vid.ended && vid.readyState >= 2) vid.play().catch(() => {});
				},
				onEnded: () => {
					if (!shouldLoop && !previewLoopOverride && ownsCompletionLifecycle) finishPlayback(event.id, true);
				},
				onError: () => {
					if (shouldRequestVideoCors) {
						setDisableVideoCors(true);
						setChromaKeyTainted(true);
						return;
					}
					if (mediaUrl.startsWith("blob:") && remoteMediaUrl && !isVirtualFirestoreAsset && !isDataUriAsset && mediaUrl !== remoteMediaUrl) {
						setResolvedPlayableUrl(remoteMediaUrl);
						return;
					}
					if (!triedProxyDownloadFallbackRef.current && !mediaUrl.startsWith("blob:") && /^https:\/\//i.test(remoteMediaUrl)) {
						triedProxyDownloadFallbackRef.current = true;
						const targetGiftId = event.gift.id || config?.id || "gift";
						downloadMediaUrlToCache(remoteMediaUrl, targetGiftId).then((blobUrl) => {
							if (completedIdRef.current === event.id) return;
							if (blobUrl) {
								mountedAtRef.current = Date.now();
								lastProgressAtRef.current = Date.now();
								setResolvedPlayableUrl(blobUrl);
							} else {
								setVideoDecodeFailed(true);
								setIsMediaReady(true);
								triggerGiftAudioForEvent(false);
							}
						});
						return;
					}
					if (notificationGiftThumb || event.gift.icon) {
						if (stallPollIntervalRef.current !== void 0) {
							window.clearInterval(stallPollIntervalRef.current);
							stallPollIntervalRef.current = void 0;
						}
						setVideoDecodeFailed(true);
						setIsMediaReady(true);
						triggerGiftAudioForEvent(false);
						if (!previewLoopOverride && ownsCompletionLifecycle) {
							const fallbackMs = 5e3;
							onDurationDetectedRef.current?.(event.id, fallbackMs);
							emitProgressHeartbeat(event.id, 0, fallbackMs, true);
							if (endTimerRef.current !== void 0) window.clearTimeout(endTimerRef.current);
							endTimerRef.current = window.setTimeout(() => {
								finishPlayback(event.id, true);
							}, fallbackMs);
						}
						return;
					}
					if (!previewLoopOverride && ownsCompletionLifecycle) finishPlayback(event.id, false);
				},
				className: isChromaKeyWanted ? "opacity-0 absolute w-px h-px pointer-events-none select-none" : `${videoSizingClass} block select-none`,
				style: {
					backgroundColor: "transparent",
					transform: "translateZ(0)",
					...!pkLowerViewport && shouldFeatherEdges && !isChromaKeyWanted ? RADIAL_CORNER_FEATHER_MASK : void 0
				}
			}, `${event.id}_${mediaUrl.startsWith("blob:") ? "blob" : "net"}_${disableVideoCors ? "nocors" : "cors"}`), isChromaKeyWanted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChromaKeyVideoCanvas, {
				videoRef,
				isActive: isChromaKeyWanted,
				keyColor: effectiveChromaKeyColor,
				similarity: effectiveChromaKeySimilarity,
				smoothness: effectiveChromaKeySmoothness,
				spill: effectiveChromaKeySpill,
				objectFit: pkLowerViewport ? "cover" : "contain",
				className: pkLowerViewport ? pkObjectPositionClass : "",
				onTaintFallback: () => setChromaKeyTainted(true)
			})] });
		}
		if (!mediaUrl) return null;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: effectiveFormat === "gif" && !shouldLoop && !mediaUrl.startsWith("blob:") ? `${mediaUrl}${mediaUrl.includes("?") ? "&" : "?"}play=${event.timestamp}` : mediaUrl,
			alt: event.gift.name,
			decoding: "async",
			onError: () => {
				if (!previewLoopOverride && ownsCompletionLifecycle) finishPlayback(event.id, false);
			},
			className: `${rasterSizingClass} block select-none`,
			style: {
				backgroundColor: "transparent",
				transform: "translateZ(0)",
				...!pkLowerViewport && shouldFeatherEdges ? RADIAL_CORNER_FEATHER_MASK : void 0
			}
		}, `${event.id}_${mediaUrl}`);
	};
	const resolvedPkTopCss = Boolean(pkLowerViewport && pkLowerTopPx && pkLowerTopPx > 0) ? `${Math.ceil(pkLowerTopPx)}px` : "44%";
	const capsuleTopStyle = { top: `${(typeof bannerTopPx === "number" && bannerTopPx > 0 ? Math.round(bannerTopPx) : pkLowerViewport ? 106 : 108) + Math.max(0, slotIndex) * 42}px` };
	const viewportBoundsClass = pkLowerViewport ? "absolute inset-x-0 bottom-0" : "absolute inset-0";
	const viewportBoundsStyle = pkLowerViewport ? { top: resolvedPkTopCss } : void 0;
	const effectiveAnimatedOpacity = pkLowerViewport ? slotIndex > 0 ? Math.min(animatedOpacity, .72) : Math.min(animatedOpacity, .84) : slotIndex > 0 ? Math.min(animatedOpacity, .78) : animatedOpacity;
	const recipientLabel = (event.recipientName || "").trim() || "Host";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		slotIndex === 0 && shouldRenderAnimationOnThisLayer && (displayMode === "semi_transparent" || displayMode === "overlay_background") && config.enableParticles !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `${viewportBoundsClass} pointer-events-none overflow-hidden`,
			style: viewportBoundsStyle,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GiftParticlesLayer, { active: phase === "visible" && !isWaitingMedia })
		}),
		shouldRenderAnimationOnThisLayer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `${viewportBoundsClass} ${layerZIndexClass} pointer-events-none overflow-hidden flex ${pkLowerViewport ? "items-center justify-center" : POSITION_CLASSES[position]}`,
			style: {
				...viewportBoundsStyle,
				backgroundColor: "transparent",
				mixBlendMode: blendMode !== "normal" ? blendMode : void 0,
				willChange: "opacity, transform"
			},
			"data-gift-layer": layer,
			"data-gift-slot": slotIndex,
			"data-gift-mode": displayMode,
			"data-gift-format": effectiveFormat,
			"data-gift-feather": pkLowerViewport || shouldFeatherEdges ? "true" : "false",
			"data-gift-pk-lower": pkLowerViewport ? "true" : "false",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative w-full h-full flex items-center justify-center transition-[opacity,transform,filter] duration-300 ease-out",
				style: {
					opacity: effectiveAnimatedOpacity,
					transform: `scale(${pkLowerViewport ? phase === "enter" ? 1.03 : phase === "exit" ? 1.02 : 1 : animatedScale}) translateZ(0)`,
					filter: animatedBlurPx > 0 ? `blur(${animatedBlurPx}px)` : void 0,
					transformOrigin: "center center",
					backgroundColor: "transparent"
				},
				children: pkLowerViewport ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-full h-full flex items-center justify-center",
					style: {
						...PK_TIKTOK_FEATHER_MASK,
						backgroundColor: "transparent"
					},
					children: renderCoreMedia()
				}) : shouldFeatherEdges && !isAndroidNative ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-full h-full flex items-center justify-center",
					style: {
						...VERTICAL_FEATHER_MASK,
						backgroundColor: "transparent"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `w-full ${isFullViewportCover ? "h-full" : "max-h-full"} flex items-center justify-center`,
						style: {
							...HORIZONTAL_FEATHER_MASK,
							backgroundColor: "transparent"
						},
						children: renderCoreMedia()
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-full h-full flex items-center justify-center",
					style: { backgroundColor: "transparent" },
					children: renderCoreMedia()
				})
			})
		}),
		shouldRenderSenderCapsule && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-keep-dark": "true",
			style: capsuleTopStyle,
			className: `absolute left-2 ${capsuleZIndexClass} pointer-events-none transition-all duration-300 ${phase === "visible" ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-gradient-to-r from-[#190B31]/92 via-[#2E1059]/88 to-[#EC4899]/78 border border-amber-400/55 shadow-[0_4px_16px_rgba(121,40,202,0.5)] backdrop-blur-md max-w-[calc(100vw-82px)] sm:max-w-[295px]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: safeImageSrc(event.senderAvatar, "/assets/aistudio/lenzo_am_logo_transparent_70eb84b3.png"),
						alt: event.senderName,
						className: "w-5.5 h-5.5 rounded-full object-cover border border-amber-300 shrink-0"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 leading-tight",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-0.5 min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-black text-amber-300 truncate max-w-[72px]",
									children: event.senderName
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[8.5px] text-zinc-200/90 font-semibold shrink-0",
									children: "sent to"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-black text-white truncate max-w-[74px]",
									children: recipientLabel
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-[8.5px] text-pink-200 font-extrabold truncate leading-tight",
							children: [event.gift.name, event.quantity > 1 ? ` x${event.quantity}` : ""]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-5.5 h-5.5 rounded-md bg-black/35 border border-amber-300/40 flex items-center justify-center shrink-0 overflow-hidden",
						children: notificationGiftThumb ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: notificationGiftThumb,
							alt: event.gift.name,
							className: "w-5 h-5 object-contain"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs leading-none",
							children: event.gift.icon || "🎁"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-0.5 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-2.5 h-2.5 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] font-black text-amber-300 tabular-nums",
							children: event.comboCount > 1 ? `x${event.comboCount}` : `${(event.gift.coins * event.quantity).toLocaleString()} 💰`
						})]
					})
				]
			})
		}),
		shouldRenderSenderCapsule && slotIndex === 0 && !forceMuted && !previewLoopOverride && !roomSpeakerMuted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-keep-dark": "true",
			style: capsuleTopStyle,
			className: `absolute right-2 ${sfxToggleZIndexClass} pointer-events-auto`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: (e) => {
					e.stopPropagation();
					audioManager.unlock();
					const muted = audioManager.toggleMute();
					setIsSfxMuted(muted);
				},
				title: isSfxMuted ? "Unmute Gift Sound" : "Mute Gift Sound",
				className: "flex items-center gap-1 px-2 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-[9px] font-bold hover:bg-black/80 transition-all cursor-pointer shadow-md",
				children: isSfxMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-3.5 h-3.5 text-zinc-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-zinc-300",
					children: "SFX Off"
				})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-amber-300",
					children: "SFX On"
				})] })
			})
		})
	] });
};
// src/components/common/ResolvedMedia.tsx
/**
* Resolves any gift/media URL — including permanent `firestore-asset://gift_media_assets/{id}`
* URIs — into a browser-playable `blob:` or HTTP URL.
*/
function useResolvedMediaUrl(rawUrl) {
	const trimmed = String(rawUrl || "").trim();
	const isFirestoreAsset = isFirestoreGiftAssetUrl(trimmed);
	const [resolvedUrl, setResolvedUrl] = (0, import_react.useState)(() => {
		if (!trimmed) return "";
		const cached = getCachedGiftMediaUrlSync(trimmed);
		if (cached) return cached;
		return isFirestoreAsset ? "" : normalizeDeployedAssetRuntimeUrl(trimmed);
	});
	(0, import_react.useEffect)(() => {
		if (!trimmed) {
			setResolvedUrl("");
			return;
		}
		const immediate = getCachedGiftMediaUrlSync(trimmed);
		if (immediate) {
			setResolvedUrl(immediate);
			return;
		}
		if (!isFirestoreAsset) {
			setResolvedUrl(normalizeDeployedAssetRuntimeUrl(trimmed));
			return;
		}
		let cancelled = false;
		setResolvedUrl("");
		const unsub = subscribeGiftMediaCache(() => {
			if (cancelled) return;
			const updated = getCachedGiftMediaUrlSync(trimmed);
			if (updated) setResolvedUrl(updated);
		});
		downloadMediaUrlToCache(trimmed, "admin_preview").then((blobUrl) => {
			if (!cancelled && blobUrl) setResolvedUrl(blobUrl);
		});
		return () => {
			cancelled = true;
			unsub();
		};
	}, [trimmed, isFirestoreAsset]);
	return resolvedUrl;
}
var ResolvedMediaImg = ({ src, fallback = null, alt = "", ...imgProps }) => {
	const resolved = useResolvedMediaUrl(src);
	if (!resolved) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: fallback });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: resolved,
		alt,
		...imgProps
	});
};
var ResolvedMediaVideo = ({ src, fallback = null, ...videoProps }) => {
	const resolved = useResolvedMediaUrl(src);
	if (!resolved) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: fallback });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
		src: resolved,
		...videoProps
	});
};
export { extractTransparentThumbnailFromFile as a, detectGreenScreenFromFile as i, ResolvedMediaVideo as n, UniversalGiftPlayer as r, ResolvedMediaImg as t };

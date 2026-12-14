import React, { useEffect, useRef } from 'react';
import { Capacitor } from '@capacitor/core';

export interface ChromaKeySettings {
  enabled: boolean;
  autoDetect?: boolean;
  keyColor: string;
  similarity: number; // 0.05..0.65 (default 0.30)
  smoothness: number; // 0.01..0.35 (default 0.10)
  spill: number; // 0..1 (default 0.78)
}

export interface GreenScreenDetectionResult {
  detected: boolean;
  hasNativeAlpha: boolean;
  hexColor: string;
  confidence: number;
}

export const DEFAULT_CHROMA_KEY_SETTINGS: ChromaKeySettings = {
  enabled: false,
  autoDetect: true,
  keyColor: '#14ed13',
  similarity: 0.3,
  smoothness: 0.1,
  spill: 0.78,
};

export function hexToRgb255(hex: string): [number, number, number] {
  const clean = String(hex || '#14ed13')
    .trim()
    .replace(/^#/, '');
  if (/^[0-9a-f]{3}$/i.test(clean)) {
    return [
      parseInt(clean[0] + clean[0], 16),
      parseInt(clean[1] + clean[1], 16),
      parseInt(clean[2] + clean[2], 16),
    ];
  }
  if (/^[0-9a-f]{6}$/i.test(clean)) {
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
    ];
  }
  return [20, 237, 19];
}

export function rgb255ToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((n) => n.toString(16).padStart(2, '0'))
      .join('')
  );
}

function rgbToCbCr(r01: number, g01: number, b01: number): [number, number] {
  const cb = -0.168736 * r01 - 0.331264 * g01 + 0.5 * b01;
  const cr = 0.5 * r01 - 0.418688 * g01 - 0.081312 * b01;
  return [cb, cr];
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const denom = Math.max(0.0001, edge1 - edge0);
  const t = Math.max(0, Math.min(1, (x - edge0) / denom));
  return t * t * (3 - 2 * t);
}

/**
 * Inspects a decoded video frame's perimeter pixels to detect:
 * 1. Whether the video already carries native transparency (VP9/VP8 alpha), OR
 * 2. Whether it has a solid green-screen background (and extracts the exact green hex).
 */
export function detectGreenScreenFromVideo(
  video: HTMLVideoElement
): GreenScreenDetectionResult | null {
  if (!video || video.readyState < 2 || video.videoWidth < 8 || video.videoHeight < 8) {
    return null;
  }
  try {
    const sampleW = 64;
    const sampleH = 64;
    const canvas = document.createElement('canvas');
    canvas.width = sampleW;
    canvas.height = sampleH;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;
    ctx.clearRect(0, 0, sampleW, sampleH);
    ctx.drawImage(video, 0, 0, sampleW, sampleH);
    const data = ctx.getImageData(0, 0, sampleW, sampleH).data;

    // 12 border points inset slightly from the outer edge to avoid codec border artifacts
    const coords: Array<[number, number]> = [
      [3, 3],
      [sampleW - 4, 3],
      [3, sampleH - 4],
      [sampleW - 4, sampleH - 4],
      [Math.floor(sampleW * 0.25), 3],
      [Math.floor(sampleW * 0.75), 3],
      [Math.floor(sampleW * 0.25), sampleH - 4],
      [Math.floor(sampleW * 0.75), sampleH - 4],
      [3, Math.floor(sampleH * 0.3)],
      [3, Math.floor(sampleH * 0.7)],
      [sampleW - 4, Math.floor(sampleH * 0.3)],
      [sampleW - 4, Math.floor(sampleH * 0.7)],
    ];

    let transparentCorners = 0;
    const greenSamples: Array<[number, number, number]> = [];

    for (const [x, y] of coords) {
      const idx = (y * sampleW + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const a = data[idx + 3];
      if (a < 40) {
        transparentCorners++;
        continue;
      }
      const maxRB = Math.max(r, b);
      const greenDiff = g - maxRB;
      // Dominant chroma green check (covers #00FF00, #14ED13, #00B140, studio green screens)
      if (g >= 80 && greenDiff >= 36 && g >= r * 1.22 && g >= b * 1.22) {
        greenSamples.push([r, g, b]);
      }
    }

    if (transparentCorners >= 6) {
      return {
        detected: false,
        hasNativeAlpha: true,
        hexColor: '#14ed13',
        confidence: 0,
      };
    }

    const confidence = greenSamples.length / coords.length;
    if (greenSamples.length >= 7) {
      // Median RGB of sampled green border pixels for exact keying
      const sortedR = greenSamples.map((s) => s[0]).sort((a, b) => a - b);
      const sortedG = greenSamples.map((s) => s[1]).sort((a, b) => a - b);
      const sortedB = greenSamples.map((s) => s[2]).sort((a, b) => a - b);
      const mid = Math.floor(greenSamples.length / 2);
      return {
        detected: true,
        hasNativeAlpha: false,
        hexColor: rgb255ToHex(sortedR[mid], sortedG[mid], sortedB[mid]),
        confidence,
      };
    }

    return {
      detected: false,
      hasNativeAlpha: false,
      hexColor: '#14ed13',
      confidence,
    };
  } catch {
    // Tainted cross-origin canvas or unsupported decode
    return null;
  }
}

/**
 * Inspects a local uploaded File (WebM / MP4 / MOV) offscreen to detect green screen
 * and optionally extract a clean transparent PNG thumbnail in one pass.
 */
export async function detectGreenScreenFromFile(
  file: File
): Promise<GreenScreenDetectionResult | null> {
  if (typeof window === 'undefined' || !file) return null;
  const objectUrl = URL.createObjectURL(file);
  const video = document.createElement('video');
  video.muted = true;
  video.playsInline = true;
  video.preload = 'auto';
  video.src = objectUrl;

  try {
    await new Promise<void>((resolve, reject) => {
      const timeout = window.setTimeout(() => reject(new Error('timeout')), 6000);
      const cleanup = () => window.clearTimeout(timeout);
      video.onloadeddata = () => {
        cleanup();
        resolve();
      };
      video.onerror = () => {
        cleanup();
        reject(new Error('load error'));
      };
    });

    // Seek slightly forward if possible (many videos start with fade-in frame 0)
    if (Number.isFinite(video.duration) && video.duration > 0.6) {
      const targetTime = Math.min(video.duration * 0.25, 1.2);
      await new Promise<void>((resolve) => {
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
      video.removeAttribute('src');
      video.load();
    } catch {
      // ignore
    }
    URL.revokeObjectURL(objectUrl);
  }
}

/**
 * Runs CPU YCbCr chroma-key + spill removal on ImageData (used by 2D fallback & PNG thumbnail extractor).
 */
function applyChromaKeyToImageData(
  imageData: ImageData,
  keyColorHex: string,
  similarity: number,
  smoothness: number,
  spill: number
): void {
  const data = imageData.data;
  const [kr255, kg255, kb255] = hexToRgb255(keyColorHex);
  const kr = kr255 / 255;
  const kg = kg255 / 255;
  const kb = kb255 / 255;
  const [keyCb, keyCr] = rgbToCbCr(kr, kg, kb);

  const isGreenKey = kg > kr + 0.14 && kg > kb + 0.14;
  const isBlueKey = !isGreenKey && kb > kr + 0.14 && kb > kg + 0.14;
  const sim = Math.max(0.05, Math.min(0.65, similarity));
  const smooth = Math.max(0.01, Math.min(0.35, smoothness));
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

    // Protect dark / neutral subjects when keying green or blue screens
    if (isGreenKey) {
      const greenExcess = g - Math.max(r, b);
      const dominance = smoothstep(0.005, 0.055, greenExcess);
      keyMask = 1 - (1 - keyMask) * dominance;

      // Despill green fringe on semi-transparent edges & reflections
      const spillZone = 1 - smoothstep(sim, sim + smooth * 2.8 + 0.12, dist);
      const rbMax = Math.max(r, b);
      if (g > rbMax) {
        const despillFactor = Math.min(1, spillStrength * (0.35 + 0.65 * spillZone));
        g = g - (g - rbMax) * despillFactor;
      }
    } else if (isBlueKey) {
      const blueExcess = b - Math.max(r, g);
      const dominance = smoothstep(0.005, 0.055, blueExcess);
      keyMask = 1 - (1 - keyMask) * dominance;

      const spillZone = 1 - smoothstep(sim, sim + smooth * 2.8 + 0.12, dist);
      const rgMax = Math.max(r, g);
      if (b > rgMax) {
        const despillFactor = Math.min(1, spillStrength * (0.35 + 0.65 * spillZone));
        b = b - (b - rgMax) * despillFactor;
      }
    }

    const outA = Math.round((srcA / 255) * keyMask * 255);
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
export async function extractTransparentThumbnailFromFile(
  file: File,
  settings: ChromaKeySettings
): Promise<File | null> {
  if (typeof window === 'undefined' || !file) return null;
  const objectUrl = URL.createObjectURL(file);
  const video = document.createElement('video');
  video.muted = true;
  video.playsInline = true;
  video.preload = 'auto';
  video.src = objectUrl;

  try {
    await new Promise<void>((resolve, reject) => {
      const timeout = window.setTimeout(() => reject(new Error('timeout')), 7000);
      const cleanup = () => window.clearTimeout(timeout);
      video.onloadeddata = () => {
        cleanup();
        resolve();
      };
      video.onerror = () => {
        cleanup();
        reject(new Error('video load failed'));
      };
    });

    if (Number.isFinite(video.duration) && video.duration > 0.5) {
      const targetTime = Math.min(video.duration * 0.45, video.duration - 0.15);
      await new Promise<void>((resolve) => {
        const timer = window.setTimeout(resolve, 1500);
        video.onseeked = () => {
          window.clearTimeout(timer);
          resolve();
        };
        try {
          video.currentTime = Math.max(0.1, targetTime);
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

    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(video, 0, 0, cw, ch);
    const img = ctx.getImageData(0, 0, cw, ch);

    if (settings.enabled) {
      applyChromaKeyToImageData(
        img,
        settings.keyColor,
        settings.similarity,
        settings.smoothness,
        settings.spill
      );
      ctx.putImageData(img, 0, 0);
    }

    // Tight crop around non-transparent pixels
    const d = img.data;
    let minX = cw;
    let minY = ch;
    let maxX = 0;
    let maxY = 0;
    let opaqueCount = 0;
    for (let y = 0; y < ch; y++) {
      for (let x = 0; x < cw; x++) {
        if (d[(y * cw + x) * 4 + 3] > 28) {
          opaqueCount++;
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    let outCanvas = canvas;
    if (opaqueCount > 40 && maxX > minX + 8 && maxY > minY + 8) {
      const pad = Math.round(Math.max(maxX - minX, maxY - minY) * 0.06);
      const sx = Math.max(0, minX - pad);
      const sy = Math.max(0, minY - pad);
      const sw = Math.min(cw - sx, maxX - minX + 1 + pad * 2);
      const sh = Math.min(ch - sy, maxY - minY + 1 + pad * 2);
      const cropped = document.createElement('canvas');
      cropped.width = sw;
      cropped.height = sh;
      const cctx = cropped.getContext('2d');
      if (cctx) {
        cctx.drawImage(canvas, sx, sy, sw, sh, 0, 0, sw, sh);
        outCanvas = cropped;
      }
    }

    const blob = await new Promise<Blob | null>((resolve) =>
      outCanvas.toBlob((b) => resolve(b), 'image/png')
    );
    if (!blob) return null;
    const baseName = file.name.replace(/\.[^.]+$/, '') || 'gift';
    return new File([blob], `${baseName}_alpha_thumb.png`, { type: 'image/png' });
  } catch {
    return null;
  } finally {
    try {
      video.pause();
      video.removeAttribute('src');
      video.load();
    } catch {
      // ignore
    }
    URL.revokeObjectURL(objectUrl);
  }
}

const VERTEX_SHADER_SRC = `
attribute vec2 a_position;
attribute vec2 a_texCoord;
varying vec2 v_texCoord;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
  v_texCoord = a_texCoord;
}
`;

const FRAGMENT_SHADER_SRC = `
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

interface ChromaKeyVideoCanvasProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  isActive: boolean;
  keyColor?: string;
  similarity?: number;
  smoothness?: number;
  spill?: number;
  objectFit?: 'contain' | 'cover';
  className?: string;
  onTaintFallback?: () => void;
}

/**
 * Hardware-accelerated (WebGL1) real-time Chroma Key / Green-Screen transparent video renderer
 * with automatic Canvas2D fallback and clean GPU disposal (Mali/Android WebView safe).
 */
export const ChromaKeyVideoCanvas: React.FC<ChromaKeyVideoCanvasProps> = ({
  videoRef,
  isActive,
  keyColor = '#14ed13',
  similarity = 0.3,
  smoothness = 0.1,
  spill = 0.78,
  objectFit = 'contain',
  className = '',
  onTaintFallback,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const paramsRef = useRef({ keyColor, similarity, smoothness, spill });
  paramsRef.current = { keyColor, similarity, smoothness, spill };
  const onTaintFallbackRef = useRef(onTaintFallback);
  onTaintFallbackRef.current = onTaintFallback;

  useEffect(() => {
    if (!isActive) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const isAndroidNative =
      Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';
    const maxWebGlDim = isAndroidNative ? 720 : 960;
    const max2dDim = isAndroidNative ? 360 : 480;

    let destroyed = false;
    let rafId: number | null = null;
    let rvfcId: number | null = null;
    let lastRenderedTime = -1;
    let lastParamsSig = '';

    // Attempt WebGL1 setup first
    let gl: WebGLRenderingContext | null = null;
    let program: WebGLProgram | null = null;
    let texture: WebGLTexture | null = null;
    let posBuffer: WebGLBuffer | null = null;
    let texBuffer: WebGLBuffer | null = null;
    let locKeyRgb: WebGLUniformLocation | null = null;
    let locSimilarity: WebGLUniformLocation | null = null;
    let locSmoothness: WebGLUniformLocation | null = null;
    let locSpill: WebGLUniformLocation | null = null;
    let ctx2d: CanvasRenderingContext2D | null = null;

    const initWebGL = (): boolean => {
      try {
        const context = canvas.getContext('webgl', {
          alpha: true,
          premultipliedAlpha: true,
          antialias: false,
          depth: false,
          stencil: false,
          preserveDrawingBuffer: false,
        });
        if (!context) return false;

        const compileShader = (type: number, source: string): WebGLShader | null => {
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

        const posLoc = context.getAttribLocation(prog, 'a_position');
        const texLoc = context.getAttribLocation(prog, 'a_texCoord');

        const pb = context.createBuffer();
        context.bindBuffer(context.ARRAY_BUFFER, pb);
        context.bufferData(
          context.ARRAY_BUFFER,
          new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
          context.STATIC_DRAW
        );
        context.enableVertexAttribArray(posLoc);
        context.vertexAttribPointer(posLoc, 2, context.FLOAT, false, 0, 0);

        const tb = context.createBuffer();
        context.bindBuffer(context.ARRAY_BUFFER, tb);
        context.bufferData(
          context.ARRAY_BUFFER,
          new Float32Array([0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 0]),
          context.STATIC_DRAW
        );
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
        locKeyRgb = context.getUniformLocation(prog, 'u_keyRgb');
        locSimilarity = context.getUniformLocation(prog, 'u_similarity');
        locSmoothness = context.getUniformLocation(prog, 'u_smoothness');
        locSpill = context.getUniformLocation(prog, 'u_spill');

        context.clearColor(0, 0, 0, 0);
        return true;
      } catch {
        return false;
      }
    };

    const usingWebGL = initWebGL();
    if (!usingWebGL) {
      ctx2d = canvas.getContext('2d', { willReadFrequently: true });
    }

    const renderFrame = () => {
      if (destroyed) return;
      const vid = videoRef.current;
      if (!vid || vid.readyState < 2 || vid.videoWidth < 2 || vid.videoHeight < 2) {
        return;
      }

      const { keyColor: kc, similarity: sim, smoothness: sm, spill: sp } = paramsRef.current;
      const paramsSig = `${kc}|${sim.toFixed(3)}|${sm.toFixed(3)}|${sp.toFixed(3)}`;
      const ct = vid.currentTime;
      if (Math.abs(ct - lastRenderedTime) < 0.0005 && paramsSig === lastParamsSig) {
        return;
      }
      lastRenderedTime = ct;
      lastParamsSig = paramsSig;

      const maxDim = usingWebGL ? maxWebGlDim : max2dDim;
      const scale = Math.min(1, maxDim / Math.max(vid.videoWidth, vid.videoHeight));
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
          if (locSimilarity) gl.uniform1f(locSimilarity, Math.max(0.05, Math.min(0.65, sim)));
          if (locSmoothness) gl.uniform1f(locSmoothness, Math.max(0.01, Math.min(0.35, sm)));
          if (locSpill) gl.uniform1f(locSpill, Math.max(0, Math.min(1, sp)));

          gl.drawArrays(gl.TRIANGLES, 0, 6);
        } else if (ctx2d) {
          ctx2d.clearRect(0, 0, targetW, targetH);
          ctx2d.drawImage(vid, 0, 0, targetW, targetH);
          const img = ctx2d.getImageData(0, 0, targetW, targetH);
          applyChromaKeyToImageData(img, kc, sim, sm, sp);
          ctx2d.putImageData(img, 0, 0);
        }
      } catch (err: any) {
        const msg = String(err?.name || err?.message || '').toLowerCase();
        if (msg.includes('security') || msg.includes('taint') || msg.includes('cross-origin')) {
          destroyed = true;
          onTaintFallbackRef.current?.();
        }
      }
    };

    const scheduleNext = () => {
      if (destroyed) return;
      const vid = videoRef.current as
        | (HTMLVideoElement & {
            requestVideoFrameCallback?: (cb: () => void) => number;
            cancelVideoFrameCallback?: (id: number) => void;
          })
        | null;

      if (vid && typeof vid.requestVideoFrameCallback === 'function' && !vid.paused) {
        rvfcId = vid.requestVideoFrameCallback(() => {
          rvfcId = null;
          renderFrame();
          scheduleNext();
        });
      } else {
        rafId = window.requestAnimationFrame(() => {
          rafId = null;
          renderFrame();
          scheduleNext();
        });
      }
    };

    renderFrame();
    scheduleNext();

    return () => {
      destroyed = true;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      const vid = videoRef.current as
        | (HTMLVideoElement & { cancelVideoFrameCallback?: (id: number) => void })
        | null;
      if (rvfcId !== null && vid && typeof vid.cancelVideoFrameCallback === 'function') {
        try {
          vid.cancelVideoFrameCallback(rvfcId);
        } catch {
          // ignore
        }
        rvfcId = null;
      }
      if (gl) {
        try {
          if (texture) gl.deleteTexture(texture);
          if (posBuffer) gl.deleteBuffer(posBuffer);
          if (texBuffer) gl.deleteBuffer(texBuffer);
          if (program) gl.deleteProgram(program);
          gl.getExtension('WEBGL_lose_context')?.loseContext();
        } catch {
          // ignore
        }
        gl = null;
      }
    };
  }, [isActive, videoRef]);

  if (!isActive) return null;

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full ${objectFit === 'cover' ? 'object-cover' : 'object-contain'} block select-none pointer-events-none ${className}`}
      style={{ backgroundColor: 'transparent', transform: 'translateZ(0)' }}
    />
  );
};

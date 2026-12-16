/**
 * Alpha Mate Real-Time GPU Beauty & Camera Framing Engine
 *
 * Pure WebGL fragment-shader video processor designed for TikTok / Snapchat-class
 * natural live skin beautification WITHOUT unnatural pink, blue, or plastic color casts:
 *
 * - Default mode is 100% Neutral Straight Camera (zero GPU loop overhead when inactive).
 * - Skin-masked 13-tap edge-preserving bilateral smoothing (YCbCr skin probability)
 *   smooths pores & uneven texture while keeping eyes, lashes, lips, beard, and hair sharp.
 * - Hue-preserving Y-channel luminance brightening & studio ring-light shadow lift.
 * - Unsharp-mask micro-clarity targeted at eyes & non-skin fine features.
 * - Optional subtle optical face contour (0% by default).
 * - Smooth GPU zoom (1.0x–3.0x) + adjustable X/Y framing focus (clamped to zero black borders).
 * - Outputs a live MediaStream (via canvas.captureStream) that can be previewed locally
 *   AND published directly to Agora / Cloudflare SFU so all viewers see the exact beauty stream.
 */

export type BeautyPresetId =
  | 'normal'
  | 'tiktok_beauty'
  | 'natural_smooth'
  | 'silky_clean'
  | 'hd_studio'
  | 'sculpted_v'
  | 'soft_warm'
  | 'fresh_clear';

export interface LiveBeautyConfig {
  presetId: BeautyPresetId;
  /** Edge-preserving skin smoothing (0..100) */
  skinSmooth: number;
  /** Hue-preserving natural skin brightening (0..100) */
  skinBrighten: number;
  /** Soft healthy skin radiance & micro-contrast (0..100) */
  naturalRadiance: number;
  /** Eye, lash, hair & HD feature clarity (0..100) */
  clarity: number;
  /** Balanced indoor studio ring-light shadow lift (0..100) */
  studioLight: number;
  /** Subtle optical center-face slimming contour (0..100) */
  faceContour: number;
  /** Subtle natural white-balance shift (-20 cool daylight .. +20 warm golden; 0 neutral) */
  toneWarmth: number;
  /** Manual camera zoom factor (1.0 .. 3.0; 1.0 = straight normal camera) */
  zoom: number;
  /** Horizontal framing offset when zoomed (-1.0 .. +1.0; 0 = center) */
  panX: number;
  /** Vertical framing offset when zoomed (-1.0 .. +1.0; 0 = center) */
  panY: number;
  /** Viewport framing mode: 'fill' = edge-to-edge full-screen vertical (default); 'wide' = letterboxed contain */
  fitMode: 'wide' | 'fill';
}

export interface BeautyPresetDefinition {
  id: BeautyPresetId;
  name: string;
  badge: string;
  description: string;
  swatch: string;
  values: Omit<LiveBeautyConfig, 'presetId' | 'zoom' | 'panX' | 'panY' | 'fitMode'>;
}

export const DEFAULT_LIVE_BEAUTY_CONFIG: LiveBeautyConfig = {
  presetId: 'normal',
  skinSmooth: 0,
  skinBrighten: 0,
  naturalRadiance: 0,
  clarity: 0,
  studioLight: 0,
  faceContour: 0,
  toneWarmth: 0,
  zoom: 1.0,
  panX: 0,
  panY: 0,
  fitMode: 'fill',
};

export const LIVE_BEAUTY_PRESETS: BeautyPresetDefinition[] = [
  {
    id: 'normal',
    name: 'Normal',
    badge: 'Original',
    description: '100% straight natural camera with zero filter or smoothing',
    swatch: 'linear-gradient(135deg, #27272A, #18181B)',
    values: {
      skinSmooth: 0,
      skinBrighten: 0,
      naturalRadiance: 0,
      clarity: 0,
      studioLight: 0,
      faceContour: 0,
      toneWarmth: 0,
    },
  },
  {
    id: 'tiktok_beauty',
    name: 'TikTok Pro',
    badge: 'Silky Smooth',
    description: 'TikTok-style poreless skin smoothing with sharp eyes & balanced light',
    swatch: 'linear-gradient(135deg, #F5D0C5, #D4A387)',
    values: {
      skinSmooth: 74,
      skinBrighten: 30,
      naturalRadiance: 26,
      clarity: 40,
      studioLight: 30,
      faceContour: 0,
      toneWarmth: 3,
    },
  },
  {
    id: 'natural_smooth',
    name: 'Natural',
    badge: 'Everyday Clean',
    description: 'Gentle true-tone skin touch-up that looks effortlessly real',
    swatch: 'linear-gradient(135deg, #E8C5B0, #B68973)',
    values: {
      skinSmooth: 48,
      skinBrighten: 20,
      naturalRadiance: 18,
      clarity: 26,
      studioLight: 20,
      faceContour: 0,
      toneWarmth: 2,
    },
  },
  {
    id: 'silky_clean',
    name: 'Silky Max',
    badge: 'Ultra Smooth',
    description: 'Maximum silky skin smoothing with clean neutral studio brightness',
    swatch: 'linear-gradient(135deg, #FCE7DB, #DEB8A0)',
    values: {
      skinSmooth: 88,
      skinBrighten: 38,
      naturalRadiance: 30,
      clarity: 42,
      studioLight: 36,
      faceContour: 0,
      toneWarmth: 0,
    },
  },
  {
    id: 'hd_studio',
    name: 'HD Studio',
    badge: 'Ring Light',
    description: 'Crisp studio ring-light fill with sharp eyes, lashes & balanced skin',
    swatch: 'linear-gradient(135deg, #F3F4F6, #9CA3AF)',
    values: {
      skinSmooth: 56,
      skinBrighten: 26,
      naturalRadiance: 22,
      clarity: 54,
      studioLight: 48,
      faceContour: 0,
      toneWarmth: 0,
    },
  },
  {
    id: 'sculpted_v',
    name: 'V-Contour',
    badge: 'Snap Smooth',
    description: 'Silky smooth skin paired with subtle Snapchat-style V-line framing',
    swatch: 'linear-gradient(135deg, #E7C6B6, #A87C6A)',
    values: {
      skinSmooth: 68,
      skinBrighten: 28,
      naturalRadiance: 24,
      clarity: 38,
      studioLight: 26,
      faceContour: 38,
      toneWarmth: 2,
    },
  },
  {
    id: 'soft_warm',
    name: 'Soft Warm',
    badge: 'Daylight Gold',
    description: 'Subtle natural sunlit warmth with silky skin — never orange or pink',
    swatch: 'linear-gradient(135deg, #F6D5A8, #C89B6E)',
    values: {
      skinSmooth: 58,
      skinBrighten: 22,
      naturalRadiance: 32,
      clarity: 30,
      studioLight: 24,
      faceContour: 0,
      toneWarmth: 12,
    },
  },
  {
    id: 'fresh_clear',
    name: 'Fresh Clear',
    badge: 'Crisp Neutral',
    description: 'Clean crisp daylight tone with light smoothing and HD clarity',
    swatch: 'linear-gradient(135deg, #E2E8F0, #94A3B8)',
    values: {
      skinSmooth: 46,
      skinBrighten: 28,
      naturalRadiance: 16,
      clarity: 46,
      studioLight: 30,
      faceContour: 0,
      toneWarmth: -8,
    },
  },
];

export function isBeautyConfigActive(config: LiveBeautyConfig): boolean {
  return (
    config.skinSmooth > 0 ||
    config.skinBrighten > 0 ||
    config.naturalRadiance > 0 ||
    config.clarity > 0 ||
    config.studioLight > 0 ||
    config.faceContour > 0 ||
    Math.abs(config.toneWarmth) > 0.5 ||
    config.zoom > 1.01
  );
}

export function clampBeautyConfig(input: Partial<LiveBeautyConfig>): LiveBeautyConfig {
  const clamp = (v: unknown, min: number, max: number, fb: number) => {
    const n = Number(v);
    if (!Number.isFinite(n)) return fb;
    return Math.max(min, Math.min(max, n));
  };
  const zoom = clamp(input.zoom, 1.0, 3.0, 1.0);
  return {
    presetId: input.presetId || 'normal',
    skinSmooth: Math.round(clamp(input.skinSmooth, 0, 100, 0)),
    skinBrighten: Math.round(clamp(input.skinBrighten, 0, 100, 0)),
    naturalRadiance: Math.round(clamp(input.naturalRadiance, 0, 100, 0)),
    clarity: Math.round(clamp(input.clarity, 0, 100, 0)),
    studioLight: Math.round(clamp(input.studioLight, 0, 100, 0)),
    faceContour: Math.round(clamp(input.faceContour, 0, 100, 0)),
    toneWarmth: Math.round(clamp(input.toneWarmth, -20, 20, 0)),
    zoom: Math.round(zoom * 100) / 100,
    panX: zoom <= 1.01 ? 0 : Math.round(clamp(input.panX, -1, 1, 0) * 100) / 100,
    panY: zoom <= 1.01 ? 0 : Math.round(clamp(input.panY, -1, 1, 0) * 100) / 100,
    fitMode: input.fitMode === 'wide' ? 'wide' : 'fill',
  };
}

function readTrackDimensions(track: MediaStreamTrack): { w: number; h: number } {
  try {
    const s = typeof track.getSettings === 'function' ? track.getSettings() : {};
    const w = typeof s.width === 'number' && Number.isFinite(s.width) ? s.width : 0;
    const h = typeof s.height === 'number' && Number.isFinite(s.height) ? s.height : 0;
    return { w, h };
  } catch {
    return { w: 0, h: 0 };
  }
}

/**
 * Guarantees a true vertical portrait camera track (height > width) on portrait mobile phones
 * AND resets hardware optical zoom to its widest lens (`capabilities.zoom.min`).
 *
 * Why this matters on Android Chrome / WebView:
 * Many Android Camera2 HALs invert width/height constraints in portrait mode and return a
 * 4:3 or 16:9 LANDSCAPE frame (e.g. 960x720 or 640x480) instead of portrait (720x1280).
 * Displaying a landscape track inside a tall 9:20 phone screen with `object-cover` causes
 * 3x–4x forced zoom, while `object-contain` creates huge black bars top & bottom.
 * Fixing the track to true vertical portrait delivers FULL-SCREEN VERTICAL video with
 * natural, wide, zero-zoom framing (identical to TikTok Live / Instagram Live).
 */
export async function resetCameraTrackToWidestFov(
  streamOrTrack: MediaStream | MediaStreamTrack | null | undefined,
  options?: { isPortraitViewport?: boolean; isGuest?: boolean }
): Promise<{ width: number; height: number; isPortrait: boolean }> {
  if (!streamOrTrack) return { width: 0, height: 0, isPortrait: false };
  const videoTrack =
    'getVideoTracks' in streamOrTrack
      ? streamOrTrack.getVideoTracks()[0]
      : streamOrTrack;
  if (!videoTrack || videoTrack.readyState !== 'live') {
    return { width: 0, height: 0, isPortrait: false };
  }

  const isPortraitViewport =
    options?.isPortraitViewport ??
    (typeof window !== 'undefined' && window.innerHeight > window.innerWidth);
  const isGuest = Boolean(options?.isGuest);

  let dims = readTrackDimensions(videoTrack);

  // If the phone is held vertically (portrait) yet Chrome/Android HAL delivered a landscape
  // track (w >= h, e.g., 640x480 or 960x720), run a verified portrait negotiation cascade
  // and stop the instant the track flips to true vertical portrait (h > w).
  if (
    isPortraitViewport &&
    typeof videoTrack.applyConstraints === 'function' &&
    (dims.w === 0 || dims.h === 0 || dims.w >= dims.h)
  ) {
    const screenRatio =
      typeof window !== 'undefined' && window.innerHeight > 0
        ? Math.max(0.48, Math.min(0.6, window.innerWidth / window.innerHeight))
        : 9 / 16;

    const portraitAttempts: MediaTrackConstraints[] = [
      // 1. Explicit vertical portrait aspectRatio (standard modern Chrome & Safari)
      {
        aspectRatio: { ideal: screenRatio },
        width: { ideal: isGuest ? 480 : 720 },
        height: { ideal: isGuest ? 854 : 1280 },
      },
      // 2. Android Chrome Camera2 sensor-landscape dimensions that Chrome auto-rotates 90° to 720x1280 portrait
      {
        width: { ideal: isGuest ? 854 : 1280 },
        height: { ideal: isGuest ? 480 : 720 },
      },
      // 3. Strict portrait aspectRatio ceiling (disallows 4:3/16:9 landscape, forces true vertical track)
      {
        aspectRatio: { max: 0.78, ideal: 9 / 16 },
        width: { ideal: isGuest ? 480 : 720 },
        height: { ideal: isGuest ? 854 : 1280 },
      },
      // 4. Native 4:3 sensor dimensions that Android Camera2 rotates 90° into 720x960 / 960x1280 portrait
      {
        width: { ideal: isGuest ? 640 : 1280 },
        height: { ideal: isGuest ? 480 : 960 },
      },
    ];

    for (const attempt of portraitAttempts) {
      try {
        await videoTrack.applyConstraints(attempt);
        dims = readTrackDimensions(videoTrack);
        if (dims.h > dims.w && dims.w > 0) {
          break;
        }
      } catch {
        // Try next candidate cleanly
      }
    }
  }

  // Always lock hardware optical lens to its widest FOV (minimum zoom) if exposed
  if (typeof videoTrack.getCapabilities === 'function') {
    try {
      const caps = videoTrack.getCapabilities() as any;
      if (caps?.zoom && typeof caps.zoom.min === 'number' && Number.isFinite(caps.zoom.min)) {
        await videoTrack.applyConstraints({
          advanced: [{ zoom: caps.zoom.min } as any],
        });
      }
    } catch {
      // Ignore if hardware zoom constraint is read-only
    }
  }

  dims = readTrackDimensions(videoTrack);
  return { width: dims.w, height: dims.h, isPortrait: dims.h > dims.w };
}

/**
 * Fallback camera capture specifically for portrait mobile browsers where an SDK's default
 * getUserMedia call (without aspectRatio) locks the camera into 4:3 landscape.
 * Tests portrait-enforced getUserMedia constraints and returns a live vertical track if acquired.
 */
export async function captureTruePortraitCameraTrack(
  facing: 'user' | 'environment',
  options?: { isGuest?: boolean }
): Promise<MediaStreamTrack | null> {
  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
    return null;
  }
  const isGuest = Boolean(options?.isGuest);
  const candidates: MediaTrackConstraints[] = [
    {
      facingMode: { ideal: facing },
      aspectRatio: { max: 0.78, ideal: 9 / 16 },
      width: { ideal: isGuest ? 480 : 720 },
      height: { ideal: isGuest ? 854 : 1280 },
      frameRate: { ideal: isGuest ? 24 : 30, max: 30 },
    },
    {
      facingMode: { ideal: facing },
      width: { ideal: isGuest ? 854 : 1280 },
      height: { ideal: isGuest ? 480 : 720 },
      frameRate: { ideal: isGuest ? 24 : 30, max: 30 },
    },
  ];

  for (const video of candidates) {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video, audio: false });
      const track = stream.getVideoTracks()[0];
      if (!track) continue;
      const result = await resetCameraTrackToWidestFov(track, {
        isPortraitViewport: true,
        isGuest,
      });
      if (result.isPortrait) {
        return track;
      }
      // Release if still landscape and try next candidate
      track.stop();
    } catch {
      // Try next candidate
    }
  }
  return null;
}

/**
 * Attempts to apply native hardware zoom to the active camera video track when supported.
 * Returns true if hardware zoom was applied cleanly, false if GPU shader zoom should handle it.
 */
export async function tryApplyHardwareCameraZoom(
  stream: MediaStream | null,
  zoom: number
): Promise<boolean> {
  if (!stream) return false;
  const videoTrack = stream.getVideoTracks()[0];
  if (!videoTrack || typeof videoTrack.getCapabilities !== 'function') return false;
  try {
    const caps = videoTrack.getCapabilities() as any;
    if (!caps?.zoom || typeof caps.zoom.min !== 'number' || typeof caps.zoom.max !== 'number') {
      return false;
    }
    const clampedZoom = Math.max(caps.zoom.min, Math.min(caps.zoom.max, zoom));
    await videoTrack.applyConstraints({
      advanced: [{ zoom: clampedZoom } as any],
    });
    return true;
  } catch {
    return false;
  }
}

const VERTEX_SHADER_SRC = `
attribute vec2 aPosition;
attribute vec2 aTexCoord;
varying vec2 vUv;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
  vUv = aTexCoord;
}
`;

/**
 * TikTok / Snapchat-style Natural Skin Beauty GLSL Fragment Shader:
 * 1. Smooth Zoom + Pan Framing (zero black borders)
 * 2. Optional subtle center-ellipse Face Contour (0% by default)
 * 3. YCbCr Skin-Tone Probability Mask (works naturally on all skin tones, zero color cast)
 * 4. 13-Tap Dual-Ring Edge-Preserving Bilateral Filter (smooths pores/blemishes while keeping
 *    eyes, eyelashes, lips, beard, eyebrows & hair razor sharp)
 * 5. Micro-texture retention so skin looks silky & real, never waxy
 * 6. Hue-preserving Luminance Brightening & Studio Ring-Light shadow recovery
 * 7. Non-skin Unsharp-Mask HD Eye & Feature Clarity
 * 8. Ultra-subtle natural white-balance shift (strictly bounded, zero pink/blue tint)
 */
const FRAGMENT_SHADER_SRC = `
precision mediump float;

uniform sampler2D uTexture;
uniform vec2 uTexelSize;
uniform float uSkinSmooth;      // 0.0 .. 1.0
uniform float uSkinBrighten;    // 0.0 .. 1.0
uniform float uNaturalRadiance; // 0.0 .. 1.0
uniform float uClarity;         // 0.0 .. 1.0
uniform float uStudioLight;     // 0.0 .. 1.0
uniform float uFaceContour;     // 0.0 .. 1.0
uniform float uToneWarmth;      // -1.0 .. +1.0 (strictly subtle)
uniform float uZoom;            // 1.0 .. 3.0
uniform vec2 uPan;              // -1.0 .. +1.0

varying vec2 vUv;

float getLuma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

// Smooth human skin-tone probability in YCbCr space (fair, wheatish, tan & deep tones)
float computeSkinMask(vec3 rgb) {
  float y  = 0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b;
  float cb = 0.500 - 0.168736 * rgb.r - 0.331264 * rgb.g + 0.500 * rgb.b;
  float cr = 0.500 + 0.500 * rgb.r - 0.418688 * rgb.g - 0.081312 * rgb.b;

  float yMask  = smoothstep(0.10, 0.22, y) * (1.0 - smoothstep(0.92, 0.99, y));
  float cbMask = smoothstep(0.26, 0.33, cb) * (1.0 - smoothstep(0.49, 0.54, cb));
  float crMask = smoothstep(0.50, 0.54, cr) * (1.0 - smoothstep(0.69, 0.75, cr));
  return clamp(yMask * cbMask * crMask, 0.0, 1.0);
}

vec2 applyZoomAndContour(vec2 uv) {
  // 1. Zoom + clamped pan (guaranteed inside [0, 1] with zero black edges)
  float z = max(1.0, uZoom);
  float maxShift = (z - 1.0) / (2.0 * z);
  vec2 centerOffset = vec2(uPan.x, -uPan.y) * maxShift;
  vec2 zoomed = (uv - 0.5) / z + 0.5 + centerOffset;
  zoomed = clamp(zoomed, vec2(0.001), vec2(0.999));

  // 2. Optional subtle TikTok-style optical contour around upper-center face ellipse
  if (uFaceContour > 0.005) {
    vec2 faceCenter = vec2(0.5, 0.46);
    vec2 d = zoomed - faceCenter;
    // Slightly narrower horizontal focus in lower cheeks/jaw area
    vec2 scaled = vec2(d.x * 1.45, (d.y - 0.05) * 1.15);
    float dist = length(scaled);
    float radius = 0.44;
    if (dist < radius && dist > 0.0001) {
      float falloff = 1.0 - (dist / radius);
      float smoothFalloff = falloff * falloff * (3.0 - 2.0 * falloff);
      // Gently pull horizontal sides inward by up to 6.5% at max slider
      float strength = uFaceContour * 0.065 * smoothFalloff;
      zoomed.x += d.x * strength;
      zoomed = clamp(zoomed, vec2(0.001), vec2(0.999));
    }
  }
  return zoomed;
}

void main() {
  vec2 uv = applyZoomAndContour(vUv);
  vec3 center = texture2D(uTexture, uv).rgb;
  float centerLuma = getLuma(center);
  float skinMask = computeSkinMask(center);

  vec3 color = center;

  // 1. Edge-Preserving 13-Tap Dual-Ring Bilateral Skin Smoothing
  if (uSkinSmooth > 0.005 || uClarity > 0.005) {
    float radiusScale = 1.0 + uSkinSmooth * 1.75;
    vec2 step1 = uTexelSize * (1.6 * radiusScale);
    vec2 step2 = uTexelSize * (3.4 * radiusScale);

    // Tight color sigma preserves eyes, lashes, eyebrows, lips & hair crispness
    float sigmaColor = 0.055 + uSkinSmooth * 0.075;
    float invTwoSigmaSq = 1.0 / (2.0 * sigmaColor * sigmaColor);

    vec3 sumColor = center * 1.35;
    float sumWeight = 1.35;
    vec3 blurRef = center;

    // Inner ring (4 axial + 4 diagonal taps)
    vec2 offsets1[8];
    offsets1[0] = vec2( step1.x, 0.0);
    offsets1[1] = vec2(-step1.x, 0.0);
    offsets1[2] = vec2(0.0,  step1.y);
    offsets1[3] = vec2(0.0, -step1.y);
    offsets1[4] = vec2( step1.x,  step1.y) * 0.72;
    offsets1[5] = vec2(-step1.x,  step1.y) * 0.72;
    offsets1[6] = vec2( step1.x, -step1.y) * 0.72;
    offsets1[7] = vec2(-step1.x, -step1.y) * 0.72;

    for (int i = 0; i < 8; i++) {
      vec3 s = texture2D(uTexture, clamp(uv + offsets1[i], vec2(0.001), vec2(0.999))).rgb;
      vec3 diff = s - center;
      float colorDistSq = dot(diff, diff);
      float w = exp(-colorDistSq * invTwoSigmaSq) * 0.95;
      sumColor += s * w;
      sumWeight += w;
      blurRef += s * 0.125;
    }

    // Outer ring (4 wide taps for silky blemish/pore removal on skin)
    vec2 offsets2[4];
    offsets2[0] = vec2( step2.x,  step2.y * 0.45);
    offsets2[1] = vec2(-step2.x,  step2.y * 0.45);
    offsets2[2] = vec2( step2.x, -step2.y * 0.45);
    offsets2[3] = vec2(-step2.x, -step2.y * 0.45);

    for (int j = 0; j < 4; j++) {
      vec3 s2 = texture2D(uTexture, clamp(uv + offsets2[j], vec2(0.001), vec2(0.999))).rgb;
      vec3 diff2 = s2 - center;
      float colorDistSq2 = dot(diff2, diff2);
      float w2 = exp(-colorDistSq2 * invTwoSigmaSq) * 0.65;
      sumColor += s2 * w2;
      sumWeight += w2;
    }

    vec3 bilateral = sumColor / max(sumWeight, 0.0001);
    blurRef *= 0.5;

    // Apply strong smoothing primarily to skin, plus subtle noise reduction everywhere
    if (uSkinSmooth > 0.005) {
      float effectiveSmooth = uSkinSmooth * (0.18 + 0.82 * skinMask);
      // Retain a touch of fine natural grain so skin never looks plastic
      vec3 highFreq = center - bilateral;
      vec3 silky = bilateral + highFreq * (0.14 * (1.0 - 0.55 * uSkinSmooth));
      color = mix(center, silky, clamp(effectiveSmooth * 0.94, 0.0, 0.94));
    }

    // 2. Unsharp-Mask HD Clarity (strongest on eyes, lashes, hair & jewelry; gentle on skin)
    if (uClarity > 0.005) {
      vec3 detail = center - blurRef;
      float nonSkinWeight = mix(1.0, 0.25, skinMask);
      color += detail * (uClarity * 0.62 * nonSkinWeight);
    }
  }

  // 3. Studio Ring-Light Shadow Lift (lifts dark under-eye/indoor shadows cleanly)
  if (uStudioLight > 0.005) {
    float l = getLuma(color);
    float shadowMask = (1.0 - smoothstep(0.18, 0.72, l));
    float lift = uStudioLight * 0.18 * shadowMask;
    color = color + vec3(lift) * (1.0 - color * 0.65);
  }

  // 4. Hue-Preserving Natural Skin Brightening (pure clean brightness, ZERO pink/blue cast)
  if (uSkinBrighten > 0.005) {
    float bStrength = uSkinBrighten * (0.35 + 0.65 * skinMask);
    // Gentle soft-screen lift preserves highlights without blowing out white areas
    vec3 lifted = 1.0 - (1.0 - color) * (1.0 - vec3(0.24 * bStrength));
    color = mix(color, lifted, 0.78);
  }

  // 5. Healthy Natural Radiance (clean micro-contrast + gentle fresh glow)
  if (uNaturalRadiance > 0.005) {
    float rAmt = uNaturalRadiance * 0.16;
    // Soft S-curve contrast without color shift
    vec3 sCurve = color * color * (3.0 - 2.0 * color);
    color = mix(color, sCurve, rAmt * 0.55);
    // Slight vibrant freshness on natural skin only (capped so skin never turns red/pink)
    float l2 = getLuma(color);
    color = mix(vec3(l2), color, 1.0 + uNaturalRadiance * 0.07 * skinMask);
  }

  // 6. Strictly Bounded Natural White-Balance Tone (-20..+20 -> subtle daylight warm/cool)
  if (abs(uToneWarmth) > 0.005) {
    float w = clamp(uToneWarmth, -1.0, 1.0) * 0.042;
    color.r = clamp(color.r + w * 0.85, 0.0, 1.0);
    color.g = clamp(color.g + w * 0.25, 0.0, 1.0);
    color.b = clamp(color.b - w * 0.90, 0.0, 1.0);
  }

  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export class LiveBeautyPipeline {
  private sourceStream: MediaStream | null = null;
  private sourceVideo: HTMLVideoElement | null = null;
  private canvas: HTMLCanvasElement | null = null;
  private gl: WebGLRenderingContext | null = null;
  private program: WebGLProgram | null = null;
  private texture: WebGLTexture | null = null;
  private uniforms: Record<string, WebGLUniformLocation | null> = {};
  private outputStream: MediaStream | null = null;
  private rafId: number | null = null;
  private lastFrameMs = 0;
  private targetFps = 25;
  private running = false;
  private config: LiveBeautyConfig = { ...DEFAULT_LIVE_BEAUTY_CONFIG };
  private fallback2dCtx: CanvasRenderingContext2D | null = null;
  private use2dFallback = false;

  public getConfig(): LiveBeautyConfig {
    return { ...this.config };
  }

  public isRunning(): boolean {
    return this.running;
  }

  public getOutputStream(): MediaStream | null {
    return this.outputStream;
  }

  public getProcessedVideoTrack(): MediaStreamTrack | null {
    return this.outputStream?.getVideoTracks()[0] || null;
  }

  public updateConfig(next: LiveBeautyConfig): void {
    this.config = clampBeautyConfig(next);
  }

  private initWebGL(canvas: HTMLCanvasElement): boolean {
    const gl =
      (canvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        preserveDrawingBuffer: false,
        powerPreference: 'high-performance',
      }) as WebGLRenderingContext | null) ||
      (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);

    if (!gl) return false;

    const compileShader = (type: number, source: string): WebGLShader | null => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.warn('[LiveBeautyEngine] Shader compile warning:', gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
    if (!vs || !fs) return false;

    const program = gl.createProgram();
    if (!program) return false;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn('[LiveBeautyEngine] Program link warning:', gl.getProgramInfoLog(program));
      gl.deleteProgram(program);
      return false;
    }

    gl.useProgram(program);

    // Full-screen quad (flipped Y for HTMLVideoElement texture coordinates)
    const vertices = new Float32Array([
      -1, -1, 0, 1,
       1, -1, 1, 1,
      -1,  1, 0, 0,
       1,  1, 1, 0,
    ]);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(program, 'aPosition');
    const aUv = gl.getAttribLocation(program, 'aTexCoord');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 16, 0);
    gl.enableVertexAttribArray(aUv);
    gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 16, 8);

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    this.gl = gl;
    this.program = program;
    this.texture = texture;
    this.uniforms = {
      uTexture: gl.getUniformLocation(program, 'uTexture'),
      uTexelSize: gl.getUniformLocation(program, 'uTexelSize'),
      uSkinSmooth: gl.getUniformLocation(program, 'uSkinSmooth'),
      uSkinBrighten: gl.getUniformLocation(program, 'uSkinBrighten'),
      uNaturalRadiance: gl.getUniformLocation(program, 'uNaturalRadiance'),
      uClarity: gl.getUniformLocation(program, 'uClarity'),
      uStudioLight: gl.getUniformLocation(program, 'uStudioLight'),
      uFaceContour: gl.getUniformLocation(program, 'uFaceContour'),
      uToneWarmth: gl.getUniformLocation(program, 'uToneWarmth'),
      uZoom: gl.getUniformLocation(program, 'uZoom'),
      uPan: gl.getUniformLocation(program, 'uPan'),
    };
    return true;
  }

  /**
   * Starts real-time GPU processing on the provided raw camera MediaStream.
   * Returns a MediaStream containing the beauty-processed video track + original audio tracks.
   */
  public async start(rawStream: MediaStream, initialConfig: LiveBeautyConfig): Promise<MediaStream | null> {
    this.config = clampBeautyConfig(initialConfig);

    // If already running on the exact same video track, just update config and return existing output
    const rawVideoTrack = rawStream.getVideoTracks()[0];
    if (!rawVideoTrack || rawVideoTrack.readyState !== 'live') {
      return null;
    }
    const existingTrack = this.sourceStream?.getVideoTracks()[0];
    if (this.running && existingTrack && existingTrack.id === rawVideoTrack.id && this.outputStream) {
      return this.outputStream;
    }

    this.stop();
    this.sourceStream = rawStream;

    const video = document.createElement('video');
    video.muted = true;
    video.playsInline = true;
    video.autoplay = true;
    video.srcObject = new MediaStream([rawVideoTrack]);
    this.sourceVideo = video;

    try {
      await video.play();
    } catch {
      // Video will still decode frames once ready
    }

    // Wait briefly for real video dimensions (up to 800ms)
    const waitStart = Date.now();
    while ((video.videoWidth === 0 || video.videoHeight === 0) && Date.now() - waitStart < 800) {
      await new Promise((r) => setTimeout(r, 40));
    }

    const srcW = video.videoWidth || 720;
    const srcH = video.videoHeight || 1280;
    // Cap max dimension to 720px on short edge / 1280px long edge for buttery 25-30fps mobile GPU performance
    const maxLong = 960;
    const scale = Math.min(1, maxLong / Math.max(srcW, srcH));
    const outW = Math.max(2, Math.round((srcW * scale) / 2) * 2);
    const outH = Math.max(2, Math.round((srcH * scale) / 2) * 2);

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    this.canvas = canvas;

    this.use2dFallback = !this.initWebGL(canvas);
    if (this.use2dFallback) {
      this.fallback2dCtx = canvas.getContext('2d');
    }

    // Render one immediate frame before captureStream so first frame is never black
    this.renderSingleFrame();

    if (typeof canvas.captureStream !== 'function') {
      this.stop();
      return null;
    }

    const captured = canvas.captureStream(this.targetFps);
    // Attach audio tracks from rawStream so combined preview/stream stays intact
    rawStream.getAudioTracks().forEach((aTrack) => {
      if (aTrack.readyState === 'live') {
        captured.addTrack(aTrack);
      }
    });

    this.outputStream = captured;
    this.running = true;
    this.lastFrameMs = 0;

    const tick = (now: number) => {
      if (!this.running) return;
      const minInterval = 1000 / this.targetFps;
      if (now - this.lastFrameMs >= minInterval - 2) {
        this.lastFrameMs = now;
        this.renderSingleFrame();
      }
      this.rafId = window.requestAnimationFrame(tick);
    };
    this.rafId = window.requestAnimationFrame(tick);

    return this.outputStream;
  }

  private renderSingleFrame(): void {
    const video = this.sourceVideo;
    const canvas = this.canvas;
    if (!video || !canvas || video.readyState < 2 || video.videoWidth === 0) return;

    // Keep canvas aspect ratio synced if orientation/camera flipped
    const srcW = video.videoWidth;
    const srcH = video.videoHeight;
    const maxLong = 960;
    const scale = Math.min(1, maxLong / Math.max(srcW, srcH));
    const targetW = Math.max(2, Math.round((srcW * scale) / 2) * 2);
    const targetH = Math.max(2, Math.round((srcH * scale) / 2) * 2);
    if (Math.abs(canvas.width - targetW) > 4 || Math.abs(canvas.height - targetH) > 4) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const cfg = this.config;

    if (this.use2dFallback && this.fallback2dCtx) {
      const ctx = this.fallback2dCtx;
      const z = Math.max(1, cfg.zoom);
      const sw = srcW / z;
      const sh = srcH / z;
      const maxDx = (srcW - sw) / 2;
      const maxDy = (srcH - sh) / 2;
      const sx = maxDx + cfg.panX * maxDx;
      const sy = maxDy - cfg.panY * maxDy;
      const bright = 1 + (cfg.skinBrighten * 0.0014) + (cfg.studioLight * 0.001);
      const contrast = 1 + (cfg.clarity * 0.001) - (cfg.skinSmooth * 0.0005);
      ctx.filter = `brightness(${bright.toFixed(3)}) contrast(${contrast.toFixed(3)})`;
      ctx.drawImage(video, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
      return;
    }

    const gl = this.gl;
    const program = this.program;
    const texture = this.texture;
    if (!gl || !program || !texture) return;

    try {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(program);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);

      gl.uniform1i(this.uniforms.uTexture, 0);
      gl.uniform2f(this.uniforms.uTexelSize, 1.0 / canvas.width, 1.0 / canvas.height);
      gl.uniform1f(this.uniforms.uSkinSmooth, cfg.skinSmooth / 100);
      gl.uniform1f(this.uniforms.uSkinBrighten, cfg.skinBrighten / 100);
      gl.uniform1f(this.uniforms.uNaturalRadiance, cfg.naturalRadiance / 100);
      gl.uniform1f(this.uniforms.uClarity, cfg.clarity / 100);
      gl.uniform1f(this.uniforms.uStudioLight, cfg.studioLight / 100);
      gl.uniform1f(this.uniforms.uFaceContour, cfg.faceContour / 100);
      gl.uniform1f(this.uniforms.uToneWarmth, cfg.toneWarmth / 20);
      gl.uniform1f(this.uniforms.uZoom, cfg.zoom);
      gl.uniform2f(this.uniforms.uPan, cfg.panX, cfg.panY);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    } catch {
      // Skip frame cleanly on transient WebGL texture hiccup
    }
  }

  public stop(): void {
    this.running = false;
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.outputStream) {
      // Only stop generated canvas video tracks — NEVER stop the original audio tracks!
      this.outputStream.getVideoTracks().forEach((t) => {
        try {
          t.stop();
        } catch {
          // ignore
        }
      });
      this.outputStream = null;
    }
    if (this.sourceVideo) {
      try {
        this.sourceVideo.pause();
        this.sourceVideo.srcObject = null;
      } catch {
        // ignore
      }
      this.sourceVideo = null;
    }
    if (this.gl) {
      try {
        if (this.texture) this.gl.deleteTexture(this.texture);
        if (this.program) this.gl.deleteProgram(this.program);
      } catch {
        // ignore
      }
      this.gl = null;
    }
    this.texture = null;
    this.program = null;
    this.fallback2dCtx = null;
    this.canvas = null;
    this.sourceStream = null;
  }
}

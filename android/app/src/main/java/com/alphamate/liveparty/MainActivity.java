package com.alphamate.liveparty;

import android.app.PictureInPictureParams;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.graphics.Rect;
import android.media.AudioManager;
import android.os.Build;
import android.os.Bundle;
import android.util.Log;
import android.util.Rational;
import android.view.View;
import android.view.ViewTreeObserver;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebSettings;
import android.webkit.WebView;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.WebViewListener;

public class MainActivity extends BridgeActivity {
    private static final String TAG = "AlphaMateMain";
    private static final int ALPHA_MATE_DARK_BG = Color.parseColor("#09070F");
    private int lastPushedImeDp = -1;
    private int latestSysBottomPx = 0;
    private ViewTreeObserver.OnGlobalLayoutListener keyboardFallbackListener = null;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        // Belt-and-suspenders: AlphaMateApplication already initializes FirebaseApp in Application.onCreate(),
        // and we re-verify here before any Capacitor plugin can execute.
        AlphaMateApplication.ensureFirebaseInitialized(getApplicationContext());
        registerPlugin(KeepScreenOnPlugin.class);
        registerPlugin(BatteryStatusPlugin.class);
        registerPlugin(NativeGoogleAuthPlugin.class);
        registerPlugin(AgoraPartyPlugin.class);
        registerPlugin(SystemInsetsPlugin.class);
        registerPlugin(DeviceSecurityPlugin.class);
        registerPlugin(PartyPictureInPicturePlugin.class);
        registerPlugin(AppStoreUpdatePlugin.class);
        // Append SafePushNotificationsPlugin to initialPlugins so BridgeActivity.load() registers it
        // AFTER capacitor.plugins.json and overrides stock PushNotificationsPlugin with crash-safe Firebase guards.
        this.initialPlugins.add(SafePushNotificationsPlugin.class);
        super.onCreate(savedInstanceState);
        setVolumeControlStream(AudioManager.STREAM_MUSIC);
        configureSafeAreaSystemBars();
        try {
            if (this.bridge != null && this.bridge.getWebView() != null) {
                WebView webView = this.bridge.getWebView();
                WebSettings settings = webView.getSettings();
                settings.setMediaPlaybackRequiresUserGesture(false);
                settings.setCacheMode(WebSettings.LOAD_DEFAULT);
                settings.setDomStorageEnabled(true);
                settings.setDatabaseEnabled(true);
                settings.setLoadsImagesAutomatically(true);
                // CRITICAL MALI GPU FIX:
                // Android WebView is ALREADY hardware-accelerated under LAYER_TYPE_NONE.
                // Forcing View.LAYER_TYPE_HARDWARE allocates a redundant fullscreen HWUI offscreen FBO
                // texture and triggers libhwui.so -> libGLES_mali.so glCopyTexSubImage2D SIGSEGV crashes
                // on ARM Mali GPUs (e.g. Infinix HOT 11 / Mali-G52 on Android 11) during live video loading.
                webView.setLayerType(View.LAYER_TYPE_NONE, null);
                webView.setBackgroundColor(ALPHA_MATE_DARK_BG);
                // Ensure native Android IME (Gboard / Samsung Keyboard Voice Typing, Auto-Correct,
                // Predictions & Urdu/English composition) attaches cleanly to HTML text inputs.
                webView.setFocusable(true);
                webView.setFocusableInTouchMode(true);

                this.bridge.addWebViewListener(new WebViewListener() {
                    @Override
                    public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                        boolean didCrash = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && detail != null && detail.didCrash();
                        Log.e(TAG, "WebView render process gone (didCrash=" + didCrash + "); recovering Activity safely.");
                        if (!isFinishing() && !isDestroyed()) {
                            runOnUiThread(() -> {
                                try {
                                    recreate();
                                } catch (Exception recreateErr) {
                                    Log.e(TAG, "Activity recreate failed after render process exit", recreateErr);
                                }
                            });
                            return true;
                        }
                        return false;
                    }
                });
            }
        } catch (Exception e) {
            Log.w(TAG, "WebView initialization warning: " + e.getMessage());
        }
    }

    @Override
    public void onResume() {
        super.onResume();
        configureSafeAreaSystemBars();
        try {
            if (this.bridge != null && this.bridge.getWebView() != null) {
                WebView webView = this.bridge.getWebView();
                webView.onResume();
                webView.resumeTimers();
            }
        } catch (Exception ignored) {
            // ignore
        }
        dispatchAppLifecycleToWeb("foreground");
    }

    @Override
    public void onPause() {
        super.onPause();
        // CRITICAL: While a Party Room is active, keep JS timers running (resumeTimers()) so WebSocket
        // heartbeats stay alive in background, but NEVER call webView.onResume() inside onPause().
        // Resuming the WebView compositor during onPause causes Chromium/HWUI to draw GL textures onto
        // a pausing/detaching Android window surface (triggering Mali glCopyTexSubImage2D SIGSEGV).
        if (PartyVoiceForegroundService.isRunning()) {
            try {
                if (this.bridge != null && this.bridge.getWebView() != null) {
                    this.bridge.getWebView().resumeTimers();
                }
            } catch (Exception ignored) {
                // ignore
            }
        }
    }

    @Override
    public void onStop() {
        boolean partyRunning = PartyVoiceForegroundService.isRunning();
        dispatchAppLifecycleToWeb("background");
        super.onStop();
        if (partyRunning) {
            try {
                if (this.bridge != null && this.bridge.getWebView() != null) {
                    this.bridge.getWebView().resumeTimers();
                }
            } catch (Exception ignored) {
                // ignore
            }
        }
    }

    private void dispatchAppLifecycleToWeb(String state) {
        try {
            if (this.bridge != null && this.bridge.getWebView() != null) {
                final WebView webView = this.bridge.getWebView();
                final boolean partyActive = PartyVoiceForegroundService.isRunning();
                final String safeState = "foreground".equals(state) ? "foreground" : "background";
                final String js =
                    "(function(){try{window.dispatchEvent(new CustomEvent('alphamate:lifecycle',{detail:{state:'" +
                    safeState +
                    "',partyActive:" +
                    (partyActive ? "true" : "false") +
                    ",ts:" +
                    System.currentTimeMillis() +
                    "}}));}catch(e){}})();";
                webView.post(() -> {
                    try {
                        webView.evaluateJavascript(js, null);
                    } catch (Exception ignored) {
                        // ignore transient WebView lifecycle state
                    }
                });
            }
        } catch (Exception ignored) {
            // ignore
        }
    }

    @Override
    public void onDestroy() {
        try {
            Window window = getWindow();
            if (window != null && keyboardFallbackListener != null) {
                window.getDecorView().getViewTreeObserver().removeOnGlobalLayoutListener(keyboardFallbackListener);
                keyboardFallbackListener = null;
            }
        } catch (Exception ignored) {
            // ignore
        }
        // Only stop Party foreground service if the Activity is genuinely finishing (explicit app close),
        // NEVER during configuration changes or background transitions.
        if (isFinishing() && PartyVoiceForegroundService.isRunning()) {
            try {
                stopService(new android.content.Intent(this, PartyVoiceForegroundService.class));
            } catch (Throwable ignored) {
                // ignore
            }
        }
        super.onDestroy();
    }

    /**
     * When the user presses Home or switches to another app during an active party,
     * enter Android PiP instead of leaving the room's WebView as a normal background task.
     */
    @Override
    public void onUserLeaveHint() {
        super.onUserLeaveHint();
        try {
            if (isFinishing() || isDestroyed()) {
                return;
            }
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O &&
                getPackageManager().hasSystemFeature(android.content.pm.PackageManager.FEATURE_PICTURE_IN_PICTURE)) {
                SharedPreferences prefs = getSharedPreferences("AlphaMatePiP", MODE_PRIVATE);
                if (prefs.getBoolean("enabled", false)) {
                    PictureInPictureParams params = new PictureInPictureParams.Builder()
                        .setAspectRatio(new Rational(9, 16))
                        .build();
                    enterPictureInPictureMode(params);
                }
            }
        } catch (Throwable ignored) {
            // PiP is optional and must never interrupt leaving the app.
        }
    }

    /**
     * Pushes live soft-keyboard height (in CSS px/dp) directly to the WebView CSS variable
     * `--app-keyboard-inset` without resizing the WebView itself. This prevents half-screen blank
     * gaps and keeps top navigation, profile headers, and party room seats completely stable.
     */
    private void dispatchKeyboardInsetToWeb(int imeDp) {
        int clamped = Math.max(0, imeDp);
        if (clamped == lastPushedImeDp) {
            return;
        }
        lastPushedImeDp = clamped;
        SystemInsetsPlugin.updateLatestIme(clamped);

        try {
            if (this.bridge != null && this.bridge.getWebView() != null) {
                final WebView webView = this.bridge.getWebView();
                final String js =
                    "(function(){var r=document.documentElement;if(!r)return;" +
                    "r.style.setProperty('--app-keyboard-inset','" + clamped + "px');" +
                    "r.classList.toggle('am-keyboard-open'," + (clamped > 0 ? "true" : "false") + ");" +
                    "window.dispatchEvent(new CustomEvent('alphamate:keyboard',{detail:{height:" + clamped + ",isOpen:" + (clamped > 0 ? "true" : "false") + "}}));" +
                    "})();";
                webView.post(() -> {
                    try {
                        webView.evaluateJavascript(js, null);
                    } catch (Exception ignored) {
                        // ignore transient WebView lifecycle state
                    }
                });
            }
        } catch (Exception ignored) {
            // ignore
        }
    }

    /**
     * Enforces universal safe-area padding across all Android versions (API 24 through Android 15/16+
     * mandatory edge-to-edge). Pads the root Activity container ONLY by systemBars + displayCutout
     * (NEVER by IME), while publishing live IME height cleanly to `--app-keyboard-inset`.
     */
    private void configureSafeAreaSystemBars() {
        try {
            Window window = getWindow();
            if (window == null) {
                return;
            }

            View decorView = window.getDecorView();
            decorView.setBackgroundColor(ALPHA_MATE_DARK_BG);

            // Allow dark brand chrome to span behind cutouts while our root padding protects all UI
            WindowCompat.setDecorFitsSystemWindows(window, false);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                WindowManager.LayoutParams lp = window.getAttributes();
                lp.layoutInDisplayCutoutMode =
                    WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
                window.setAttributes(lp);
            }

            // Paint dark bars on Android 7–14 where statusBarColor/navigationBarColor are honored
            if (Build.VERSION.SDK_INT < 35) {
                window.setStatusBarColor(ALPHA_MATE_DARK_BG);
                window.setNavigationBarColor(ALPHA_MATE_DARK_BG);
            }

            // Ensure crisp white status & navigation icons against our dark #09070F chrome
            WindowInsetsControllerCompat controller =
                WindowCompat.getInsetsController(window, decorView);
            if (controller != null) {
                controller.setAppearanceLightStatusBars(false);
                controller.setAppearanceLightNavigationBars(false);
            }

            View contentView = findViewById(android.R.id.content);
            if (contentView != null) {
                contentView.setBackgroundColor(ALPHA_MATE_DARK_BG);
                final float density = getResources().getDisplayMetrics().density > 0f
                    ? getResources().getDisplayMetrics().density
                    : 1f;

                ViewCompat.setOnApplyWindowInsetsListener(contentView, (view, windowInsets) -> {
                    Insets sysBars = windowInsets.getInsets(WindowInsetsCompat.Type.systemBars());
                    Insets cutout = windowInsets.getInsets(WindowInsetsCompat.Type.displayCutout());
                    Insets ime = windowInsets.getInsets(WindowInsetsCompat.Type.ime());

                    int topPx = Math.max(sysBars.top, cutout.top);
                    int leftPx = Math.max(sysBars.left, cutout.left);
                    int rightPx = Math.max(sysBars.right, cutout.right);
                    // IMPORTANT: Pad root container ONLY with navigation bar inset, NEVER ime.bottom!
                    int bottomPx = sysBars.bottom;
                    latestSysBottomPx = bottomPx;

                    view.setPadding(leftPx, topPx, rightPx, bottomPx);

                    SystemInsetsPlugin.updateLatestInsets(
                        Math.round(topPx / density),
                        Math.round(bottomPx / density),
                        Math.round(leftPx / density),
                        Math.round(rightPx / density),
                        true
                    );

                    int imeAboveNavPx = Math.max(0, ime.bottom - bottomPx);
                    int imeDp = Math.round(imeAboveNavPx / density);
                    dispatchKeyboardInsetToWeb(imeDp);

                    return WindowInsetsCompat.CONSUMED;
                });

                ViewCompat.requestApplyInsets(contentView);

                // Fallback keyboard height detector for older Android APIs (<30) under adjustNothing
                if (keyboardFallbackListener != null) {
                    decorView.getViewTreeObserver().removeOnGlobalLayoutListener(keyboardFallbackListener);
                }
                keyboardFallbackListener = () -> {
                    try {
                        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                            WindowInsetsCompat rootInsets = ViewCompat.getRootWindowInsets(contentView);
                            if (rootInsets != null) {
                                Insets ime = rootInsets.getInsets(WindowInsetsCompat.Type.ime());
                                int imeAboveNavPx = Math.max(0, ime.bottom - latestSysBottomPx);
                                dispatchKeyboardInsetToWeb(Math.round(imeAboveNavPx / density));
                                return;
                            }
                        }
                        Rect visibleFrame = new Rect();
                        decorView.getWindowVisibleDisplayFrame(visibleFrame);
                        int screenHeight = decorView.getRootView().getHeight();
                        int rawGapPx = screenHeight - visibleFrame.bottom - latestSysBottomPx;
                        int thresholdPx = Math.round(120 * density);
                        int imeDp = rawGapPx > thresholdPx ? Math.round(rawGapPx / density) : 0;
                        dispatchKeyboardInsetToWeb(imeDp);
                    } catch (Exception ignored) {
                        // ignore
                    }
                };
                decorView.getViewTreeObserver().addOnGlobalLayoutListener(keyboardFallbackListener);
            }
        } catch (Exception ignored) {
            // Never crash startup if OEM WindowInsets behavior differs
        }
    }
}

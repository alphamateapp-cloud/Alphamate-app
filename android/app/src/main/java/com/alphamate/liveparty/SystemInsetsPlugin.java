package com.alphamate.liveparty;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.lang.ref.WeakReference;

/**
 * Exposes native Android system-bar, display-cutout, and soft-keyboard (IME) insets to the WebView.
 * Native root padding covers only status/navigation bars; IME height is published as a live inset
 * so only active comment/chat input bars glide above the keyboard without shifting the full UI.
 */
@CapacitorPlugin(name = "SystemInsets")
public class SystemInsetsPlugin extends Plugin {
    private static volatile int latestTopDp = 0;
    private static volatile int latestBottomDp = 0;
    private static volatile int latestLeftDp = 0;
    private static volatile int latestRightDp = 0;
    private static volatile int latestImeDp = 0;
    private static volatile boolean nativePaddingApplied = false;
    private static volatile WeakReference<SystemInsetsPlugin> activeInstance = new WeakReference<>(null);

    @Override
    public void load() {
        super.load();
        activeInstance = new WeakReference<>(this);
    }

    public static void updateLatestInsets(
        int topDp,
        int bottomDp,
        int leftDp,
        int rightDp,
        boolean appliedNatively
    ) {
        latestTopDp = Math.max(0, topDp);
        latestBottomDp = Math.max(0, bottomDp);
        latestLeftDp = Math.max(0, leftDp);
        latestRightDp = Math.max(0, rightDp);
        nativePaddingApplied = appliedNatively;
    }

    public static void updateLatestIme(int imeDp) {
        int clamped = Math.max(0, imeDp);
        if (clamped == latestImeDp) {
            return;
        }
        latestImeDp = clamped;
        SystemInsetsPlugin plugin = activeInstance.get();
        if (plugin != null) {
            JSObject payload = new JSObject();
            payload.put("height", clamped);
            payload.put("isOpen", clamped > 0);
            plugin.notifyListeners("keyboardHeightChange", payload);
        }
    }

    @PluginMethod
    public void getInsets(PluginCall call) {
        JSObject result = new JSObject();
        result.put("top", latestTopDp);
        result.put("bottom", latestBottomDp);
        result.put("left", latestLeftDp);
        result.put("right", latestRightDp);
        result.put("imeHeight", latestImeDp);
        result.put("appliedNatively", nativePaddingApplied);
        call.resolve(result);
    }
}

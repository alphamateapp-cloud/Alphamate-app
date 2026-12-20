package com.alphamate.liveparty;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.util.Log;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * Native Android bridge for:
 * 1. Reading the exact installed APK/Play Store versionName & versionCode from PackageManager.
 * 2. Launching the Google Play Store app directly to Alpha Mate's store listing (with HTTPS fallback).
 */
@CapacitorPlugin(name = "AppStoreUpdate")
public class AppStoreUpdatePlugin extends Plugin {
    private static final String TAG = "AlphaMateStoreUpdate";

    @PluginMethod
    @SuppressWarnings("deprecation")
    public void getInstalledVersion(PluginCall call) {
        try {
            Context ctx = getContext();
            if (ctx == null) {
                call.reject("Android context unavailable");
                return;
            }
            String packageName = ctx.getPackageName();
            PackageManager pm = ctx.getPackageManager();
            PackageInfo info = Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU
                ? pm.getPackageInfo(packageName, PackageManager.PackageInfoFlags.of(0))
                : pm.getPackageInfo(packageName, 0);

            long versionCode = Build.VERSION.SDK_INT >= Build.VERSION_CODES.P
                ? info.getLongVersionCode()
                : info.versionCode;

            JSObject ret = new JSObject();
            ret.put("versionName", info.versionName != null ? info.versionName : "1.5.2");
            ret.put("versionCode", versionCode);
            ret.put("packageName", packageName);
            call.resolve(ret);
        } catch (Exception e) {
            Log.w(TAG, "Unable to read PackageInfo: " + e.getMessage());
            call.reject("Unable to read installed app version", e);
        }
    }

    @PluginMethod
    public void openPlayStore(PluginCall call) {
        Activity activity = getActivity();
        Context ctx = activity != null ? activity : getContext();
        if (ctx == null) {
            call.reject("Android context unavailable");
            return;
        }
        String defaultPkg = ctx.getPackageName();
        String pkg = call.getString("packageName", defaultPkg);
        if (pkg == null || pkg.trim().isEmpty()) {
            pkg = defaultPkg;
        }
        String customUrl = call.getString("url", "");
        String httpsUrl = (customUrl != null && customUrl.startsWith("https://"))
            ? customUrl.trim()
            : ("https://play.google.com/store/apps/details?id=" + pkg);
        String marketUrl = "market://details?id=" + pkg;

        try {
            Intent marketIntent = new Intent(Intent.ACTION_VIEW, Uri.parse(marketUrl));
            marketIntent.setPackage("com.android.vending");
            marketIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            ctx.startActivity(marketIntent);
            JSObject ret = new JSObject();
            ret.put("opened", true);
            ret.put("target", "play_store_app");
            call.resolve(ret);
            return;
        } catch (ActivityNotFoundException ignored) {
            // Fall through to HTTPS browser intent
        } catch (Exception e) {
            Log.w(TAG, "Direct Play Store app intent failed, falling back: " + e.getMessage());
        }

        try {
            Intent webIntent = new Intent(Intent.ACTION_VIEW, Uri.parse(httpsUrl));
            webIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            ctx.startActivity(webIntent);
            JSObject ret = new JSObject();
            ret.put("opened", true);
            ret.put("target", "browser_fallback");
            call.resolve(ret);
        } catch (Exception e) {
            Log.e(TAG, "Failed to open Play Store URL: " + e.getMessage());
            call.reject("Unable to open Google Play Store", e);
        }
    }
}

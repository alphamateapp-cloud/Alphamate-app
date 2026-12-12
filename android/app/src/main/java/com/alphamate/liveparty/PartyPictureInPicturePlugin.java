package com.alphamate.liveparty;

import android.app.Activity;
import android.app.PictureInPictureParams;
import android.os.Build;
import android.util.Rational;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "PartyPictureInPicture")
public class PartyPictureInPicturePlugin extends Plugin {
    @PluginMethod
    public void setEnabled(PluginCall call) {
        boolean enabled = call.getBoolean("enabled", false);
        try {
            android.content.Context ctx = getContext();
            if (ctx != null) {
                ctx.getSharedPreferences("AlphaMatePiP", 0)
                    .edit().putBoolean("enabled", enabled).apply();
            }
        } catch (Throwable ignored) {
        }
        call.resolve();
    }

    @PluginMethod
    public void enter(PluginCall call) {
        Activity activity = getActivity();
        if (activity == null || activity.isFinishing() || activity.isDestroyed()) {
            call.reject("Picture-in-Picture is unavailable right now.");
            return;
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            try {
                PictureInPictureParams params = new PictureInPictureParams.Builder()
                    .setAspectRatio(new Rational(9, 16))
                    .build();
                boolean entered = activity.enterPictureInPictureMode(params);
                if (entered) call.resolve();
                else call.reject("Android could not enter Picture-in-Picture mode.");
            } catch (Throwable error) {
                call.reject("Picture-in-Picture is unavailable on this device.");
            }
        } else {
            call.reject("Picture-in-Picture requires Android 8.0 or later.");
        }
    }
}

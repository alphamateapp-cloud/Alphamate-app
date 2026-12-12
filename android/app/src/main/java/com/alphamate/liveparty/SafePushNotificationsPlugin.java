package com.alphamate.liveparty;

import android.Manifest;
import android.content.Context;
import android.util.Log;
import com.capacitorjs.plugins.pushnotifications.PushNotificationsPlugin;
import com.getcapacitor.JSObject;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.google.firebase.FirebaseApp;
import com.google.firebase.messaging.FirebaseMessaging;

/**
 * Crash-proof subclass of Capacitor's PushNotificationsPlugin.
 *
 * Overrides the stock PushNotifications plugin registration (via MainActivity.initialPlugins)
 * so that:
 * 1. FirebaseApp is guaranteed to be initialized before FirebaseMessaging.getInstance() is called.
 * 2. Any missing/failed Firebase initialization or Play Services error is caught and reported via
 *    registrationError / rejected PluginCall instead of throwing an uncaught IllegalStateException
 *    wrapped in InvocationTargetException -> RuntimeException out of PluginHandle.
 * 3. All stock push notification functionality (FCM tokens, channels, foreground alerts,
 *    MessagingService delivery, and tap actions) is 100% preserved.
 */
@CapacitorPlugin(
    name = "PushNotifications",
    permissions = @Permission(
        strings = { Manifest.permission.POST_NOTIFICATIONS },
        alias = "receive"
    )
)
public class SafePushNotificationsPlugin extends PushNotificationsPlugin {
    private static final String TAG = "SafePushPlugin";

    @Override
    public void load() {
        try {
            AlphaMateApplication.ensureFirebaseInitialized(getContext());
        } catch (Throwable t) {
            Log.w(TAG, "Non-fatal Firebase check during PushNotifications load: " + t.getMessage());
        }
        super.load();
    }

    @PluginMethod
    public void isFirebaseReady(PluginCall call) {
        boolean ready = AlphaMateApplication.isFirebaseReady(getContext());
        JSObject result = new JSObject();
        result.put("ready", ready);
        call.resolve(result);
    }

    @Override
    @PluginMethod
    public void register(PluginCall call) {
        Context ctx = getContext();
        if (!AlphaMateApplication.ensureFirebaseInitialized(ctx)) {
            String message = "FirebaseApp is not initialized on this device; push registration skipped safely.";
            Log.e(TAG, message);
            sendError(message);
            call.reject(message, "FIREBASE_NOT_INITIALIZED");
            return;
        }

        try {
            // Double-check default FirebaseApp instance exists before accessing FirebaseMessaging
            if (ctx == null || FirebaseApp.getApps(ctx.getApplicationContext()).isEmpty()) {
                String message = "Default FirebaseApp unavailable after initialization attempt.";
                Log.e(TAG, message);
                sendError(message);
                call.reject(message, "FIREBASE_NOT_INITIALIZED");
                return;
            }
            FirebaseApp.getInstance();

            FirebaseMessaging messaging = FirebaseMessaging.getInstance();
            messaging.setAutoInitEnabled(true);
            messaging
                .getToken()
                .addOnCompleteListener((task) -> {
                    try {
                        if (!task.isSuccessful()) {
                            Exception ex = task.getException();
                            String errMsg = (ex != null && ex.getLocalizedMessage() != null)
                                ? ex.getLocalizedMessage()
                                : "Unable to retrieve FCM registration token.";
                            Log.w(TAG, "FCM token retrieval failed: " + errMsg);
                            sendError(errMsg);
                            return;
                        }
                        String token = task.getResult();
                        if (token != null && !token.isEmpty()) {
                            sendToken(token);
                        } else {
                            sendError("Received empty FCM registration token.");
                        }
                    } catch (Throwable callbackErr) {
                        Log.e(TAG, "Non-fatal error in FCM token listener: " + callbackErr.getMessage(), callbackErr);
                        sendError("FCM token callback failed safely.");
                    }
                });
            call.resolve();
        } catch (Throwable t) {
            String errMsg = "Push notification registration failed safely: " + t.getMessage();
            Log.e(TAG, errMsg, t);
            try {
                sendError(errMsg);
            } catch (Throwable ignored) {
                // ignore
            }
            call.reject(errMsg, "FIREBASE_PUSH_REGISTER_FAILED");
        }
    }

    @Override
    @PluginMethod
    public void unregister(PluginCall call) {
        Context ctx = getContext();
        if (!AlphaMateApplication.ensureFirebaseInitialized(ctx)) {
            call.resolve();
            return;
        }
        try {
            FirebaseMessaging messaging = FirebaseMessaging.getInstance();
            messaging.setAutoInitEnabled(false);
            messaging.deleteToken();
            call.resolve();
        } catch (Throwable t) {
            Log.w(TAG, "Non-fatal error during push unregister: " + t.getMessage(), t);
            call.resolve();
        }
    }
}

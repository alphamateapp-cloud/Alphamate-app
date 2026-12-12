package com.alphamate.liveparty;

import android.app.Application;
import android.content.Context;
import android.util.Log;
import androidx.annotation.Nullable;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import java.util.List;

/**
 * Custom Application entry point ensuring FirebaseApp is deterministically initialized
 * before any Activity, Service, FirebaseMessagingService, or Capacitor plugin executes.
 *
 * Prevents Play Console crash:
 *   IllegalStateException: Default FirebaseApp is not initialized in this process
 *   at com.google.firebase.FirebaseApp.getInstance
 *   at com.google.firebase.messaging.FirebaseMessaging.getInstance
 *   at com.capacitorjs.plugins.pushnotifications.PushNotificationsPlugin.register
 */
public class AlphaMateApplication extends Application {
    private static final String TAG = "AlphaMateApp";
    private static final Object FIREBASE_INIT_LOCK = new Object();
    private static volatile boolean firebaseReady = false;

    @Override
    public void onCreate() {
        super.onCreate();
        boolean initialized = ensureFirebaseInitialized(this);
        Log.i(TAG, "Application.onCreate Firebase initialized=" + initialized);
    }

    /**
     * Thread-safe, idempotent FirebaseApp initialization helper.
     * Never throws; returns true only when a default FirebaseApp instance is confirmed ready.
     */
    public static boolean ensureFirebaseInitialized(@Nullable Context context) {
        if (context == null) {
            return false;
        }
        Context appContext = context.getApplicationContext();
        if (appContext == null) {
            appContext = context;
        }

        synchronized (FIREBASE_INIT_LOCK) {
            try {
                List<FirebaseApp> existing = FirebaseApp.getApps(appContext);
                if (existing != null && !existing.isEmpty()) {
                    // Confirm default instance resolves cleanly
                    FirebaseApp.getInstance();
                    firebaseReady = true;
                    return true;
                }

                // Attempt standard resource-based initialization from google-services.json
                FirebaseApp initialized = FirebaseApp.initializeApp(appContext);
                if (initialized != null) {
                    firebaseReady = true;
                    Log.i(TAG, "FirebaseApp initialized via default resources.");
                    return true;
                }

                // Fallback: build explicit FirebaseOptions from generated string resources
                // (protects OEM devices where FirebaseInitProvider was delayed or skipped)
                FirebaseOptions options = FirebaseOptions.fromResource(appContext);
                if (options != null) {
                    FirebaseApp explicit = FirebaseApp.initializeApp(appContext, options);
                    if (explicit != null) {
                        firebaseReady = true;
                        Log.i(TAG, "FirebaseApp initialized via explicit FirebaseOptions.fromResource.");
                        return true;
                    }
                }

                Log.e(
                    TAG,
                    "FirebaseApp.initializeApp returned null. Verify google-services.json and com.google.gms.google-services plugin."
                );
                firebaseReady = false;
                return false;
            } catch (Throwable t) {
                Log.e(TAG, "FirebaseApp initialization failed safely (non-fatal): " + t.getMessage(), t);
                firebaseReady = false;
                return false;
            }
        }
    }

    public static boolean isFirebaseReady(@Nullable Context context) {
        if (firebaseReady && context != null) {
            try {
                if (!FirebaseApp.getApps(context.getApplicationContext()).isEmpty()) {
                    FirebaseApp.getInstance();
                    return true;
                }
            } catch (Throwable ignored) {
                firebaseReady = false;
            }
        }
        return ensureFirebaseInitialized(context);
    }
}

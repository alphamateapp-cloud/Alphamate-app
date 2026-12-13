package com.alphamate.liveparty;

import android.app.Application;
import android.content.Context;
import android.content.SharedPreferences;
import android.os.Build;
import android.util.Log;
import androidx.annotation.Nullable;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import java.io.PrintWriter;
import java.io.StringWriter;
import java.util.List;

/**
 * Custom Application entry point ensuring FirebaseApp is deterministically initialized
 * before any Activity, Service, FirebaseMessagingService, or Capacitor plugin executes.
 *
 * Also installs a non-swallowing pass-through UncaughtExceptionHandler that persists the
 * exact stack trace for post-crash diagnostics before delegating to Android's default handler.
 */
public class AlphaMateApplication extends Application {
    private static final String TAG = "AlphaMateApp";
    private static final String CRASH_TAG = "AlphaMateCrash";
    private static final String CRASH_PREFS = "alphamate_crash_diag";
    private static final String KEY_CRASH_TIMESTAMP = "last_crash_ts";
    private static final String KEY_CRASH_THREAD = "last_crash_thread";
    private static final String KEY_CRASH_CLASS = "last_crash_class";
    private static final String KEY_CRASH_MESSAGE = "last_crash_message";
    private static final String KEY_CRASH_STACK = "last_crash_stack";
    private static final String KEY_CRASH_DEVICE = "last_crash_device";
    private static final Object FIREBASE_INIT_LOCK = new Object();
    private static volatile boolean firebaseReady = false;

    @Override
    public void onCreate() {
        super.onCreate();
        installCrashDiagnosticRecorder();
        boolean initialized = ensureFirebaseInitialized(this);
        Log.i(TAG, "Application.onCreate Firebase initialized=" + initialized);
    }

    /**
     * Records uncaught JVM exception details synchronously before delegating straight to
     * Android's original default handler. Never suppresses or hides fatal crashes.
     */
    private void installCrashDiagnosticRecorder() {
        try {
            final Context appCtx = getApplicationContext() != null ? getApplicationContext() : this;
            final Thread.UncaughtExceptionHandler previousHandler = Thread.getDefaultUncaughtExceptionHandler();
            Thread.setDefaultUncaughtExceptionHandler((thread, throwable) -> {
                try {
                    StringWriter sw = new StringWriter();
                    PrintWriter pw = new PrintWriter(sw);
                    if (throwable != null) {
                        throwable.printStackTrace(pw);
                    }
                    pw.flush();
                    String fullStack = sw.toString();
                    if (fullStack.length() > 8192) {
                        fullStack = fullStack.substring(0, 8192);
                    }
                    String threadName = thread != null ? thread.getName() : "unknown";
                    String excClass = throwable != null ? throwable.getClass().getName() : "unknown";
                    String excMsg = throwable != null && throwable.getMessage() != null ? throwable.getMessage() : "";
                    String deviceInfo = Build.MANUFACTURER + " " + Build.MODEL + " (API " + Build.VERSION.SDK_INT + ")";

                    Log.e(
                        CRASH_TAG,
                        "UNCAUGHT EXCEPTION on thread=" + threadName + " device=" + deviceInfo + " " + excClass + ": " + excMsg,
                        throwable
                    );

                    SharedPreferences prefs = appCtx.getSharedPreferences(CRASH_PREFS, MODE_PRIVATE);
                    prefs.edit()
                        .putLong(KEY_CRASH_TIMESTAMP, System.currentTimeMillis())
                        .putString(KEY_CRASH_THREAD, threadName)
                        .putString(KEY_CRASH_CLASS, excClass)
                        .putString(KEY_CRASH_MESSAGE, excMsg)
                        .putString(KEY_CRASH_STACK, fullStack)
                        .putString(KEY_CRASH_DEVICE, deviceInfo)
                        .commit();
                } catch (Throwable ignored) {
                    // Recording must never prevent the default crash handler from running.
                }

                if (previousHandler != null) {
                    previousHandler.uncaughtException(thread, throwable);
                } else {
                    android.os.Process.killProcess(android.os.Process.myPid());
                    System.exit(10);
                }
            });
        } catch (Throwable t) {
            Log.w(TAG, "Unable to attach crash diagnostic recorder: " + t.getMessage());
        }
    }

    @Nullable
    public static SharedPreferences getCrashDiagnosticPrefs(@Nullable Context context) {
        if (context == null) return null;
        Context appCtx = context.getApplicationContext() != null ? context.getApplicationContext() : context;
        return appCtx.getSharedPreferences(CRASH_PREFS, MODE_PRIVATE);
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

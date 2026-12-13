package com.alphamate.liveparty;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ServiceInfo;
import android.net.wifi.WifiManager;
import android.os.Build;
import android.os.IBinder;
import android.os.PowerManager;
import android.util.Log;
import androidx.annotation.Nullable;
import androidx.core.app.NotificationCompat;
import androidx.core.content.ContextCompat;

/**
 * Dedicated Android Foreground Service for Alpha Mate Party Rooms.
 * Keeps Agora RTC audio capture/playback, CPU wakefulness, and WebSocket room presence alive
 * when the user minimizes the app, switches to another app, or locks the screen.
 *
 * Android 14–16 (targetSdk 36) compliant:
 * - Always returns START_NOT_STICKY so the OS never restarts a mic/media FGS from background.
 * - Strictly honors startForegroundService() contract: whenever EXTRA_STARTED_AS_FOREGROUND is
 *   true, startForeground() is ALWAYS called on every delivery before returning or stopping,
 *   preventing RemoteServiceException$ForegroundServiceDidNotStartInTimeException.
 * - Uses FOREGROUND_SERVICE_TYPE_MICROPHONE | FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK when
 *   hosting/speaking with RECORD_AUDIO granted, automatically falling back to MEDIA_PLAYBACK
 *   if microphone elevation is restricted.
 */
public class PartyVoiceForegroundService extends Service {
    private static final String TAG = "PartyVoiceFGS";
    public static final String CHANNEL_ID = "alphamate_party_voice";
    public static final int NOTIFICATION_ID = 4108;

    public static final String ACTION_START = "com.alphamate.liveparty.action.PARTY_VOICE_START";
    public static final String ACTION_UPDATE = "com.alphamate.liveparty.action.PARTY_VOICE_UPDATE";
    public static final String ACTION_STOP = "com.alphamate.liveparty.action.PARTY_VOICE_STOP";

    public static final String EXTRA_ROOM_TITLE = "roomTitle";
    public static final String EXTRA_IS_HOST = "isHost";
    public static final String EXTRA_HAS_MIC = "hasMic";
    public static final String EXTRA_IS_MUTED = "isMuted";
    public static final String EXTRA_STARTED_AS_FOREGROUND = "startedAsForeground";

    private static volatile boolean running = false;
    private static volatile boolean runningWithMicType = false;
    private static volatile String activeRoomTitle = "Alpha Mate Party Room";
    private static volatile boolean activeIsHost = false;
    private static volatile boolean activeHasMic = false;
    private static volatile boolean activeIsMuted = true;

    private PowerManager.WakeLock wakeLock = null;
    private WifiManager.WifiLock wifiLock = null;

    public static boolean isRunning() {
        return running;
    }

    public static boolean isRunningWithMicType() {
        return running && runningWithMicType;
    }

    @Override
    public void onCreate() {
        super.onCreate();
        try {
            ensureNotificationChannel();
        } catch (Throwable t) {
            Log.w(TAG, "Non-fatal onCreate notification channel warning: " + t.getMessage());
        }
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        try {
            // Never resurrect a foreground service from a null OS restart intent on Android 12–16.
            if (intent == null) {
                running = false;
                runningWithMicType = false;
                releaseKeepAliveLocks();
                stopForegroundSafely();
                stopSelf();
                return START_NOT_STICKY;
            }

            String action = intent.getAction();
            if (action == null || action.isEmpty()) {
                action = ACTION_START;
            }
            boolean mustStartForeground = intent.getBooleanExtra(EXTRA_STARTED_AS_FOREGROUND, false);

            if (ACTION_STOP.equals(action)) {
                if (mustStartForeground && !running) {
                    ensureNotificationChannel();
                    startMinimalForegroundFallback();
                }
                running = false;
                runningWithMicType = false;
                releaseKeepAliveLocks();
                stopForegroundSafely();
                stopSelf();
                return START_NOT_STICKY;
            }

            String title = intent.getStringExtra(EXTRA_ROOM_TITLE);
            if (title != null && !title.trim().isEmpty()) {
                activeRoomTitle = title.trim();
            }
            if (intent.hasExtra(EXTRA_IS_HOST)) {
                activeIsHost = intent.getBooleanExtra(EXTRA_IS_HOST, activeIsHost);
            }
            if (intent.hasExtra(EXTRA_HAS_MIC)) {
                activeHasMic = intent.getBooleanExtra(EXTRA_HAS_MIC, activeHasMic);
            }
            if (intent.hasExtra(EXTRA_IS_MUTED)) {
                activeIsMuted = intent.getBooleanExtra(EXTRA_IS_MUTED, activeIsMuted);
            }

            ensureNotificationChannel();
            Notification notification = buildNotification();

            // Fast-path notification refresh ONLY when NOT started via startForegroundService()
            // and we do not need to elevate foreground service type to microphone.
            boolean needsMicElevation = activeHasMic && hasMicrophonePermission() && !runningWithMicType;
            if (!mustStartForeground && running && ACTION_UPDATE.equals(action) && !needsMicElevation) {
                try {
                    NotificationManager manager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                    if (manager != null) {
                        manager.notify(NOTIFICATION_ID, notification);
                        acquireKeepAliveLocks();
                        return START_NOT_STICKY;
                    }
                } catch (Throwable ignored) {
                }
            }

            boolean started = startForegroundWithSafeType(notification);
            if (!started) {
                started = startMinimalForegroundFallback();
            }

            if (started) {
                running = true;
                acquireKeepAliveLocks();
                return START_NOT_STICKY;
            }

            // If the service was ALREADY running in foreground (e.g. MEDIA_PLAYBACK) and an
            // ACTION_UPDATE mic elevation was temporarily rejected by Android, keep the existing
            // foreground service alive and update its notification instead of calling stopSelf().
            if (!mustStartForeground && running) {
                try {
                    NotificationManager manager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                    if (manager != null) {
                        manager.notify(NOTIFICATION_ID, notification);
                    }
                } catch (Throwable ignored) {
                }
                acquireKeepAliveLocks();
                return START_NOT_STICKY;
            }

            running = false;
            runningWithMicType = false;
            releaseKeepAliveLocks();
            stopSelf();
            return START_NOT_STICKY;
        } catch (Throwable t) {
            Log.e(TAG, "Non-fatal error in PartyVoiceForegroundService.onStartCommand: " + t.getMessage(), t);
            running = false;
            runningWithMicType = false;
            releaseKeepAliveLocks();
            try {
                stopForegroundSafely();
                stopSelf();
            } catch (Throwable ignored) {
            }
            return START_NOT_STICKY;
        }
    }

    private boolean hasMicrophonePermission() {
        try {
            return ContextCompat.checkSelfPermission(this, Manifest.permission.RECORD_AUDIO)
                == PackageManager.PERMISSION_GRANTED;
        } catch (Throwable ignored) {
            return false;
        }
    }

    private boolean startMinimalForegroundFallback() {
        try {
            Notification minimal = new NotificationCompat.Builder(this, CHANNEL_ID)
                .setContentTitle("Alpha Mate")
                .setContentText("Party Room audio active")
                .setSmallIcon(R.drawable.ic_stat_party_voice)
                .setOngoing(true)
                .setSilent(true)
                .setCategory(NotificationCompat.CATEGORY_SERVICE)
                .build();
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                startForeground(NOTIFICATION_ID, minimal, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
            } else {
                startForeground(NOTIFICATION_ID, minimal);
            }
            runningWithMicType = false;
            return true;
        } catch (Throwable t) {
            Log.w(TAG, "Minimal foreground fallback blocked by OS: " + t.getMessage());
            return false;
        }
    }

    private boolean startForegroundWithSafeType(Notification notification) {
        boolean includeMic = activeHasMic && hasMicrophonePermission();

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.UPSIDE_DOWN_CAKE) {
            int primaryType = includeMic
                ? (ServiceInfo.FOREGROUND_SERVICE_TYPE_MICROPHONE | ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK)
                : ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK;
            try {
                startForeground(NOTIFICATION_ID, notification, primaryType);
                runningWithMicType = includeMic;
                return true;
            } catch (Throwable micEx) {
                Log.w(TAG, "Primary FGS type (" + primaryType + ") rejected; falling back to mediaPlayback: " + micEx.getMessage());
                try {
                    startForeground(
                        NOTIFICATION_ID,
                        notification,
                        ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK
                    );
                    runningWithMicType = false;
                    return true;
                } catch (Throwable mediaEx) {
                    Log.w(TAG, "MediaPlayback FGS fallback rejected: " + mediaEx.getMessage());
                    return false;
                }
            }
        }

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            int serviceType = includeMic
                ? (ServiceInfo.FOREGROUND_SERVICE_TYPE_MICROPHONE | ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK)
                : ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK;
            try {
                startForeground(NOTIFICATION_ID, notification, serviceType);
                runningWithMicType = includeMic;
                return true;
            } catch (Throwable fallbackEx) {
                try {
                    startForeground(NOTIFICATION_ID, notification);
                    runningWithMicType = false;
                    return true;
                } catch (Throwable ignored) {
                    return false;
                }
            }
        }

        try {
            startForeground(NOTIFICATION_ID, notification);
            runningWithMicType = includeMic;
            return true;
        } catch (Throwable ignored) {
            return false;
        }
    }

    private void acquireKeepAliveLocks() {
        try {
            if (wakeLock == null) {
                PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
                if (pm != null) {
                    wakeLock = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "AlphaMate:PartyVoiceWakeLock");
                    wakeLock.setReferenceCounted(false);
                }
            }
            if (wakeLock != null && !wakeLock.isHeld()) {
                wakeLock.acquire(4L * 60L * 60L * 1000L);
            }
        } catch (Throwable ignored) {
        }

        try {
            if (wifiLock == null) {
                WifiManager wm = (WifiManager) getApplicationContext().getSystemService(Context.WIFI_SERVICE);
                if (wm != null) {
                    int mode = Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q
                        ? WifiManager.WIFI_MODE_FULL_LOW_LATENCY
                        : WifiManager.WIFI_MODE_FULL_HIGH_PERF;
                    wifiLock = wm.createWifiLock(mode, "AlphaMate:PartyVoiceWifiLock");
                    wifiLock.setReferenceCounted(false);
                }
            }
            if (wifiLock != null && !wifiLock.isHeld()) {
                wifiLock.acquire();
            }
        } catch (Throwable ignored) {
        }
    }

    private void releaseKeepAliveLocks() {
        try {
            if (wakeLock != null && wakeLock.isHeld()) {
                wakeLock.release();
            }
        } catch (Throwable ignored) {
        }
        try {
            if (wifiLock != null && wifiLock.isHeld()) {
                wifiLock.release();
            }
        } catch (Throwable ignored) {
        }
    }

    @Override
    public void onTaskRemoved(Intent rootIntent) {
        try {
            running = false;
            runningWithMicType = false;
            releaseKeepAliveLocks();
            stopForegroundSafely();
            stopSelf();
        } catch (Throwable ignored) {
        }
        super.onTaskRemoved(rootIntent);
    }

    @Override
    public void onDestroy() {
        try {
            running = false;
            runningWithMicType = false;
            releaseKeepAliveLocks();
            stopForegroundSafely();
        } catch (Throwable ignored) {
        }
        super.onDestroy();
    }

    @Nullable
    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    private void stopForegroundSafely() {
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
                stopForeground(STOP_FOREGROUND_REMOVE);
            } else {
                stopForeground(true);
            }
        } catch (Throwable ignored) {
        }
    }

    private void ensureNotificationChannel() {
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                NotificationManager manager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                if (manager != null && manager.getNotificationChannel(CHANNEL_ID) == null) {
                    NotificationChannel channel = new NotificationChannel(
                        CHANNEL_ID,
                        "Party Room Audio",
                        NotificationManager.IMPORTANCE_LOW
                    );
                    channel.setDescription("Keeps your Alpha Mate Party Room voice and connection active in the background.");
                    channel.setShowBadge(false);
                    channel.setSound(null, null);
                    channel.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
                    manager.createNotificationChannel(channel);
                }
            }
        } catch (Throwable ignored) {
        }
    }

    private Notification buildNotification() {
        Intent launchIntent = new Intent(this, MainActivity.class);
        launchIntent.setAction(Intent.ACTION_MAIN);
        launchIntent.addCategory(Intent.CATEGORY_LAUNCHER);
        launchIntent.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_REORDER_TO_FRONT);
        int pendingFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            pendingFlags |= PendingIntent.FLAG_IMMUTABLE;
        }
        PendingIntent contentIntent = PendingIntent.getActivity(this, 0, launchIntent, pendingFlags);

        String title = (activeRoomTitle != null && !activeRoomTitle.trim().isEmpty())
            ? "Alpha Mate • " + activeRoomTitle.trim()
            : "Alpha Mate Party Room";

        String statusText;
        if (activeIsHost) {
            statusText = activeIsMuted
                ? "Hosting Party Room • Mic muted • Tap to return"
                : "Hosting Party Room • Mic live • Tap to return";
        } else if (activeHasMic) {
            statusText = activeIsMuted
                ? "Seated in Party Room • Mic muted • Tap to return"
                : "Seated in Party Room • Mic live • Tap to return";
        } else {
            statusText = "Listening in Party Room • Tap to return";
        }

        return new NotificationCompat.Builder(this, CHANNEL_ID)
            .setContentTitle(title)
            .setContentText(statusText)
            .setSmallIcon(R.drawable.ic_stat_party_voice)
            .setOngoing(true)
            .setSilent(true)
            .setOnlyAlertOnce(true)
            .setPriority(NotificationCompat.PRIORITY_LOW)
            .setCategory(NotificationCompat.CATEGORY_SERVICE)
            .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
            .setForegroundServiceBehavior(NotificationCompat.FOREGROUND_SERVICE_IMMEDIATE)
            .setContentIntent(contentIntent)
            .build();
    }
}

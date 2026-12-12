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
import androidx.annotation.Nullable;
import androidx.core.app.NotificationCompat;
import androidx.core.content.ContextCompat;

/**
 * Dedicated Android Foreground Service for Alpha Mate Party Rooms.
 * Keeps Agora RTC audio capture/playback, CPU wakefulness, and WebSocket room presence alive
 * when the user minimizes the app, switches to another app, or locks the screen.
 *
 * Android 14–16 (targetSdk 36) compliant:
 * - Uses FOREGROUND_SERVICE_TYPE_MICROPHONE | FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK when
 *   the user is hosting/speaking AND RECORD_AUDIO permission is granted.
 * - Automatically uses FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK for audience listeners or when
 *   mic permission is not granted, preventing SecurityException crashes.
 * - Never claims camera foreground service type.
 */
public class PartyVoiceForegroundService extends Service {
    public static final String CHANNEL_ID = "alphamate_party_voice";
    public static final int NOTIFICATION_ID = 4108;

    public static final String ACTION_START = "com.alphamate.liveparty.action.PARTY_VOICE_START";
    public static final String ACTION_UPDATE = "com.alphamate.liveparty.action.PARTY_VOICE_UPDATE";
    public static final String ACTION_STOP = "com.alphamate.liveparty.action.PARTY_VOICE_STOP";

    public static final String EXTRA_ROOM_TITLE = "roomTitle";
    public static final String EXTRA_IS_HOST = "isHost";
    public static final String EXTRA_HAS_MIC = "hasMic";
    public static final String EXTRA_IS_MUTED = "isMuted";

    private static volatile boolean running = false;
    private static volatile String activeRoomTitle = "Alpha Mate Party Room";
    private static volatile boolean activeIsHost = false;
    private static volatile boolean activeHasMic = false;
    private static volatile boolean activeIsMuted = true;

    private PowerManager.WakeLock wakeLock = null;
    private WifiManager.WifiLock wifiLock = null;

    public static boolean isRunning() {
        return running;
    }

    @Override
    public void onCreate() {
        super.onCreate();
        ensureNotificationChannel();
        acquireKeepAliveLocks();
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        String action = intent != null ? intent.getAction() : ACTION_START;
        if (ACTION_STOP.equals(action)) {
            running = false;
            releaseKeepAliveLocks();
            stopForegroundSafely();
            stopSelf();
            return START_NOT_STICKY;
        }

        if (intent != null) {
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
        }

        ensureNotificationChannel();
        acquireKeepAliveLocks();

        Notification notification = buildNotification();

        // If already running in foreground and this is a metadata update that doesn't need to elevate to mic,
        // update the existing notification directly via NotificationManager to avoid Android 14-16 re-promotion issues.
        boolean needsMicElevation = activeHasMic && hasMicrophonePermission() && !runningWithMicType;
        if (running && ACTION_UPDATE.equals(action) && !needsMicElevation) {
            try {
                NotificationManager manager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                if (manager != null) {
                    manager.notify(NOTIFICATION_ID, notification);
                    return START_STICKY;
                }
            } catch (Throwable ignored) {
            }
        }

        boolean started = startForegroundWithSafeType(notification);
        if (started) {
            running = true;
            return START_STICKY;
        }

        // Last-resort minimal foreground notification so Android never throws
        // RemoteServiceException("Context.startForegroundService() did not then call Service.startForeground()").
        try {
            Notification minimal = new NotificationCompat.Builder(this, CHANNEL_ID)
                .setContentTitle("Alpha Mate")
                .setContentText("Party Room audio active")
                .setSmallIcon(R.drawable.ic_stat_party_voice)
                .setOngoing(true)
                .setSilent(true)
                .build();
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                startForeground(NOTIFICATION_ID, minimal, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
            } else {
                startForeground(NOTIFICATION_ID, minimal);
            }
            running = true;
            runningWithMicType = false;
            return START_STICKY;
        } catch (Throwable ignored) {
        }

        // If OS blocks starting foreground service completely, clean up gracefully without crashing.
        running = false;
        runningWithMicType = false;
        releaseKeepAliveLocks();
        stopSelf();
        return START_NOT_STICKY;
    }

    private static volatile boolean runningWithMicType = false;

    private boolean hasMicrophonePermission() {
        return ContextCompat.checkSelfPermission(this, Manifest.permission.RECORD_AUDIO)
            == PackageManager.PERMISSION_GRANTED;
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
                // On Android 14–16, if microphone type is restricted (e.g. OS permission revoked or background start),
                // gracefully fall back to mediaPlayback so ongoing Party Room audio reception stays alive.
                try {
                    startForeground(
                        NOTIFICATION_ID,
                        notification,
                        ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK
                    );
                    runningWithMicType = false;
                    return true;
                } catch (Throwable ignored) {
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
                // 4-hour safety cap; refreshed on room updates and released immediately on room leave.
                wakeLock.acquire(4L * 60L * 60L * 1000L);
            }
        } catch (Exception ignored) {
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
        } catch (Exception ignored) {
        }
    }

    private void releaseKeepAliveLocks() {
        try {
            if (wakeLock != null && wakeLock.isHeld()) {
                wakeLock.release();
            }
        } catch (Exception ignored) {
        }
        try {
            if (wifiLock != null && wifiLock.isHeld()) {
                wifiLock.release();
            }
        } catch (Exception ignored) {
        }
    }

    @Override
    public void onTaskRemoved(Intent rootIntent) {
        // Only fires when the user explicitly swipes Alpha Mate away from Android Recents.
        // Normal Home press or app switch does NOT invoke onTaskRemoved.
        running = false;
        releaseKeepAliveLocks();
        stopForegroundSafely();
        stopSelf();
        super.onTaskRemoved(rootIntent);
    }

    @Override
    public void onDestroy() {
        running = false;
        releaseKeepAliveLocks();
        stopForegroundSafely();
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
        } catch (Exception ignored) {
        }
    }

    private void ensureNotificationChannel() {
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

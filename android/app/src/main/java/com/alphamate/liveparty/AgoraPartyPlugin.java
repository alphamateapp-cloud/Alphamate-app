package com.alphamate.liveparty;

import android.Manifest;
import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.media.AudioAttributes;
import android.media.AudioDeviceInfo;
import android.media.AudioFocusRequest;
import android.media.AudioManager;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.content.ContextCompat;
import androidx.lifecycle.Lifecycle;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import io.agora.rtc2.ChannelMediaOptions;
import io.agora.rtc2.Constants;
import io.agora.rtc2.IRtcEngineEventHandler;
import io.agora.rtc2.IRtcEngineEventHandler.AudioVolumeInfo;
import io.agora.rtc2.RtcEngine;
import io.agora.rtc2.RtcEngineConfig;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicBoolean;

@CapacitorPlugin(
    name = "AgoraParty",
    permissions = {
        @Permission(alias = "microphone", strings = { Manifest.permission.RECORD_AUDIO }),
        @Permission(alias = "bluetooth", strings = { Manifest.permission.BLUETOOTH_CONNECT })
    }
)
public class AgoraPartyPlugin extends Plugin {
    private static final String TAG = "AgoraPartyPlugin";
    private static final Object ENGINE_LOCK = new Object();

    /**
     * Single serialized native worker thread for ALL Agora RtcEngine operations
     * (create, joinChannel, setClientRole, updateChannelMediaOptions, renewToken,
     * mute, audio routing, leaveChannel, and RtcEngine.destroy).
     *
     * Prevents:
     * 1. Blocking Android Main UI Thread inside @PermissionCallback (ANR/crash during permission resume)
     * 2. Multi-thread C++ race conditions between RtcEngine API calls and RtcEngine.destroy()
     */
    private static final ExecutorService AGORA_ENGINE_EXECUTOR = Executors.newSingleThreadExecutor(r -> {
        Thread t = new Thread(r, "AlphaMate-AgoraEngine");
        t.setDaemon(true);
        return t;
    });

    private static RtcEngine sharedEngine = null;
    private static String sharedAppId = null;
    private static IRtcEngineEventHandler attachedHandler = null;

    private final Object engineLock = ENGINE_LOCK;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private RtcEngine engine;
    private volatile String currentChannel = null;
    private volatile int localUid = 0;
    private volatile boolean isPublishing = false;
    private volatile boolean userMuted = true;
    private volatile boolean mutedForAudioFocus = false;
    private volatile boolean desiredSpeakerphone = true;
    private volatile int lastMeasuredRttMs = -1;
    private volatile int activeAudioProfile = Constants.AUDIO_PROFILE_DEFAULT;
    private volatile long lastAudioProfileSwitchAtMs = 0L;
    private volatile int consecutivePoorNetworkTicks = 0;
    private volatile int consecutiveGoodNetworkTicks = 0;
    private volatile String activeRoomTitle = "Alpha Mate Party Room";
    private volatile boolean activeIsHost = false;
    private volatile boolean pendingForegroundServiceStart = false;
    private final AtomicBoolean joining = new AtomicBoolean(false);
    private final AtomicBoolean permissionRequestInFlight = new AtomicBoolean(false);

    private AudioFocusRequest audioFocusRequest = null;

    private void safeNotify(String eventName, JSObject data) {
        try {
            if (getBridge() != null) {
                notifyListeners(eventName, data);
            }
        } catch (Throwable t) {
            Log.w(TAG, "Non-fatal notifyListeners(" + eventName + ") error: " + t.getMessage());
        }
    }

    private void scheduleApplyOptimalAudioRoute() {
        AGORA_ENGINE_EXECUTOR.execute(() -> {
            RtcEngine currentEngine;
            synchronized (engineLock) {
                currentEngine = engine;
            }
            if (currentEngine != null) {
                applyOptimalAudioRoute(currentEngine);
            }
        });
    }

    private final AudioManager.OnAudioFocusChangeListener focusChangeListener = focusChange -> {
        try {
            AudioManager am = getAudioManager();
            boolean isPhoneCallActive = false;
            if (am != null) {
                try {
                    int mode = am.getMode();
                    isPhoneCallActive =
                        mode == AudioManager.MODE_IN_CALL ||
                        mode == AudioManager.MODE_RINGTONE;
                } catch (Throwable ignored) {}
            }

            if (focusChange == AudioManager.AUDIOFOCUS_LOSS_TRANSIENT) {
                final boolean phoneCall = isPhoneCallActive;
                if (phoneCall) {
                    mutedForAudioFocus = true;
                    AGORA_ENGINE_EXECUTOR.execute(() -> {
                        RtcEngine currentEngine;
                        synchronized (engineLock) {
                            currentEngine = engine;
                        }
                        if (currentEngine != null && isPublishing && !userMuted) {
                            try {
                                currentEngine.muteLocalAudioStream(true);
                            } catch (Throwable ignored) {}
                        }
                    });
                }
                JSObject data = new JSObject();
                data.put("focused", !phoneCall);
                data.put("reason", phoneCall ? "phone_call" : "transient_ignored");
                safeNotify("audioFocusChanged", data);
            } else if (focusChange == AudioManager.AUDIOFOCUS_LOSS_TRANSIENT_CAN_DUCK) {
                JSObject data = new JSObject();
                data.put("focused", true);
                data.put("reason", "duck_ignored");
                safeNotify("audioFocusChanged", data);
            } else if (focusChange == AudioManager.AUDIOFOCUS_LOSS) {
                final boolean phoneCall = isPhoneCallActive;
                if (phoneCall) {
                    mutedForAudioFocus = true;
                    AGORA_ENGINE_EXECUTOR.execute(() -> {
                        RtcEngine currentEngine;
                        synchronized (engineLock) {
                            currentEngine = engine;
                        }
                        if (currentEngine != null && isPublishing && !userMuted) {
                            try {
                                currentEngine.muteLocalAudioStream(true);
                            } catch (Throwable ignored) {}
                        }
                    });
                } else {
                    mutedForAudioFocus = false;
                    AGORA_ENGINE_EXECUTOR.execute(() -> {
                        RtcEngine currentEngine;
                        synchronized (engineLock) {
                            currentEngine = engine;
                        }
                        if (currentEngine != null) {
                            try {
                                if (isPublishing && !userMuted) {
                                    currentEngine.muteLocalAudioStream(false);
                                }
                                applyOptimalAudioRoute(currentEngine);
                            } catch (Throwable ignored) {}
                        }
                    });
                }
                JSObject data = new JSObject();
                data.put("focused", !phoneCall);
                data.put("reason", phoneCall ? "phone_call" : "in_app_preserved");
                safeNotify("audioFocusChanged", data);
            } else if (focusChange == AudioManager.AUDIOFOCUS_GAIN) {
                final boolean wasInterrupted = mutedForAudioFocus;
                mutedForAudioFocus = false;
                AGORA_ENGINE_EXECUTOR.execute(() -> {
                    RtcEngine currentEngine;
                    synchronized (engineLock) {
                        currentEngine = engine;
                    }
                    if (currentEngine != null) {
                        try {
                            if (wasInterrupted && isPublishing) {
                                currentEngine.muteLocalAudioStream(userMuted);
                            }
                            applyOptimalAudioRoute(currentEngine);
                        } catch (Throwable ignored) {}
                    }
                });
                JSObject data = new JSObject();
                data.put("focused", true);
                data.put("reason", "gain");
                safeNotify("audioFocusChanged", data);
            }
        } catch (Throwable t) {
            Log.w(TAG, "Non-fatal audio focus callback error: " + t.getMessage());
        }
    };

    /**
     * Every IRtcEngineEventHandler callback executes on Agora's native C++ JNI thread.
     * - NEVER throw an uncaught Java exception (aborts ART JVM with SIGABRT).
     * - NEVER call synchronous RtcEngine APIs inside callbacks (dispatch to AGORA_ENGINE_EXECUTOR).
     */
    private final IRtcEngineEventHandler handler = new IRtcEngineEventHandler() {
        @Override
        public void onJoinChannelSuccess(String channel, int uid, int elapsed) {
            try {
                joining.set(false);
                currentChannel = channel;
                localUid = uid;
                scheduleApplyOptimalAudioRoute();
                updateForegroundService(true);
                JSObject data = new JSObject();
                data.put("channel", channel);
                data.put("uid", uid);
                data.put("elapsed", elapsed);
                safeNotify("joined", data);
            } catch (Throwable t) {
                Log.w(TAG, "Non-fatal onJoinChannelSuccess error: " + t.getMessage());
            }
        }

        @Override
        public void onRejoinChannelSuccess(String channel, int uid, int elapsed) {
            try {
                joining.set(false);
                currentChannel = channel;
                localUid = uid;
                scheduleApplyOptimalAudioRoute();
                updateForegroundService(true);
                JSObject data = new JSObject();
                data.put("channel", channel);
                data.put("uid", uid);
                data.put("elapsed", elapsed);
                data.put("rejoined", true);
                safeNotify("joined", data);
            } catch (Throwable t) {
                Log.w(TAG, "Non-fatal onRejoinChannelSuccess error: " + t.getMessage());
            }
        }

        @Override
        public void onUserJoined(int uid, int elapsed) {
            try {
                JSObject data = new JSObject();
                data.put("uid", uid);
                data.put("elapsed", elapsed);
                safeNotify("userJoined", data);
            } catch (Throwable t) {
                Log.w(TAG, "Non-fatal onUserJoined error: " + t.getMessage());
            }
        }

        @Override
        public void onUserOffline(int uid, int reason) {
            try {
                JSObject data = new JSObject();
                data.put("uid", uid);
                data.put("reason", reason);
                safeNotify("userOffline", data);
            } catch (Throwable t) {
                Log.w(TAG, "Non-fatal onUserOffline error: " + t.getMessage());
            }
        }

        @Override
        public void onUserMuteAudio(int uid, boolean muted) {
            try {
                JSObject data = new JSObject();
                data.put("uid", uid);
                data.put("muted", muted);
                safeNotify("userMuteAudio", data);
            } catch (Throwable t) {
                Log.w(TAG, "Non-fatal onUserMuteAudio error: " + t.getMessage());
            }
        }

        @Override
        public void onRemoteAudioStateChanged(int uid, int state, int reason, int elapsed) {
            try {
                if (state == Constants.REMOTE_AUDIO_STATE_STOPPED &&
                    (reason == Constants.REMOTE_AUDIO_REASON_REMOTE_MUTED ||
                     reason == Constants.REMOTE_AUDIO_REASON_LOCAL_MUTED)) {
                    JSObject data = new JSObject();
                    data.put("uid", uid);
                    data.put("muted", true);
                    safeNotify("userMuteAudio", data);
                } else if (state == Constants.REMOTE_AUDIO_STATE_DECODING &&
                    reason == Constants.REMOTE_AUDIO_REASON_REMOTE_UNMUTED) {
                    JSObject data = new JSObject();
                    data.put("uid", uid);
                    data.put("muted", false);
                    safeNotify("userMuteAudio", data);
                }
            } catch (Throwable t) {
                Log.w(TAG, "Non-fatal onRemoteAudioStateChanged error: " + t.getMessage());
            }
        }

        @Override
        public void onConnectionStateChanged(int state, int reason) {
            try {
                if (state == Constants.CONNECTION_STATE_DISCONNECTED ||
                    state == Constants.CONNECTION_STATE_FAILED ||
                    state == Constants.CONNECTION_STATE_CONNECTED) {
                    joining.set(false);
                }
                JSObject data = new JSObject();
                data.put("state", state);
                data.put("reason", reason);
                safeNotify("connectionState", data);
            } catch (Throwable t) {
                Log.w(TAG, "Non-fatal onConnectionStateChanged error: " + t.getMessage());
            }
        }

        @Override
        public void onTokenPrivilegeWillExpire(String token) {
            try {
                JSObject data = new JSObject();
                data.put("token", token != null ? token : "");
                safeNotify("tokenWillExpire", data);
            } catch (Throwable t) {
                Log.w(TAG, "Non-fatal onTokenPrivilegeWillExpire error: " + t.getMessage());
            }
        }

        @Override
        public void onRequestToken() {
            try {
                JSObject data = new JSObject();
                safeNotify("requestToken", data);
            } catch (Throwable t) {
                Log.w(TAG, "Non-fatal onRequestToken error: " + t.getMessage());
            }
        }

        @Override
        public void onAudioRouteChanged(int routing) {
            try {
                JSObject data = new JSObject();
                data.put("routing", routing);
                safeNotify("audioRouteChanged", data);
            } catch (Throwable t) {
                Log.w(TAG, "Non-fatal onAudioRouteChanged error: " + t.getMessage());
            }
        }

        @Override
        public void onError(int err) {
            try {
                joining.set(false);
                JSObject data = new JSObject();
                data.put("code", err);
                safeNotify("error", data);
            } catch (Throwable t) {
                Log.w(TAG, "Non-fatal onError handler error: " + t.getMessage());
            }
        }

        @Override
        public void onAudioVolumeIndication(AudioVolumeInfo[] speakers, int totalVolume) {
            try {
                JSObject data = new JSObject();
                data.put("totalVolume", totalVolume);
                JSArray arr = new JSArray();
                if (speakers != null) {
                    for (AudioVolumeInfo s : speakers) {
                        if (s == null) continue;
                        JSObject item = new JSObject();
                        item.put("uid", s.uid);
                        item.put("volume", s.volume);
                        item.put("vad", s.vad);
                        arr.put(item);
                    }
                }
                data.put("speakers", arr);
                safeNotify("audioVolume", data);
            } catch (Throwable t) {
                Log.w(TAG, "Non-fatal onAudioVolumeIndication error: " + t.getMessage());
            }
        }

        @Override
        public void onRtcStats(RtcStats stats) {
            try {
                if (stats != null && stats.lastmileDelay >= 0) {
                    lastMeasuredRttMs = stats.lastmileDelay;
                }
            } catch (Throwable ignored) {
            }
        }

        @Override
        public void onNetworkQuality(int uid, int txQuality, int rxQuality) {
            try {
                if (uid != 0) return;
                adaptAudioProfileForNetworkQuality(txQuality, rxQuality);
                JSObject data = new JSObject();
                data.put("txQuality", txQuality);
                data.put("rxQuality", rxQuality);
                data.put("rttMs", lastMeasuredRttMs);
                safeNotify("networkQuality", data);
            } catch (Throwable t) {
                Log.w(TAG, "Non-fatal onNetworkQuality error: " + t.getMessage());
            }
        }
    };

    /**
     * Configures Agora Voice SDK 4.x for crystal-clear human speech with AI noise suppression,
     * acoustic echo cancellation, auto gain control, and Opus FEC/DTX packet-loss resilience.
     */
    private void configureCleanVoiceDsp(RtcEngine targetEngine, boolean weakNetworkMode) {
        if (targetEngine == null) return;
        final int targetProfile = weakNetworkMode
            ? Constants.AUDIO_PROFILE_SPEECH_STANDARD
            : Constants.AUDIO_PROFILE_DEFAULT;
        try {
            targetEngine.setAudioProfile(targetProfile);
            activeAudioProfile = targetProfile;
        } catch (Throwable ignored) {}
        try {
            // Agora 4.x AI Noise Suppression (0 = Balance Mode: removes fan/street noise while keeping natural voice)
            targetEngine.setAINSMode(true, 0);
        } catch (Throwable ignored) {}
        try {
            // Opus Forward Error Correction + Discontinuous Transmission (clean voice even on 2G/3G packet loss)
            targetEngine.setParameters("{\"che.audio.enable.fec\":true}");
            targetEngine.setParameters("{\"che.audio.opus.dtx\":true}");
            targetEngine.setParameters("{\"che.audio.enable.aec\":true}");
            targetEngine.setParameters("{\"che.audio.enable.ans\":true}");
            targetEngine.setParameters("{\"che.audio.enable.agc\":true}");
            // Smooth jitter-buffer handling for unstable mobile links
            targetEngine.setParameters(
                weakNetworkMode
                    ? "{\"che.audio.neteq.prebuffer\":true}"
                    : "{\"che.audio.neteq.prebuffer\":false}"
            );
        } catch (Throwable ignored) {}
    }

    /**
     * Dynamically adapts Agora audio profile when real-time uplink/downlink quality degrades
     * on weak 2G/3G/congested 4G networks, and restores full clarity once stable.
     * Always dispatches RtcEngine mutations to AGORA_ENGINE_EXECUTOR (never on JNI callback thread).
     */
    private void adaptAudioProfileForNetworkQuality(int txQuality, int rxQuality) {
        int worst = Math.max(txQuality, rxQuality);
        if (worst <= 0) return;

        long now = System.currentTimeMillis();
        if (worst >= 4) {
            consecutivePoorNetworkTicks++;
            consecutiveGoodNetworkTicks = 0;
            if (
                consecutivePoorNetworkTicks >= 2 &&
                activeAudioProfile != Constants.AUDIO_PROFILE_SPEECH_STANDARD &&
                now - lastAudioProfileSwitchAtMs >= 8000L
            ) {
                lastAudioProfileSwitchAtMs = now;
                AGORA_ENGINE_EXECUTOR.execute(() -> {
                    RtcEngine currentEngine;
                    synchronized (engineLock) {
                        currentEngine = engine;
                    }
                    if (currentEngine != null && currentChannel != null) {
                        configureCleanVoiceDsp(currentEngine, true);
                        Log.i(TAG, "Switched Agora voice to low-bandwidth speech resilience mode (quality=" + worst + ")");
                    }
                });
            }
        } else if (worst <= 2) {
            consecutiveGoodNetworkTicks++;
            consecutivePoorNetworkTicks = 0;
            if (
                consecutiveGoodNetworkTicks >= 4 &&
                activeAudioProfile != Constants.AUDIO_PROFILE_DEFAULT &&
                now - lastAudioProfileSwitchAtMs >= 12000L
            ) {
                lastAudioProfileSwitchAtMs = now;
                AGORA_ENGINE_EXECUTOR.execute(() -> {
                    RtcEngine currentEngine;
                    synchronized (engineLock) {
                        currentEngine = engine;
                    }
                    if (currentEngine != null && currentChannel != null) {
                        configureCleanVoiceDsp(currentEngine, false);
                        Log.i(TAG, "Restored Agora voice to clean standard clarity mode (quality=" + worst + ")");
                    }
                });
            }
        }
    }

    private AudioManager getAudioManager() {
        try {
            Context ctx = getContext();
            return ctx != null ? (AudioManager) ctx.getSystemService(Context.AUDIO_SERVICE) : null;
        } catch (Throwable ignored) {
            return null;
        }
    }

    private boolean hasExternalAudioOutput(AudioManager audioManager) {
        if (audioManager == null) return false;
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                AudioDeviceInfo[] outputs = audioManager.getDevices(AudioManager.GET_DEVICES_OUTPUTS);
                if (outputs != null) {
                    for (AudioDeviceInfo dev : outputs) {
                        if (dev == null) continue;
                        int type = dev.getType();
                        if (type == AudioDeviceInfo.TYPE_WIRED_HEADSET ||
                            type == AudioDeviceInfo.TYPE_WIRED_HEADPHONES ||
                            type == AudioDeviceInfo.TYPE_USB_HEADSET ||
                            type == AudioDeviceInfo.TYPE_USB_DEVICE ||
                            type == AudioDeviceInfo.TYPE_BLUETOOTH_SCO ||
                            type == AudioDeviceInfo.TYPE_BLUETOOTH_A2DP ||
                            (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S &&
                             (type == AudioDeviceInfo.TYPE_BLE_HEADSET ||
                              type == AudioDeviceInfo.TYPE_BLE_SPEAKER ||
                              type == AudioDeviceInfo.TYPE_HEARING_AID))) {
                            return true;
                        }
                    }
                }
            }
        } catch (Throwable ignored) {
        }
        return false;
    }

    private void applyOptimalAudioRoute(RtcEngine targetEngine) {
        if (targetEngine == null) return;
        AudioManager audioManager = getAudioManager();
        boolean externalConnected = hasExternalAudioOutput(audioManager);
        try {
            // Keep loudspeaker / external headset routing active; Speaker OFF must
            // completely silence remote room playback instead of dropping to the earpiece.
            if (externalConnected) {
                targetEngine.setDefaultAudioRoutetoSpeakerphone(true);
            } else {
                targetEngine.setDefaultAudioRoutetoSpeakerphone(true);
                targetEngine.setEnableSpeakerphone(true);
            }
            targetEngine.muteAllRemoteAudioStreams(!desiredSpeakerphone);
            targetEngine.adjustPlaybackSignalVolume(desiredSpeakerphone ? 100 : 0);
        } catch (Throwable ignored) {
        }
    }

    private void requestPartyAudioFocus() {
        AudioManager audioManager = getAudioManager();
        if (audioManager == null) return;
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                if (audioFocusRequest == null) {
                    AudioAttributes attrs = new AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_VOICE_COMMUNICATION)
                        .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                        .build();
                    audioFocusRequest = new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN)
                        .setAudioAttributes(attrs)
                        .setAcceptsDelayedFocusGain(true)
                        .setWillPauseWhenDucked(false)
                        .setOnAudioFocusChangeListener(focusChangeListener)
                        .build();
                }
                audioManager.requestAudioFocus(audioFocusRequest);
            } else {
                audioManager.requestAudioFocus(
                    focusChangeListener,
                    AudioManager.STREAM_VOICE_CALL,
                    AudioManager.AUDIOFOCUS_GAIN
                );
            }
        } catch (Throwable ignored) {
        }
    }

    private void abandonPartyAudioFocus() {
        AudioManager audioManager = getAudioManager();
        if (audioManager == null) return;
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && audioFocusRequest != null) {
                audioManager.abandonAudioFocusRequest(audioFocusRequest);
            } else {
                audioManager.abandonAudioFocus(focusChangeListener);
            }
            audioManager.setSpeakerphoneOn(false);
            audioManager.setMode(AudioManager.MODE_NORMAL);
        } catch (Throwable ignored) {
        } finally {
            mutedForAudioFocus = false;
        }
    }

    private boolean hasMicrophonePermission() {
        try {
            Context ctx = getContext();
            return ctx != null &&
                ContextCompat.checkSelfPermission(ctx, Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED;
        } catch (Throwable ignored) {
            return false;
        }
    }

    /**
     * Strict Android 12–16 (targetSdk 36) foreground-service eligibility check.
     * Requires Lifecycle.State.RESUMED (NOT merely STARTED) so startForegroundService()
     * and FOREGROUND_SERVICE_TYPE_MICROPHONE elevation NEVER fire while Android's system
     * PermissionController dialog is still dismissing during onRequestPermissionsResult().
     */
    private boolean isActivityForegroundEligible(Activity activity) {
        if (activity == null || activity.isFinishing() || activity.isDestroyed()) {
            return false;
        }
        try {
            if (activity instanceof AppCompatActivity) {
                Lifecycle.State state = ((AppCompatActivity) activity).getLifecycle().getCurrentState();
                return state != null && state.isAtLeast(Lifecycle.State.RESUMED);
            }
        } catch (Throwable ignored) {
        }
        return false;
    }

    /**
     * Serializes all foreground service transitions onto the Android Main Thread so
     * startForegroundService(), startService(), and stopService() never race each other.
     */
    private void updateForegroundService(final boolean shouldRun) {
        final Context rawCtx = getContext();
        if (rawCtx == null) return;
        final Context appCtx = rawCtx.getApplicationContext() != null ? rawCtx.getApplicationContext() : rawCtx;
        final boolean hasMic = isPublishing && hasMicrophonePermission();
        final String roomTitleSnapshot = activeRoomTitle;
        final boolean isHostSnapshot = activeIsHost;
        final boolean isMutedSnapshot = userMuted || !hasMic;

        mainHandler.post(() -> {
            try {
                Intent intent = new Intent(appCtx, PartyVoiceForegroundService.class);
                if (shouldRun) {
                    // Never cold-start the foreground service if we are not actually in an Agora channel.
                    if (currentChannel == null || currentChannel.isEmpty()) {
                        pendingForegroundServiceStart = false;
                        return;
                    }

                    boolean alreadyRunning = PartyVoiceForegroundService.isRunning();
                    boolean needsMicElevation = hasMic && !PartyVoiceForegroundService.isRunningWithMicType();

                    intent.setAction(
                        alreadyRunning
                            ? PartyVoiceForegroundService.ACTION_UPDATE
                            : PartyVoiceForegroundService.ACTION_START
                    );
                    intent.putExtra(PartyVoiceForegroundService.EXTRA_ROOM_TITLE, roomTitleSnapshot);
                    intent.putExtra(PartyVoiceForegroundService.EXTRA_IS_HOST, isHostSnapshot);
                    intent.putExtra(PartyVoiceForegroundService.EXTRA_HAS_MIC, hasMic);
                    intent.putExtra(PartyVoiceForegroundService.EXTRA_IS_MUTED, isMutedSnapshot);

                    Activity activity = getActivity();
                    boolean isResumed = isActivityForegroundEligible(activity);

                    // On Android 12–16, starting a new FGS or elevating an existing FGS to
                    // FOREGROUND_SERVICE_TYPE_MICROPHONE MUST wait until Activity is strictly RESUMED.
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S && (!alreadyRunning || needsMicElevation) && !isResumed) {
                        pendingForegroundServiceStart = true;
                        Log.i(
                            TAG,
                            "Deferring PartyVoiceForegroundService " +
                                (alreadyRunning ? "mic-type elevation" : "start") +
                                " until MainActivity reaches RESUMED."
                        );
                        // If already running with MEDIA_PLAYBACK, still allow safe notification text update
                        // without requesting mic-type elevation until onResume().
                        if (alreadyRunning) {
                            intent.putExtra(PartyVoiceForegroundService.EXTRA_HAS_MIC, false);
                            intent.putExtra(PartyVoiceForegroundService.EXTRA_STARTED_AS_FOREGROUND, false);
                            try {
                                appCtx.startService(intent);
                            } catch (Throwable ignored) {}
                        }
                        return;
                    }

                    pendingForegroundServiceStart = false;

                    if (alreadyRunning) {
                        intent.putExtra(PartyVoiceForegroundService.EXTRA_STARTED_AS_FOREGROUND, false);
                        try {
                            appCtx.startService(intent);
                            return;
                        } catch (Throwable ignored) {
                            // Fall through to startForegroundService ONLY when Activity is RESUMED.
                            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S && !isResumed) {
                                pendingForegroundServiceStart = true;
                                return;
                            }
                        }
                    }

                    intent.putExtra(PartyVoiceForegroundService.EXTRA_STARTED_AS_FOREGROUND, true);
                    ContextCompat.startForegroundService(appCtx, intent);
                } else {
                    pendingForegroundServiceStart = false;
                    if (PartyVoiceForegroundService.isRunning()) {
                        intent.setAction(PartyVoiceForegroundService.ACTION_STOP);
                        intent.putExtra(PartyVoiceForegroundService.EXTRA_STARTED_AS_FOREGROUND, false);
                        try {
                            appCtx.startService(intent);
                            return;
                        } catch (Throwable ignored) {
                            // Fallback to direct stopService
                        }
                    }
                    appCtx.stopService(intent);
                }
            } catch (Throwable t) {
                Log.w(TAG, "Non-fatal foreground service update error: " + t.getMessage());
            }
        });
    }

    @Override
    protected void handleOnResume() {
        super.handleOnResume();
        // Safely execute any FGS start or microphone-type FGS elevation that was deferred while
        // the system microphone permission dialog was dismissing.
        if (pendingForegroundServiceStart && currentChannel != null && !currentChannel.isEmpty()) {
            mainHandler.postDelayed(() -> {
                if (pendingForegroundServiceStart &&
                    currentChannel != null &&
                    !currentChannel.isEmpty() &&
                    isActivityForegroundEligible(getActivity())) {
                    Log.i(TAG, "MainActivity RESUMED — applying deferred PartyVoiceForegroundService update.");
                    updateForegroundService(true);
                }
            }, 160);
        }
    }

    @PluginMethod
    public void checkMicrophonePermission(PluginCall call) {
        try {
            boolean granted = hasMicrophonePermission();
            PermissionState state = getPermissionState("microphone");
            JSObject out = new JSObject();
            out.put("granted", granted);
            out.put("state", state != null ? state.toString() : (granted ? "granted" : "prompt"));
            call.resolve(out);
        } catch (Throwable t) {
            JSObject out = new JSObject();
            out.put("granted", false);
            out.put("state", "prompt");
            call.resolve(out);
        }
    }

    @PluginMethod
    public void requestMicrophonePermission(PluginCall call) {
        try {
            if (hasMicrophonePermission()) {
                JSObject out = new JSObject();
                out.put("granted", true);
                out.put("state", "granted");
                call.resolve(out);
                return;
            }
            if (!permissionRequestInFlight.compareAndSet(false, true)) {
                call.reject("Microphone permission request already in progress", "PERMISSION_REQUEST_IN_PROGRESS");
                return;
            }
            try {
                requestPermissionForAlias("microphone", call, "onMicrophonePermissionResult");
            } catch (Throwable t) {
                permissionRequestInFlight.set(false);
                call.reject("Unable to request microphone permission: " + t.getMessage(), "MIC_PERMISSION_REQUEST_FAILED");
            }
        } catch (Throwable t) {
            permissionRequestInFlight.set(false);
            call.reject("Unable to request microphone permission: " + t.getMessage(), "MIC_PERMISSION_REQUEST_FAILED");
        }
    }

    @PermissionCallback
    private void onMicrophonePermissionResult(PluginCall call) {
        permissionRequestInFlight.set(false);
        try {
            boolean granted = hasMicrophonePermission() || getPermissionState("microphone") == PermissionState.GRANTED;
            PermissionState state = getPermissionState("microphone");
            JSObject out = new JSObject();
            out.put("granted", granted);
            out.put("state", state != null ? state.toString() : (granted ? "granted" : "denied"));
            call.resolve(out);
        } catch (Throwable t) {
            call.reject("Microphone permission callback failed: " + t.getMessage(), "MIC_PERMISSION_FAILED");
        }
    }

    @PluginMethod
    public void getLastCrashReport(PluginCall call) {
        try {
            SharedPreferences prefs = AlphaMateApplication.getCrashDiagnosticPrefs(getContext());
            JSObject out = new JSObject();
            if (prefs != null && prefs.contains("last_crash_ts")) {
                out.put("hasCrash", true);
                out.put("timestamp", prefs.getLong("last_crash_ts", 0L));
                out.put("thread", prefs.getString("last_crash_thread", ""));
                out.put("exceptionClass", prefs.getString("last_crash_class", ""));
                out.put("message", prefs.getString("last_crash_message", ""));
                out.put("stack", prefs.getString("last_crash_stack", ""));
                out.put("device", prefs.getString("last_crash_device", ""));
            } else {
                out.put("hasCrash", false);
            }
            call.resolve(out);
        } catch (Throwable t) {
            JSObject out = new JSObject();
            out.put("hasCrash", false);
            call.resolve(out);
        }
    }

    @PluginMethod
    public void initialize(PluginCall call) {
        final String appId = call.getString("appId", "").trim();
        if (appId.isEmpty()) {
            call.reject("Agora App ID is required", "AGORA_APP_ID_REQUIRED");
            return;
        }
        final Context ctx = getContext();
        if (ctx == null || ctx.getApplicationContext() == null) {
            call.reject("Android Context unavailable for Agora initialization", "AGORA_NO_CONTEXT");
            return;
        }
        final Context appCtx = ctx.getApplicationContext();

        AGORA_ENGINE_EXECUTOR.execute(() -> {
            synchronized (engineLock) {
                if (sharedEngine != null && appId.equals(sharedAppId)) {
                    engine = sharedEngine;
                    // Register handler ONLY once — prevent duplicate JNI callbacks on room switch/reconnect.
                    if (attachedHandler != handler) {
                        if (attachedHandler != null) {
                            try {
                                sharedEngine.removeHandler(attachedHandler);
                            } catch (Throwable ignored) {}
                        }
                        try {
                            sharedEngine.addHandler(handler);
                            attachedHandler = handler;
                        } catch (Throwable ignored) {}
                    }
                    JSObject out = new JSObject();
                    out.put("initialized", true);
                    out.put("reused", true);
                    call.resolve(out);
                    return;
                }
                if (sharedEngine != null && !appId.equals(sharedAppId)) {
                    try {
                        if (attachedHandler != null) {
                            sharedEngine.removeHandler(attachedHandler);
                        }
                        sharedEngine.leaveChannel();
                    } catch (Throwable ignored) {}
                    try {
                        RtcEngine.destroy();
                    } catch (Throwable ignored) {}
                    sharedEngine = null;
                    sharedAppId = null;
                    attachedHandler = null;
                    engine = null;
                    currentChannel = null;
                    localUid = 0;
                }
                try {
                    RtcEngineConfig config = new RtcEngineConfig();
                    config.mContext = appCtx;
                    config.mAppId = appId;
                    config.mEventHandler = handler;
                    config.mChannelProfile = Constants.CHANNEL_PROFILE_LIVE_BROADCASTING;
                    config.mAudioScenario = Constants.AUDIO_SCENARIO_CHATROOM;
                    RtcEngine created = RtcEngine.create(config);
                    if (created == null) {
                        throw new IllegalStateException("RtcEngine.create returned null");
                    }
                    configureCleanVoiceDsp(created, false);
                    created.enableAudio();
                    created.enableAudioVolumeIndication(260, 3, true);
                    created.setDefaultAudioRoutetoSpeakerphone(true);
                    sharedEngine = created;
                    sharedAppId = appId;
                    attachedHandler = handler;
                    engine = created;
                    Log.i(TAG, "Agora native Voice RtcEngine initialized cleanly (voice-sdk 4.7.1, AINS+FEC+DTX).");
                    JSObject out = new JSObject();
                    out.put("initialized", true);
                    call.resolve(out);
                } catch (Throwable t) {
                    engine = null;
                    sharedEngine = null;
                    sharedAppId = null;
                    attachedHandler = null;
                    Log.e(TAG, "Agora native initialization failed: " + t.getMessage(), t);
                    call.reject("Agora initialization failed: " + t.getMessage(), "AGORA_INIT_FAILED");
                }
            }
        });
    }

    @PluginMethod
    public void join(PluginCall call) {
        try {
            RtcEngine currentEngine;
            synchronized (engineLock) {
                currentEngine = engine;
            }
            if (currentEngine == null) {
                call.reject("Call initialize before join", "AGORA_NOT_INITIALIZED");
                return;
            }
            final String channel = call.getString("channel", "").trim();
            final String token = call.getString("token", "");
            final int uid = call.getInt("uid", 0);
            final boolean publish = call.getBoolean("publish", true);
            if (channel.isEmpty() || token.isEmpty() || uid <= 0) {
                call.reject("channel, token and positive uid are required", "AGORA_JOIN_ARGUMENTS");
                return;
            }
            if (publish && !hasMicrophonePermission()) {
                if (!permissionRequestInFlight.compareAndSet(false, true)) {
                    call.reject("Microphone permission request already in progress", "PERMISSION_REQUEST_IN_PROGRESS");
                    return;
                }
                try {
                    requestPermissionForAlias("microphone", call, "joinAfterMicrophonePermission");
                } catch (Throwable t) {
                    permissionRequestInFlight.set(false);
                    call.reject("Microphone permission request failed: " + t.getMessage(), "MIC_PERMISSION_REQUIRED");
                }
                return;
            }
            if (joining.getAndSet(true)) {
                call.reject("Agora join is already in progress", "AGORA_JOINING");
                return;
            }
            AGORA_ENGINE_EXECUTOR.execute(() -> joinGranted(call, channel, token, uid, publish));
        } catch (Throwable t) {
            joining.set(false);
            Log.e(TAG, "Agora join threw unexpected error: " + t.getMessage(), t);
            call.reject("Agora join failed: " + t.getMessage(), "AGORA_JOIN_FAILED");
        }
    }

    @PermissionCallback
    private void joinAfterMicrophonePermission(PluginCall call) {
        permissionRequestInFlight.set(false);
        try {
            boolean granted = hasMicrophonePermission() || getPermissionState("microphone") == PermissionState.GRANTED;
            if (!granted) {
                joining.set(false);
                call.reject("Microphone permission is required", "MIC_PERMISSION_REQUIRED");
                return;
            }
            final String channel = call.getString("channel", "").trim();
            final String token = call.getString("token", "");
            final int uid = call.getInt("uid", 0);
            final boolean publish = call.getBoolean("publish", true);
            if (joining.getAndSet(true)) {
                call.reject("Agora join is already in progress", "AGORA_JOINING");
                return;
            }
            // CRITICAL: Dispatch off Android Main UI Thread immediately!
            AGORA_ENGINE_EXECUTOR.execute(() -> joinGranted(call, channel, token, uid, publish));
        } catch (Throwable t) {
            joining.set(false);
            call.reject("Agora join failed after permission: " + t.getMessage(), "AGORA_JOIN_FAILED");
        }
    }

    private void joinGranted(PluginCall call, String channel, String token, int uid, boolean publish) {
        RtcEngine currentEngine;
        synchronized (engineLock) {
            currentEngine = engine;
        }
        if (currentEngine == null) {
            joining.set(false);
            call.reject("Call initialize before join", "AGORA_NOT_INITIALIZED");
            return;
        }
        try {
            requestPartyAudioFocus();
            isPublishing = publish;
            if (!publish) {
                userMuted = true;
            }
            // Always leave any previously active channel (including same-channel reconnects)
            // so Agora never rejects with ERR_JOIN_CHANNEL_REJECTED (-17).
            if (currentChannel != null) {
                try {
                    currentEngine.leaveChannel();
                } catch (Throwable ignored) {}
                currentChannel = null;
                localUid = 0;
            }
            currentEngine.setClientRole(
                publish ? Constants.CLIENT_ROLE_BROADCASTER : Constants.CLIENT_ROLE_AUDIENCE
            );
            ChannelMediaOptions options = new ChannelMediaOptions();
            options.clientRoleType = publish
                ? Constants.CLIENT_ROLE_BROADCASTER
                : Constants.CLIENT_ROLE_AUDIENCE;
            options.publishMicrophoneTrack = publish;
            options.autoSubscribeAudio = true;
            int result = currentEngine.joinChannel(token, channel, uid, options);
            if (result != 0) {
                joining.set(false);
                isPublishing = false;
                currentChannel = null;
                updateForegroundService(false);
                call.reject("Agora joinChannel failed: " + result, "AGORA_JOIN_FAILED");
                return;
            }
            currentChannel = channel;
            localUid = uid;
            applyOptimalAudioRoute(currentEngine);
            updateForegroundService(true);
            JSObject out = new JSObject();
            out.put("accepted", true);
            out.put("channel", channel);
            out.put("uid", uid);
            call.resolve(out);
        } catch (Throwable e) {
            joining.set(false);
            isPublishing = false;
            currentChannel = null;
            updateForegroundService(false);
            Log.e(TAG, "Agora join failed: " + e.getMessage(), e);
            call.reject("Agora join failed: " + e.getMessage(), "AGORA_JOIN_FAILED");
        }
    }

    @PluginMethod
    public void renewToken(PluginCall call) {
        final String token = call.getString("token", "").trim();
        if (token.isEmpty()) {
            call.reject("A renewed Agora token is required", "AGORA_TOKEN_REQUIRED");
            return;
        }
        AGORA_ENGINE_EXECUTOR.execute(() -> {
            try {
                RtcEngine currentEngine;
                synchronized (engineLock) {
                    currentEngine = engine;
                }
                if (currentEngine == null) {
                    call.reject("Agora is not initialized", "AGORA_NOT_INITIALIZED");
                    return;
                }
                int result = currentEngine.renewToken(token);
                if (result != 0) {
                    call.reject("Unable to renew Agora token: " + result, "AGORA_TOKEN_RENEW_FAILED");
                    return;
                }
                JSObject out = new JSObject();
                out.put("renewed", true);
                call.resolve(out);
            } catch (Throwable t) {
                call.reject("Unable to renew Agora token: " + t.getMessage(), "AGORA_TOKEN_RENEW_FAILED");
            }
        });
    }

    @PluginMethod
    public void setMuted(PluginCall call) {
        final boolean muted = call.getBoolean("muted", true);
        AGORA_ENGINE_EXECUTOR.execute(() -> {
            try {
                RtcEngine currentEngine;
                synchronized (engineLock) {
                    currentEngine = engine;
                }
                if (currentEngine == null) {
                    call.reject("Agora is not initialized", "AGORA_NOT_INITIALIZED");
                    return;
                }
                userMuted = muted;
                if (!muted) {
                    mutedForAudioFocus = false;
                    requestPartyAudioFocus();
                }
                boolean effectiveMuted = muted || mutedForAudioFocus;
                int result = currentEngine.muteLocalAudioStream(effectiveMuted);
                if (result != 0) {
                    call.reject("Unable to change microphone state: " + result);
                    return;
                }
                if (!muted) {
                    applyOptimalAudioRoute(currentEngine);
                }
                if (currentChannel != null) {
                    updateForegroundService(true);
                }
                JSObject out = new JSObject();
                out.put("muted", muted);
                call.resolve(out);
            } catch (Throwable t) {
                call.reject("Unable to change microphone state: " + t.getMessage());
            }
        });
    }

    @PluginMethod
    public void setCanPublish(PluginCall call) {
        try {
            RtcEngine currentEngine;
            synchronized (engineLock) {
                currentEngine = engine;
            }
            if (currentEngine == null) {
                call.reject("Agora is not initialized", "AGORA_NOT_INITIALIZED");
                return;
            }
            final boolean enabled = call.getBoolean("enabled", false);
            if (enabled && !hasMicrophonePermission()) {
                if (!permissionRequestInFlight.compareAndSet(false, true)) {
                    call.reject("Microphone permission request already in progress", "PERMISSION_REQUEST_IN_PROGRESS");
                    return;
                }
                try {
                    requestPermissionForAlias("microphone", call, "publishAfterMicrophonePermission");
                } catch (Throwable t) {
                    permissionRequestInFlight.set(false);
                    call.reject("Unable to request microphone permission: " + t.getMessage(), "MIC_PERMISSION_REQUIRED");
                }
                return;
            }
            AGORA_ENGINE_EXECUTOR.execute(() -> applyCanPublish(call, enabled));
        } catch (Throwable t) {
            call.reject("Unable to update Agora publishing: " + t.getMessage());
        }
    }

    @PermissionCallback
    private void publishAfterMicrophonePermission(PluginCall call) {
        permissionRequestInFlight.set(false);
        try {
            boolean granted = hasMicrophonePermission() || getPermissionState("microphone") == PermissionState.GRANTED;
            if (!granted) {
                call.reject("Microphone permission is required to speak in the Party Room", "MIC_PERMISSION_REQUIRED");
                return;
            }
            // CRITICAL: Dispatch off Android Main UI Thread immediately!
            AGORA_ENGINE_EXECUTOR.execute(() -> applyCanPublish(call, true));
        } catch (Throwable t) {
            call.reject("Unable to update Agora publishing: " + t.getMessage());
        }
    }

    private void applyCanPublish(PluginCall call, boolean enabled) {
        RtcEngine currentEngine;
        synchronized (engineLock) {
            currentEngine = engine;
        }
        if (currentEngine == null) {
            call.reject("Agora is not initialized", "AGORA_NOT_INITIALIZED");
            return;
        }
        try {
            if (enabled) {
                requestPartyAudioFocus();
                currentEngine.enableLocalAudio(true);
            }
            int result = currentEngine.setClientRole(
                enabled ? Constants.CLIENT_ROLE_BROADCASTER : Constants.CLIENT_ROLE_AUDIENCE
            );
            if (result != 0) {
                call.reject("Unable to change Agora role: " + result);
                return;
            }
            ChannelMediaOptions options = new ChannelMediaOptions();
            options.clientRoleType = enabled
                ? Constants.CLIENT_ROLE_BROADCASTER
                : Constants.CLIENT_ROLE_AUDIENCE;
            options.publishMicrophoneTrack = enabled;
            options.autoSubscribeAudio = true;
            int update = currentEngine.updateChannelMediaOptions(options);
            if (update != 0) {
                call.reject("Unable to update Agora publishing: " + update);
                return;
            }
            isPublishing = enabled;
            if (!enabled) {
                userMuted = true;
                currentEngine.muteLocalAudioStream(true);
            } else {
                currentEngine.muteLocalAudioStream(userMuted || mutedForAudioFocus);
            }
            applyOptimalAudioRoute(currentEngine);
            if (currentChannel != null) {
                updateForegroundService(true);
            }
            JSObject out = new JSObject();
            out.put("enabled", enabled);
            call.resolve(out);
        } catch (Throwable t) {
            Log.e(TAG, "applyCanPublish failed: " + t.getMessage(), t);
            call.reject("Unable to update Agora publishing: " + t.getMessage());
        }
    }

    @PluginMethod
    public void updateSessionMeta(PluginCall call) {
        try {
            String roomTitle = call.getString("roomTitle", null);
            if (roomTitle != null && !roomTitle.trim().isEmpty()) {
                activeRoomTitle = roomTitle.trim();
            }
            if (call.hasOption("isHost")) {
                activeIsHost = call.getBoolean("isHost", activeIsHost);
            }
            // Only refresh the foreground notification when already in an Agora channel AND
            // the service is already running — NEVER cold-start the FGS before Agora joins!
            if (currentChannel != null && !currentChannel.isEmpty() && PartyVoiceForegroundService.isRunning()) {
                updateForegroundService(true);
            }
            JSObject out = new JSObject();
            out.put("updated", true);
            out.put("foregroundServiceRunning", PartyVoiceForegroundService.isRunning());
            call.resolve(out);
        } catch (Throwable t) {
            JSObject out = new JSObject();
            out.put("updated", false);
            out.put("foregroundServiceRunning", PartyVoiceForegroundService.isRunning());
            call.resolve(out);
        }
    }

    @PluginMethod
    public void ensureBackgroundAudioAlive(PluginCall call) {
        AGORA_ENGINE_EXECUTOR.execute(() -> {
            try {
                RtcEngine currentEngine;
                String ch;
                synchronized (engineLock) {
                    currentEngine = engine;
                    ch = currentChannel;
                }
                if (currentEngine != null && ch != null && !ch.isEmpty()) {
                    try {
                        requestPartyAudioFocus();
                        applyOptimalAudioRoute(currentEngine);
                        if (isPublishing && !userMuted && !mutedForAudioFocus) {
                            currentEngine.muteLocalAudioStream(false);
                        }
                        updateForegroundService(true);
                    } catch (Throwable ignored) {}
                }
                JSObject out = new JSObject();
                out.put("active", currentEngine != null && ch != null && !ch.isEmpty());
                out.put("foregroundServiceRunning", PartyVoiceForegroundService.isRunning());
                call.resolve(out);
            } catch (Throwable t) {
                JSObject out = new JSObject();
                out.put("active", false);
                out.put("foregroundServiceRunning", PartyVoiceForegroundService.isRunning());
                call.resolve(out);
            }
        });
    }

    @PluginMethod
    public void getEngineStatus(PluginCall call) {
        try {
            boolean initialized;
            String ch;
            int uid;
            synchronized (engineLock) {
                initialized = engine != null;
                ch = currentChannel;
                uid = localUid;
            }
            JSObject out = new JSObject();
            out.put("initialized", initialized);
            out.put("inChannel", ch != null && !ch.isEmpty());
            out.put("joining", joining.get());
            out.put("channel", ch != null ? ch : "");
            out.put("uid", uid);
            out.put("isPublishing", isPublishing);
            out.put("userMuted", userMuted);
            out.put("foregroundServiceRunning", PartyVoiceForegroundService.isRunning());
            call.resolve(out);
        } catch (Throwable t) {
            JSObject out = new JSObject();
            out.put("initialized", false);
            out.put("inChannel", false);
            out.put("joining", false);
            out.put("channel", "");
            out.put("uid", 0);
            out.put("isPublishing", false);
            out.put("userMuted", true);
            out.put("foregroundServiceRunning", false);
            call.resolve(out);
        }
    }

    @PluginMethod
    public void setSpeaker(PluginCall call) {
        final boolean enabled = call.getBoolean("enabled", true);
        desiredSpeakerphone = enabled;
        AGORA_ENGINE_EXECUTOR.execute(() -> {
            try {
                RtcEngine currentEngine;
                synchronized (engineLock) {
                    currentEngine = engine;
                }
                if (currentEngine != null) {
                    currentEngine.muteAllRemoteAudioStreams(!enabled);
                    currentEngine.adjustPlaybackSignalVolume(enabled ? 100 : 0);
                    applyOptimalAudioRoute(currentEngine);
                }
                JSObject out = new JSObject();
                out.put("enabled", enabled);
                call.resolve(out);
            } catch (Throwable t) {
                call.reject("Unable to update speaker route: " + t.getMessage());
            }
        });
    }

    @PluginMethod
    public void setVoiceEffect(PluginCall call) {
        final String rawPreset = call.getString("preset", "normal").trim().toLowerCase();
        AGORA_ENGINE_EXECUTOR.execute(() -> {
            try {
                RtcEngine currentEngine;
                synchronized (engineLock) {
                    currentEngine = engine;
                }
                if (currentEngine == null) {
                    call.reject("Agora is not initialized", "AGORA_NOT_INITIALIZED");
                    return;
                }
                String preset = rawPreset;
                try {
                    currentEngine.setAudioEffectPreset(Constants.AUDIO_EFFECT_OFF);
                    currentEngine.setVoiceConversionPreset(Constants.VOICE_CONVERSION_OFF);
                    currentEngine.setLocalVoicePitch(1.0);
                    switch (preset) {
                        case "robot":
                            currentEngine.setVoiceBeautifierPreset(Constants.VOICE_BEAUTIFIER_OFF);
                            currentEngine.setAudioEffectPreset(Constants.VOICE_CHANGER_EFFECT_UNCLE);
                            currentEngine.setLocalVoicePitch(0.85);
                            break;
                        case "chipmunk":
                            currentEngine.setLocalVoicePitch(1.56);
                            break;
                        case "deep":
                            currentEngine.setAudioEffectPreset(Constants.VOICE_CHANGER_EFFECT_HULK);
                            break;
                        case "deep_echo":
                            currentEngine.setAudioEffectPreset(Constants.ROOM_ACOUSTICS_KTV);
                            currentEngine.setLocalVoicePitch(0.74);
                            break;
                        case "echo":
                            currentEngine.setAudioEffectPreset(Constants.ROOM_ACOUSTICS_KTV);
                            break;
                        case "studio":
                            currentEngine.setAudioEffectPreset(Constants.ROOM_ACOUSTICS_STUDIO);
                            break;
                        default:
                            preset = "normal";
                            currentEngine.setVoiceBeautifierPreset(Constants.VOICE_BEAUTIFIER_OFF);
                            break;
                    }
                } catch (Throwable ignored) {
                    preset = "normal";
                }
                JSObject out = new JSObject();
                out.put("preset", preset);
                call.resolve(out);
            } catch (Throwable t) {
                JSObject out = new JSObject();
                out.put("preset", "normal");
                call.resolve(out);
            }
        });
    }

    @PluginMethod
    public void leave(PluginCall call) {
        AGORA_ENGINE_EXECUTOR.execute(() -> {
            try {
                joining.set(false);
                pendingForegroundServiceStart = false;
                isPublishing = false;
                userMuted = true;
                synchronized (engineLock) {
                    if (engine != null) {
                        try {
                            engine.setAudioEffectPreset(Constants.AUDIO_EFFECT_OFF);
                            engine.setLocalVoicePitch(1.0);
                            engine.leaveChannel();
                        } catch (Throwable t) {
                            Log.w(TAG, "Non-fatal error leaving Agora channel: " + t.getMessage());
                        }
                    }
                    currentChannel = null;
                    localUid = 0;
                }
                updateForegroundService(false);
                abandonPartyAudioFocus();
                JSObject out = new JSObject();
                out.put("left", true);
                call.resolve(out);
            } catch (Throwable t) {
                JSObject out = new JSObject();
                out.put("left", true);
                call.resolve(out);
            }
        });
    }

    @PluginMethod
    public void destroy(PluginCall call) {
        AGORA_ENGINE_EXECUTOR.execute(() -> {
            try {
                cleanupEngineSync();
            } catch (Throwable ignored) {
            }
            JSObject out = new JSObject();
            out.put("destroyed", true);
            call.resolve(out);
        });
    }

    @Override
    protected void handleOnDestroy() {
        try {
            Activity activity = getActivity();
            // Only tear down the shared Agora engine and foreground service when the Activity is
            // genuinely finishing — NEVER destroy an active engine during configuration changes!
            if (activity == null || activity.isFinishing()) {
                AGORA_ENGINE_EXECUTOR.execute(this::cleanupEngineSync);
            } else {
                AGORA_ENGINE_EXECUTOR.execute(() -> {
                    synchronized (engineLock) {
                        if (sharedEngine != null && attachedHandler == handler) {
                            try {
                                sharedEngine.removeHandler(handler);
                            } catch (Throwable ignored) {}
                            attachedHandler = null;
                        }
                        engine = null;
                    }
                });
            }
        } catch (Throwable ignored) {
        }
        super.handleOnDestroy();
    }

    /**
     * Always executes on AGORA_ENGINE_EXECUTOR so RtcEngine.destroy() can never race
     * with initialize(), joinChannel(), setClientRole(), or leaveChannel().
     */
    private void cleanupEngineSync() {
        joining.set(false);
        permissionRequestInFlight.set(false);
        pendingForegroundServiceStart = false;
        isPublishing = false;
        userMuted = true;
        final RtcEngine engineToDestroy;
        synchronized (engineLock) {
            engineToDestroy = engine != null ? engine : sharedEngine;
            if (engineToDestroy != null) {
                try {
                    if (attachedHandler != null) {
                        engineToDestroy.removeHandler(attachedHandler);
                    }
                    engineToDestroy.leaveChannel();
                } catch (Throwable t) {
                    Log.w(TAG, "Non-fatal error during Agora leaveChannel in cleanup: " + t.getMessage());
                }
            }
            engine = null;
            sharedEngine = null;
            sharedAppId = null;
            attachedHandler = null;
            currentChannel = null;
            localUid = 0;
        }
        if (engineToDestroy != null) {
            synchronized (ENGINE_LOCK) {
                if (sharedEngine == null) {
                    try {
                        RtcEngine.destroy();
                        Log.i(TAG, "Agora native RtcEngine destroyed cleanly.");
                    } catch (Throwable t) {
                        Log.w(TAG, "Non-fatal error during RtcEngine.destroy: " + t.getMessage());
                    }
                }
            }
        }
        updateForegroundService(false);
        abandonPartyAudioFocus();
    }
}

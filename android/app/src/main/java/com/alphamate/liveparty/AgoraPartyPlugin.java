package com.alphamate.liveparty;

import android.Manifest;
import android.app.Activity;
import android.content.Context;
import android.content.Intent;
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
    private static final ExecutorService AGORA_IO_EXECUTOR = Executors.newSingleThreadExecutor();
    private static final ExecutorService CLEANUP_EXECUTOR = Executors.newSingleThreadExecutor();
    private static RtcEngine sharedEngine = null;
    private static String sharedAppId = null;

    private final Object engineLock = ENGINE_LOCK;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private RtcEngine engine;
    private String currentChannel = null;
    private int localUid = 0;
    private volatile boolean isPublishing = false;
    private volatile boolean userMuted = true;
    private volatile boolean mutedForAudioFocus = false;
    private volatile boolean desiredSpeakerphone = true;
    private volatile int lastMeasuredRttMs = -1;
    private volatile String activeRoomTitle = "Alpha Mate Party Room";
    private volatile boolean activeIsHost = false;
    private final AtomicBoolean joining = new AtomicBoolean(false);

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
        AGORA_IO_EXECUTOR.execute(() -> {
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
            RtcEngine currentEngine;
            synchronized (engineLock) {
                currentEngine = engine;
            }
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
                if (isPhoneCallActive) {
                    mutedForAudioFocus = true;
                    if (currentEngine != null && isPublishing && !userMuted) {
                        try {
                            currentEngine.muteLocalAudioStream(true);
                        } catch (Throwable ignored) {}
                    }
                }
                JSObject data = new JSObject();
                data.put("focused", !isPhoneCallActive);
                data.put("reason", isPhoneCallActive ? "phone_call" : "transient_ignored");
                safeNotify("audioFocusChanged", data);
            } else if (focusChange == AudioManager.AUDIOFOCUS_LOSS_TRANSIENT_CAN_DUCK) {
                JSObject data = new JSObject();
                data.put("focused", true);
                data.put("reason", "duck_ignored");
                safeNotify("audioFocusChanged", data);
            } else if (focusChange == AudioManager.AUDIOFOCUS_LOSS) {
                if (isPhoneCallActive) {
                    mutedForAudioFocus = true;
                    if (currentEngine != null && isPublishing && !userMuted) {
                        try {
                            currentEngine.muteLocalAudioStream(true);
                        } catch (Throwable ignored) {}
                    }
                } else if (currentEngine != null) {
                    mutedForAudioFocus = false;
                    try {
                        if (isPublishing && !userMuted) {
                            currentEngine.muteLocalAudioStream(false);
                        }
                        scheduleApplyOptimalAudioRoute();
                    } catch (Throwable ignored) {}
                }
                JSObject data = new JSObject();
                data.put("focused", !isPhoneCallActive);
                data.put("reason", isPhoneCallActive ? "phone_call" : "in_app_preserved");
                safeNotify("audioFocusChanged", data);
            } else if (focusChange == AudioManager.AUDIOFOCUS_GAIN) {
                boolean wasInterrupted = mutedForAudioFocus;
                mutedForAudioFocus = false;
                if (currentEngine != null) {
                    try {
                        if (wasInterrupted && isPublishing) {
                            currentEngine.muteLocalAudioStream(userMuted);
                        }
                        scheduleApplyOptimalAudioRoute();
                    } catch (Throwable ignored) {}
                }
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
     * - NEVER call synchronous RtcEngine APIs inside callbacks (dispatch off-thread instead).
     */
    private final IRtcEngineEventHandler handler = new IRtcEngineEventHandler() {
        @Override
        public void onJoinChannelSuccess(String channel, int uid, int elapsed) {
            try {
                joining.set(false);
                currentChannel = channel;
                localUid = uid;
                scheduleApplyOptimalAudioRoute();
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
            if (!desiredSpeakerphone) {
                targetEngine.setEnableSpeakerphone(false);
            } else if (externalConnected) {
                targetEngine.setDefaultAudioRoutetoSpeakerphone(true);
            } else {
                targetEngine.setDefaultAudioRoutetoSpeakerphone(true);
                targetEngine.setEnableSpeakerphone(true);
            }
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

    private boolean isActivityForegroundEligible(Activity activity) {
        if (activity == null || activity.isFinishing() || activity.isDestroyed()) {
            return false;
        }
        try {
            if (activity instanceof AppCompatActivity) {
                Lifecycle.State state = ((AppCompatActivity) activity).getLifecycle().getCurrentState();
                return state != null && state.isAtLeast(Lifecycle.State.STARTED);
            }
        } catch (Throwable ignored) {
        }
        return true;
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
                    boolean alreadyRunning = PartyVoiceForegroundService.isRunning();
                    intent.setAction(
                        alreadyRunning
                            ? PartyVoiceForegroundService.ACTION_UPDATE
                            : PartyVoiceForegroundService.ACTION_START
                    );
                    intent.putExtra(PartyVoiceForegroundService.EXTRA_ROOM_TITLE, roomTitleSnapshot);
                    intent.putExtra(PartyVoiceForegroundService.EXTRA_IS_HOST, isHostSnapshot);
                    intent.putExtra(PartyVoiceForegroundService.EXTRA_HAS_MIC, hasMic);
                    intent.putExtra(PartyVoiceForegroundService.EXTRA_IS_MUTED, isMutedSnapshot);

                    if (alreadyRunning) {
                        intent.putExtra(PartyVoiceForegroundService.EXTRA_STARTED_AS_FOREGROUND, false);
                        try {
                            appCtx.startService(intent);
                            return;
                        } catch (Throwable ignored) {
                            // Fall through to foreground start ONLY if activity is actively in foreground.
                        }
                    }

                    Activity activity = getActivity();
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S && !isActivityForegroundEligible(activity)) {
                        Log.w(TAG, "Deferring PartyVoiceForegroundService start while Activity is not in foreground.");
                        return;
                    }

                    intent.putExtra(PartyVoiceForegroundService.EXTRA_STARTED_AS_FOREGROUND, true);
                    ContextCompat.startForegroundService(appCtx, intent);
                } else {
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

    @PluginMethod
    public void initialize(PluginCall call) {
        String appId = call.getString("appId", "").trim();
        if (appId.isEmpty()) {
            call.reject("Agora App ID is required", "AGORA_APP_ID_REQUIRED");
            return;
        }
        Context ctx = getContext();
        if (ctx == null || ctx.getApplicationContext() == null) {
            call.reject("Android Context unavailable for Agora initialization", "AGORA_NO_CONTEXT");
            return;
        }
        synchronized (engineLock) {
            if (sharedEngine != null && appId.equals(sharedAppId)) {
                engine = sharedEngine;
                try {
                    engine.addHandler(handler);
                } catch (Throwable ignored) {
                }
                JSObject out = new JSObject();
                out.put("initialized", true);
                out.put("reused", true);
                call.resolve(out);
                return;
            }
            if (sharedEngine != null && !appId.equals(sharedAppId)) {
                try {
                    sharedEngine.leaveChannel();
                } catch (Throwable ignored) {
                }
                try {
                    RtcEngine.destroy();
                } catch (Throwable ignored) {
                }
                sharedEngine = null;
                sharedAppId = null;
                engine = null;
            }
            try {
                RtcEngineConfig config = new RtcEngineConfig();
                config.mContext = ctx.getApplicationContext();
                config.mAppId = appId;
                config.mEventHandler = handler;
                config.mChannelProfile = Constants.CHANNEL_PROFILE_LIVE_BROADCASTING;
                config.mAudioScenario = Constants.AUDIO_SCENARIO_CHATROOM;
                RtcEngine created = RtcEngine.create(config);
                if (created == null) {
                    throw new IllegalStateException("RtcEngine.create returned null");
                }
                created.setAudioProfile(Constants.AUDIO_PROFILE_MUSIC_STANDARD);
                created.enableAudio();
                created.enableAudioVolumeIndication(200, 3, true);
                created.setDefaultAudioRoutetoSpeakerphone(true);
                sharedEngine = created;
                sharedAppId = appId;
                engine = created;
                Log.i(TAG, "Agora native Voice RtcEngine initialized cleanly (voice-sdk 4.7.1).");
                JSObject out = new JSObject();
                out.put("initialized", true);
                call.resolve(out);
            } catch (Throwable t) {
                engine = null;
                sharedEngine = null;
                sharedAppId = null;
                Log.e(TAG, "Agora native initialization failed: " + t.getMessage(), t);
                call.reject("Agora initialization failed: " + t.getMessage(), "AGORA_INIT_FAILED");
            }
        }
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
            String channel = call.getString("channel", "").trim();
            String token = call.getString("token", "");
            int uid = call.getInt("uid", 0);
            boolean publish = call.getBoolean("publish", true);
            if (channel.isEmpty() || token.isEmpty() || uid <= 0) {
                call.reject("channel, token and positive uid are required", "AGORA_JOIN_ARGUMENTS");
                return;
            }
            if (joining.getAndSet(true)) {
                call.reject("Agora join is already in progress", "AGORA_JOINING");
                return;
            }
            if (publish && !hasMicrophonePermission()) {
                joining.set(false);
                requestPermissionForAlias("microphone", call, "joinAfterMicrophonePermission");
                return;
            }
            joinGranted(call, channel, token, uid, publish);
        } catch (Throwable t) {
            joining.set(false);
            Log.e(TAG, "Agora join threw unexpected error: " + t.getMessage(), t);
            call.reject("Agora join failed: " + t.getMessage(), "AGORA_JOIN_FAILED");
        }
    }

    @PermissionCallback
    private void joinAfterMicrophonePermission(PluginCall call) {
        try {
            if (getPermissionState("microphone") != PermissionState.GRANTED) {
                joining.set(false);
                call.reject("Microphone permission is required", "MIC_PERMISSION_REQUIRED");
                return;
            }
            String channel = call.getString("channel", "").trim();
            String token = call.getString("token", "");
            int uid = call.getInt("uid", 0);
            boolean publish = call.getBoolean("publish", true);
            if (joining.getAndSet(true)) {
                call.reject("Agora join is already in progress", "AGORA_JOINING");
                return;
            }
            joinGranted(call, channel, token, uid, publish);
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
            if (currentChannel != null && !currentChannel.equals(channel)) {
                try {
                    currentEngine.leaveChannel();
                } catch (Throwable ignored) {}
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
                updateForegroundService(false);
                call.reject("Agora joinChannel failed: " + result, "AGORA_JOIN_FAILED");
                return;
            }
            updateForegroundService(true);
            applyOptimalAudioRoute(currentEngine);
            JSObject out = new JSObject();
            out.put("accepted", true);
            out.put("channel", channel);
            out.put("uid", uid);
            call.resolve(out);
        } catch (Throwable e) {
            joining.set(false);
            updateForegroundService(false);
            Log.e(TAG, "Agora join failed: " + e.getMessage(), e);
            call.reject("Agora join failed: " + e.getMessage(), "AGORA_JOIN_FAILED");
        }
    }

    @PluginMethod
    public void renewToken(PluginCall call) {
        try {
            RtcEngine currentEngine;
            synchronized (engineLock) {
                currentEngine = engine;
            }
            if (currentEngine == null) {
                call.reject("Agora is not initialized", "AGORA_NOT_INITIALIZED");
                return;
            }
            String token = call.getString("token", "").trim();
            if (token.isEmpty()) {
                call.reject("A renewed Agora token is required", "AGORA_TOKEN_REQUIRED");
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
    }

    @PluginMethod
    public void setMuted(PluginCall call) {
        try {
            RtcEngine currentEngine;
            synchronized (engineLock) {
                currentEngine = engine;
            }
            if (currentEngine == null) {
                call.reject("Agora is not initialized", "AGORA_NOT_INITIALIZED");
                return;
            }
            boolean muted = call.getBoolean("muted", true);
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
            boolean enabled = call.getBoolean("enabled", false);
            if (enabled && !hasMicrophonePermission()) {
                requestPermissionForAlias("microphone", call, "publishAfterMicrophonePermission");
                return;
            }
            applyCanPublish(call, enabled);
        } catch (Throwable t) {
            call.reject("Unable to update Agora publishing: " + t.getMessage());
        }
    }

    @PermissionCallback
    private void publishAfterMicrophonePermission(PluginCall call) {
        try {
            if (getPermissionState("microphone") != PermissionState.GRANTED) {
                call.reject("Microphone permission is required to speak in the Party Room", "MIC_PERMISSION_REQUIRED");
                return;
            }
            applyCanPublish(call, true);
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
            }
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
            boolean keepServiceActive = call.getBoolean("active", currentChannel != null);
            if (keepServiceActive) {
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
        try {
            RtcEngine currentEngine;
            String ch;
            synchronized (engineLock) {
                currentEngine = engine;
                ch = currentChannel;
            }
            if (currentEngine != null && ch != null) {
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
            out.put("active", currentEngine != null && ch != null);
            out.put("foregroundServiceRunning", PartyVoiceForegroundService.isRunning());
            call.resolve(out);
        } catch (Throwable t) {
            JSObject out = new JSObject();
            out.put("active", false);
            out.put("foregroundServiceRunning", PartyVoiceForegroundService.isRunning());
            call.resolve(out);
        }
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
        try {
            RtcEngine currentEngine;
            synchronized (engineLock) {
                currentEngine = engine;
            }
            if (currentEngine == null) {
                call.reject("Agora is not initialized", "AGORA_NOT_INITIALIZED");
                return;
            }
            boolean enabled = call.getBoolean("enabled", true);
            desiredSpeakerphone = enabled;
            applyOptimalAudioRoute(currentEngine);
            JSObject out = new JSObject();
            out.put("enabled", enabled);
            call.resolve(out);
        } catch (Throwable t) {
            call.reject("Unable to update speaker route: " + t.getMessage());
        }
    }

    @PluginMethod
    public void setVoiceEffect(PluginCall call) {
        try {
            RtcEngine currentEngine;
            synchronized (engineLock) {
                currentEngine = engine;
            }
            if (currentEngine == null) {
                call.reject("Agora is not initialized", "AGORA_NOT_INITIALIZED");
                return;
            }
            String preset = call.getString("preset", "normal").trim().toLowerCase();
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
    }

    @PluginMethod
    public void leave(PluginCall call) {
        try {
            joining.set(false);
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
    }

    @PluginMethod
    public void destroy(PluginCall call) {
        try {
            cleanupEngine();
        } catch (Throwable ignored) {
        }
        JSObject out = new JSObject();
        out.put("destroyed", true);
        call.resolve(out);
    }

    @Override
    protected void handleOnDestroy() {
        try {
            cleanupEngine();
        } catch (Throwable ignored) {
        }
        super.handleOnDestroy();
    }

    private void cleanupEngine() {
        joining.set(false);
        isPublishing = false;
        userMuted = true;
        final RtcEngine engineToDestroy;
        synchronized (engineLock) {
            engineToDestroy = engine != null ? engine : sharedEngine;
            if (engineToDestroy != null) {
                try {
                    engineToDestroy.removeHandler(handler);
                    engineToDestroy.leaveChannel();
                } catch (Throwable t) {
                    Log.w(TAG, "Non-fatal error during Agora leaveChannel in cleanup: " + t.getMessage());
                }
            }
            engine = null;
            sharedEngine = null;
            sharedAppId = null;
            currentChannel = null;
            localUid = 0;
        }
        if (engineToDestroy != null) {
            CLEANUP_EXECUTOR.execute(() -> {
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
            });
        }
        updateForegroundService(false);
        abandonPartyAudioFocus();
    }
}

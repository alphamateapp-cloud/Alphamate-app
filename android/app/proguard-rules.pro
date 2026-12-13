# Alpha Mate Release R8 / ProGuard Configuration
# Enables safe DEX shrinking, optimization, and obfuscation (>25% Play Console threshold)
# while strictly preserving Capacitor plugins, WebView JS bridges, Firebase, Google Auth, and Agora JNI.

-keepattributes *Annotation*,Signature,InnerClasses,EnclosingMethod,SourceFile,LineNumberTable
-renamesourcefileattribute SourceFile

# Capacitor Core & Plugin Reflection (required under R8 full mode)
-keep @interface com.getcapacitor.** { *; }
-keep @com.getcapacitor.annotation.CapacitorPlugin class * { *; }
-keep class * extends com.getcapacitor.Plugin {
    public <init>(...);
    @com.getcapacitor.PluginMethod <methods>;
    @com.getcapacitor.annotation.ActivityCallback <methods>;
    @com.getcapacitor.annotation.PermissionCallback <methods>;
}
-keep class * extends com.getcapacitor.BridgeActivity { *; }
-keepclassmembers class com.getcapacitor.** {
    @android.webkit.JavascriptInterface <methods>;
}
-keep class com.getcapacitor.JSObject { *; }
-keep class com.getcapacitor.JSArray { *; }
-keep class com.getcapacitor.PluginCall { *; }
-keep class com.getcapacitor.PluginResult { *; }

# Installed Capacitor Plugins (capacitor.plugins.json)
-keep class io.capawesome.capacitorjs.plugins.firebase.authentication.** { *; }
-keep class com.capacitorjs.plugins.app.** { *; }
-keep class com.capacitorjs.plugins.pushnotifications.** { *; }
-keep class com.capacitorjs.plugins.statusbar.** { *; }

# Alpha Mate Application, Activity, Service & Custom Capacitor Plugins
-keep class com.alphamate.liveparty.AlphaMateApplication { *; }
-keep class com.alphamate.liveparty.MainActivity { *; }
-keep class com.alphamate.liveparty.PartyVoiceForegroundService { *; }
-keep class com.alphamate.liveparty.*Plugin { *; }
-keep class com.alphamate.liveparty.*Plugin$* { *; }

# Firebase Core, Auth, Messaging, Google Sign-In & Credential Manager (AGP 9.0 R8 full-mode safe)
-keep class com.google.firebase.FirebaseApp { *; }
-keep class com.google.firebase.FirebaseOptions { *; }
-keep class com.google.firebase.auth.** { *; }
-keep class com.google.firebase.messaging.** { *; }
-keep class com.google.android.libraries.identity.googleid.** { *; }
-keep class androidx.credentials.** { *; }
-keep class com.google.android.gms.auth.api.signin.** { *; }

# Agora Voice SDK JNI Bindings (must not be obfuscated or stripped for C++ native callbacks)
-keep class io.agora.** { *; }
-keep class * extends io.agora.rtc2.IRtcEngineEventHandler { *; }
-dontwarn io.agora.**

# Suppress benign optional/compileOnly references (Facebook Login is intentionally disabled; only Google Auth is enabled)
-dontwarn com.facebook.**
-dontwarn org.apache.cordova.**
-dontwarn com.google.android.play.core.**
-dontwarn javax.annotation.**
-dontwarn com.google.errorprone.annotations.**
-dontwarn org.checkerframework.**
-dontwarn com.google.j2objc.annotations.**
-dontwarn org.codehaus.mojo.animal_sniffer.**

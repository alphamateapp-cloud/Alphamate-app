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

# Firebase & Credential Manager ship their own official consumer ProGuard rules inside each AAR.
# Only keep top-level entrypoints explicitly referenced via reflection so R8 can fully shrink,
# optimize, and obfuscate unused library code (>50% Play Console optimization target).
-keep class com.google.firebase.FirebaseApp { public static *; }
-keep class com.google.firebase.FirebaseOptions { public *; }

# Agora Voice SDK JNI Bindings (native C++ callbacks require exact JNI method signatures)
-keep class io.agora.rtc2.** { *; }
-keep class io.agora.base.** { *; }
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

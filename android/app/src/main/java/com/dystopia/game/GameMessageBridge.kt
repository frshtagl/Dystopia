package com.dystopia.game

import android.content.Context
import android.os.Handler
import android.os.Looper
import android.view.HapticFeedbackConstants
import android.webkit.WebView
import android.widget.Toast
import androidx.webkit.WebMessageCompat
import androidx.webkit.WebViewCompat
import androidx.webkit.WebViewFeature
import org.json.JSONObject

class GameMessageBridge(
    context: Context,
    private val webView: WebView,
    private val onStatus: (String) -> Unit,
    private val saveStore: GameSaveStore
) {
    private val appContext = context.applicationContext
    @Volatile private var closed = false
    private val mainHandler = Handler(Looper.getMainLooper())
    private val photoStore = NativePhotoStore(
        context = appContext,
        onSaved = { uri, displayName, bytes ->
            saveStore.recordPhoto(uri, displayName, bytes)
            mainHandler.post {
                if (closed) return@post
                Toast.makeText(appContext, "Photo saved to Pictures/DYSTOPIA", Toast.LENGTH_SHORT).show()
                webView.evaluateJavascript(
                    "window.dispatchEvent(new Event('dystopia:photo-saved'));",
                    null
                )
            }
        },
        onError = { message ->
            mainHandler.post {
                if (!closed) Toast.makeText(appContext, "Photo export failed: $message", Toast.LENGTH_LONG).show()
            }
        }
    )

    fun install() {
        if (!WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_LISTENER)) {
            onStatus("Photo export bridge unavailable on this WebView version")
            return
        }

        WebViewCompat.addWebMessageListener(
            webView,
            "DystopiaNative",
            setOf(DYSTOPIA_ORIGIN)
        ) { sourceView, message: WebMessageCompat, sourceOrigin, isMainFrame, _ ->
            if (closed) return@addWebMessageListener
            if (!isMainFrame || sourceOrigin.scheme != "https" ||
                sourceOrigin.host != "appassets.androidplatform.net"
            ) {
                return@addWebMessageListener
            }

            val raw = message.data ?: return@addWebMessageListener
            if (raw.length > 100_000) return@addWebMessageListener

            runCatching {
                val envelope = JSONObject(raw)
                if (envelope.optInt("version", -1) != 1) return@runCatching
                val type = envelope.optString("type")
                val payload = envelope.optJSONObject("payload") ?: JSONObject()

                when (type) {
                    "photo-start", "photo-chunk", "photo-complete", "photo-error" ->
                        photoStore.handle(type, payload)
                    "checkpoint" -> saveStore.saveCheckpoint(payload.optString("value"))
                    "quality" -> saveStore.saveQuality(payload.optString("value"))
                    "engine-ready" -> mainHandler.post {
                        if (!closed) onStatus("ready")
                    }
                    "haptic" -> sourceView.performHapticFeedback(HapticFeedbackConstants.KEYBOARD_TAP)
                }
            }
        }
    }

    @Synchronized
    fun close() {
        if (closed) return
        closed = true
        if (WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_LISTENER)) {
            runCatching { WebViewCompat.removeWebMessageListener(webView, "DystopiaNative") }
        }
        photoStore.close()
    }
}

package com.dystopia.game

import android.annotation.SuppressLint
import android.content.Context
import android.net.Uri
import android.view.View
import android.view.ViewGroup
import android.util.Log
import android.webkit.RenderProcessGoneDetail
import android.webkit.WebChromeClient
import android.webkit.ConsoleMessage
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.viewinterop.AndroidView
import androidx.webkit.WebViewAssetLoader
import android.webkit.WebViewClient

private const val TAG = "DystopiaWebView"
internal const val DYSTOPIA_ORIGIN = "https://appassets.androidplatform.net"

private fun buildStartUrl(saveStore: GameSaveStore): String {
    val checkpoint = saveStore.checkpoint()
    val startParameter = if (checkpoint == GameSaveStore.CHECKPOINT_POOL) "" else "&start=$checkpoint"
    return "$DYSTOPIA_ORIGIN/index.html?quality=${saveStore.quality()}&android=1$startParameter"
}

@Composable
fun DystopiaWebView(
    modifier: Modifier = Modifier,
    onWebViewCreated: (WebView) -> Unit,
    onRendererGone: () -> Unit,
    onStatus: (String) -> Unit,
    saveStore: GameSaveStore
) {
    AndroidView(
        modifier = modifier,
        factory = { context ->
            createDystopiaWebView(
                context = context,
                onWebViewCreated = onWebViewCreated,
                onRendererGone = onRendererGone,
                onStatus = onStatus,
                saveStore = saveStore
            )
        },
        update = { view -> onWebViewCreated(view) },
        onRelease = { view ->
            if (view.tag != null) {
                (view.tag as? GameMessageBridge)?.close()
                view.tag = null
                view.stopLoading()
                view.destroy()
            }
        }
    )
}

@SuppressLint("SetJavaScriptEnabled")
private fun createDystopiaWebView(
    context: Context,
    onWebViewCreated: (WebView) -> Unit,
    onRendererGone: () -> Unit,
    onStatus: (String) -> Unit,
    saveStore: GameSaveStore
): WebView {
    val assetLoader = WebViewAssetLoader.Builder()
        .addPathHandler("/", WebViewAssetLoader.AssetsPathHandler(context))
        .build()

    var lastConsoleError: String? = null
    val webView = WebView(context).apply {
        setBackgroundColor(android.graphics.Color.BLACK)
        isVerticalScrollBarEnabled = false
        isHorizontalScrollBarEnabled = false
        overScrollMode = View.OVER_SCROLL_NEVER
        isFocusable = true
        isFocusableInTouchMode = true

        settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            mediaPlaybackRequiresUserGesture = true
            allowFileAccess = false
            allowContentAccess = false
            blockNetworkLoads = true
            mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
            setSupportMultipleWindows(false)
            builtInZoomControls = false
            displayZoomControls = false
            setSupportZoom(false)
            cacheMode = WebSettings.LOAD_DEFAULT
        }

        WebView.setWebContentsDebuggingEnabled(BuildConfig.DEBUG)

        val bridge = GameMessageBridge(
            context = context,
            webView = this,
            onStatus = onStatus,
            saveStore = saveStore
        )
        bridge.install()
        tag = bridge

        webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(
                view: WebView,
                request: WebResourceRequest
            ): WebResourceResponse? {
                return assetLoader.shouldInterceptRequest(request.url)
                    ?: super.shouldInterceptRequest(view, request)
            }

            override fun shouldOverrideUrlLoading(
                view: WebView,
                request: WebResourceRequest
            ): Boolean = !isTrustedGameUri(request.url)

            override fun onPageFinished(view: WebView, url: String) {
                super.onPageFinished(view, url)
                if (isTrustedGameUri(Uri.parse(url))) {
                    runCatching {
                        val mobileControls = context.assets.open("native/mobile-controls.js")
                            .bufferedReader()
                            .use { it.readText() }
                        val gameplayLayer = context.assets.open("native/gameplay-mvp.js")
                            .bufferedReader()
                            .use { it.readText() }
                        view.evaluateJavascript(mobileControls) {
                            view.evaluateJavascript(gameplayLayer, null)
                        }
                    }.onFailure { error ->
                        onStatus("error: Android game layer could not initialise: ${error.message}")
                    }
                }
            }

            override fun onReceivedError(
                view: WebView,
                request: WebResourceRequest,
                error: WebResourceError
            ) {
                super.onReceivedError(view, request, error)
                if (request.isForMainFrame) {
                    onStatus("error: ${error.description}")
                }
            }

            override fun onRenderProcessGone(
                view: WebView,
                detail: RenderProcessGoneDetail
            ): Boolean {
                onStatus("Renderer stopped; restoring the game…")
                (view.parent as? ViewGroup)?.removeView(view)
                (view.tag as? GameMessageBridge)?.close()
                view.tag = null
                view.stopLoading()
                view.destroy()
                onRendererGone()
                return true
            }
        }

        webChromeClient = object : WebChromeClient() {
            override fun onConsoleMessage(message: ConsoleMessage): Boolean {
                val location = "${message.sourceId()}:${message.lineNumber()}"
                if (message.message() == "[DYSTOPIA_ENGINE_READY]") {
                    Log.i(TAG, "[DYSTOPIA_ENGINE_READY] $location")
                    onStatus("ready")
                } else if (message.message() == "[DYSTOPIA_FIELDLOG_READY]") {
                    Log.i(TAG, "[DYSTOPIA_FIELDLOG_READY] $location")
                    onStatus("fieldlog-ready")
                } else if (message.messageLevel() == ConsoleMessage.MessageLevel.ERROR) {
                    lastConsoleError = "error: ${message.message()}\n$location"
                    Log.e(TAG, "[DYSTOPIA_JS_ERROR] $lastConsoleError")
                    onStatus(lastConsoleError!!)
                }
                return true
            }
        }
        loadUrl(buildStartUrl(saveStore))
    }

    onWebViewCreated(webView)
    return webView
}

private fun isTrustedGameUri(uri: Uri): Boolean =
    uri.scheme == "https" && uri.host == "appassets.androidplatform.net"

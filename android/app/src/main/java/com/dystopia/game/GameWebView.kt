package com.dystopia.game

import android.annotation.SuppressLint
import android.content.Context
import android.net.Uri
import android.view.View
import android.view.ViewGroup
import android.webkit.RenderProcessGoneDetail
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.viewinterop.AndroidView
import androidx.webkit.WebViewAssetLoader
import androidx.webkit.WebViewClientCompat

internal const val DYSTOPIA_ORIGIN = "https://appassets.androidplatform.net"
private fun buildStartUrl(saveStore: GameSaveStore): String {
    val checkpoint = saveStore.checkpoint()
    val startParameter = if (checkpoint == GameSaveStore.CHECKPOINT_POOL) "" else "&start=$checkpoint"
    return "$DYSTOPIA_ORIGIN/index.html?quality=${saveStore.quality()}$startParameter"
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
        update = onWebViewCreated,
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
    onRenderGone: () -> Unit,
    onStatus: (String) -> Unit,
    saveStore: GameSaveStore
): WebView {
    val assetLoader = WebViewAssetLoader.Builder()
        .addPathHandler("/", WebViewAssetLoader.AssetsPathHandler(context))
        .build()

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

        webViewClient = object : WebViewClientCompat() {
            override fun shouldInterceptRequest((€€€€€€€€€€€€€€€Ù¥•Üè]•‰Y¥•Ü°(€€€€€€€€€€€€€€€É•ÅÕ•ÍÐè]•‰I•Í½ÕÉ•I•ÅÕ•ÍÐ(€€€€€€€€€€€€¤è]•‰I•Í½ÕÉ•I•ÍÁ½¹Í”üì(€€€€€€€€€€€€€€€É•ÑÕÉ¸…ÍÍ•Ñ1½…‘•È¹Í¡½Õ±‘%¹Ñ•É•ÁÑI•ÅÕ•ÍÐ¡É•ÅÕ•ÍÐ¹ÕÉ°¤(€€€€€€€€€€€€€€€€€€€€üèÍÕÁ•È¹Í¡½Õ±‘%¹Ñ•É•ÁÑI•ÅÕ•ÍÐ¡Ù¥•Ü°É•ÅÕ•ÍÐ¤(€€€€€€€€€€€ô((€€€€€€€€€€€½Ù•ÉÉ¥‘”™Õ¸Í¡½Õ±‘=Ù•ÉÉ¥‘•UÉ±1½…‘¥¹œ (€€€€€€€€€€€€€€€Ù¥•Üè]•‰Y¥•Ü°(€€€€€€€€€€€€€€€É•ÅÕ•ÍÐè]•‰I•Í½ÕÉ•I•ÅÕ•ÍÐ(€€€€€€€€€€€€¤è	½½±•…¸€ô€…¥ÍQÉÕÍÑ•‘…µ•UÉ¤¡É•ÅÕ•ÍÐ¹ÕÉ°¤((€€€€€€€€€€€½Ù•ÉÉ¥‘”™Õ¸½¹A…•¥¹¥Í¡•¡Ù¥•Üè]•‰Y¥•Ü°ÕÉ°èMÑÉ¥¹œ¤ì(€€€€€€€€€€€€€€€ÍÕÁ•È¹½¹A…•¥¹¥Í¡•¡Ù¥•Ü°ÕÉ°¤(€€€€€€€€€€€€€€€¥˜€¡¥ÍQÉÕÍÑ•‘…µ•UÉ¤¡UÉ¤¹Á…ÉÍ”¡ÕÉ°¤¤¤ì(€€€€€€€€€€€€€€€€€€€ÉÕ¹…Ñ¡¥¹œì(€€€€€€€€€€€€€€€€€€€€€€€Ù…°ÍÉ¥ÁÐ€ô½¹Ñ•áÐ¹…ÍÍ•ÑÌ¹½Á•¸ ‰¹…Ñ¥Ù”½µ½‰¥±”µ½¹ÑÉ½±Ì¹©Ìˆ¤(€€€€€€€€€€€€€€€€€€€€€€€€€€€€¹‰Õ™™•É•‘I•…‘•È ¤(€€€€€€€€€€€€€€€€€€€€€€€€€€€€¹ÕÍ”ì¥Ð¹É•…‘Q•áÐ ¤ô(€€€€€€€€€€€€€€€€€€€€€€€Ù¥•Ü¹•Ù…±Õ…Ñ•)…Ù…ÍÉ¥ÁÐ¡ÍÉ¥ÁÐ°¹Õ±°¤(€€€€€€€€€€€€€€€€€€€€€€€½¹MÑ…ÑÕÌ ‰É•…‘äˆ¤(€€€€€€€€€€€€€€€€€€€ô¹½¹…¥±ÕÉ”ì•ÉÉ½È€´ø(€€€€€€€€€€€€€€€€€€€€€€€½¹MÑ…ÑÕÌ ‰•ÉÉ½Èèµ½‰¥±”½¹ÑÉ½±Ì½Õ±¹½Ð¥¹¥Ñ¥…±¥Í”è€‘í•ÉÉ½È¹µ•ÍÍ…•ôˆ¤(€€€€€€€€€€€€€€€€€€€ô(€€€€€€€€€€€€€€€ô(€€€€€€€€€€€ô((€€€€€€€€€€€½Ù•ÉÉ¥‘”™Õ¸½¹I••¥Ù•‘ÉÉ½È (€€€€€€€€€€€€€€€Ù¥•Üè]•‰Y¥•Ü°(€€€€€€€€€€€€€€€É•ÅÕ•ÍÐè]•‰I•Í½ÕÉ•I•ÅÕ•ÍÐ°(€€€€€€€€€€€€€€€•ÉÉ½Èè…¹‘É½¥¹Ý•‰­¥Ð¹]•‰I•Í½ÕÉ•ÉÉ½È(€€€€€€€€€€€€¤ì(€€€€€€€€€€€€€€€ÍÕÁ•È¹½¹I••¥Ù•‘ÉÉ½È¡Ù¥•Ü°É•ÅÕ•ÍÐ°•ÉÉ½È¤(€€€€€€€€€€€€€€€¥˜€¡É•ÅÕ•ÍÐ¹¥Í½É5…¥¹É…µ”¤ì(€€€€€€€€€€€€€€€€€€€½¹MÑ…ÑÕÌ ‰•ÉÉ½Èè€‘í•ÉÉ½È¹‘•ÍÉ¥ÁÑ¥½¹ôˆ¤(€€€€€€€€€€€€€€€ô(€€€€€€€€€€€ô((€€€€€€€€€€€½Ù•ÉÉ¥‘”™Õ¸½¹I•¹‘•ÉAÉ½•ÍÍ½¹” (€€€€€€€€€€€€€€€Ù¥•Üè]•‰Y¥•Ü°(€€€€€€€€€€€€€€€‘•Ñ…¥°èI•¹‘•ÉAÉ½•ÍÍ½¹••Ñ…¥°(€€€€€€€€€€€€¤è	½½±•…¸ì(€€€€€€€€€€€€€€€½¹MÑ…ÑÕÌ ‰I•¹‘•É•ÈÍÑ½ÁÁ•ìÉ•ÍÑ½É¥¹œÑ¡”…µ—Š˜ˆ¤(€€€€€€€€€€€€€€€€¡Ù¥•Ü¹Á…É•¹Ð…ÌüY¥•ÝÉ½ÕÀ¤ü¹É•µ½Ù•Y¥•Ü¡Ù¥•Ü¤(€€€€€€€€€€€€€€€€¡Ù¥•Ü¹Ñ…œ…Ìü…µ•5•ÍÍ…•	É¥‘”¤ü¹±½Í” ¤(€€€€€€€€€€€€€€€Ù¥•Ü¹Ñ…œ€ô¹Õ±°(€€€€€€€€€€€€€€€Ù¥•Ü¹ÍÑ½Á1½…‘¥¹œ ¤(€€€€€€€€€€€€€€€Ù¥•Ü¹‘•ÍÑÉ½ä ¤(€€€€€€€€€€€€€€€½¹I•¹‘•É•É½¹” ¤(€€€€€€€€€€€€€€€É•ÑÕÉ¸ÑÉÕ”(€€€€€€€€€€€ô(€€€€€€€ô((€€€€€€€Ý•‰¡É½µ•±¥•¹Ð€ô]•‰¡É½µ•±¥•¹Ð ¤(€€€€€€€±½…‘UÉ°¡‰Õ¥±‘MÑ…ÉÑUÉ°¡Í…Ù•MÑ½É”¤¤(€€€ô((€€€½¹]•‰Y¥•ÝÉ•…Ñ•¡Ý•‰Y¥•Ü¤(€€€É•ÑÕÉ¸Ý•‰Y¥•Ü)ô()ÁÉ¥Ù…Ñ”™Õ¸¥ÍQÉÕÍÑ•‘…µ•UÉ¤¡ÕÉ¤èUÉ¤¤è	½½±•…¸€ô(€€€ÕÉ¤¹Í¡•µ”€ôô€‰¡ÑÑÁÌˆ€˜˜ÕÉ¤¹¡½ÍÐ€ôô€‰…ÁÁ…ÍÍ•ÑÌ¹…¹‘É½¥‘Á±…Ñ™½É´¹¹•Ðˆ(
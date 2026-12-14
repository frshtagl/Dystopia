package com.dystopia.game

import android.content.pm.ActivityInfo
import android.os.Bundle
import android.view.WindowManager
import android.webkit.WebView
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.compose.runtime.key

class MainActivity : ComponentActivity() {
    private var activeWebView: WebView? = null
    private lateinit var saveStore: GameSaveStore

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        saveStore = GameSaveStore(applicationContext)
        requestedOrientation = ActivityInfo.SCREEN_ORIENTATION_LANDSCAPE
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        WindowCompat.setDecorFitsSystemWindows(window, false)
        hideSystemBars()

        setContent {
            MaterialTheme {
                var rendererGeneration by remember { mutableIntStateOf(0) }
                var status by remember { mutableStateOf("Preparing the pool…") }

                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .background(Color(0xFF11110F))
                ) {
                    key(rendererGeneration) {
                        DystopiaWebView(
                            modifier = Modifier.fillMaxSize(),
                            onWebViewCreated = { activeWebView = it },
                            onRendererGone = {
                                status = "Restoring the game renderer…"
                                rendererGeneration += 1
                            },
                            onStatus = { status = it },
                            saveStore = saveStore
                        )
                    }

                    if (status != "ready" && status != "fieldlog-ready") {
                        Box(
                            modifier = Modifier
                                .fillMaxSize()
                                .background(Color(0xF011110F)),
                            contentAlignment = Alignment.Center
                        ) {
                            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                                Text(
                                    text = "DYSTOPIA",
                                    color = Color(0xFFE6C18B),
                                    fontSize = 28.sp,
                                    fontWeight = FontWeight.Light,
                                    letterSpacing = 7.sp
                                )
                                Spacer(Modifier.height(12.dp))
                                Text(status.removePrefix("error: "), color = Color(0xFFB9B1A5))
                                if (status.startsWith("error:")) {
                                    Spacer(Modifier.height(16.dp))
                                    Button(onClick = { rendererGeneration += 1 }) {
                                        Text("Retry")
                                    }
                                }
                            }
                        }
                    }
                }

                BackHandler {
                    val view = activeWebView
                    if (view == null) {
                        finish()
                    } else {
                        view.evaluateJavascript(
                            """(() => {
                                const panel = document.getElementById('panel');
                                if (panel && !panel.hidden) {
                                    document.getElementById('close')?.click();
                                    return 'handled';
                                }
                                if (document.body.classList.contains('active')) {
                                    document.dispatchEvent(new KeyboardEvent('keydown', {
                                        key: 'Escape', code: 'Escape', bubbles: true
                                    }));
                                    return 'paused';
                                }
                                return 'exit';
                            })()""".trimIndent()
                        ) { result ->
                            if (result == "\"exit\"") finish()
                        }
                    }
                }
            }
        }
    }

    override fun onResume() {
        super.onResume()
        activeWebView?.onResume()
    }

    override fun onPause() {
        activeWebView?.onPause()
        super.onPause()
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (hasFocus) hideSystemBars()
    }

    override fun onDestroy() {
        activeWebView?.let { view ->
            if (view.tag != null) {
                (view.tag as? GameMessageBridge)?.close()
                view.tag = null
                view.stopLoading()
                view.destroy()
            }
        }
        activeWebView = null
        super.onDestroy()
    }

    private fun hideSystemBars() {
        WindowInsetsControllerCompat(window, window.decorView).apply {
            hide(WindowInsetsCompat.Type.systemBars())
            systemBarsBehavior =
                WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
        }
    }
}

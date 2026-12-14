package com.dystopia.game

import android.content.ContentValues
import android.content.Context
import android.net.Uri
import android.os.Environment
import android.provider.MediaStore
import android.util.Base64
import java.io.OutputStream
import java.util.concurrent.Executors
import java.util.regex.Pattern
import org.json.JSONObject

/** Streams the WebGL game's HUD-free JPEG into Pictures/DYSTOPIA without broad storage permissions. */
class NativePhotoStore(
    context: Context,
    private val onSaved: (Uri, String, Long) -> Unit,
    private val onError: (String) -> Unit
) {
    private data class Transfer(
        val uri: Uri,
        val output: OutputStream,
        val expectedBytes: Long,
        val displayName: String,
        var writtenBytes: Long = 0,
        var nextIndex: Int = 0
    )

    private val resolver = context.contentResolver
    private val worker = Executors.newSingleThreadExecutor { runnable ->
        Thread(runnable, "dystopia-photo-export").apply { isDaemon = true }
    }
    private val transfers = mutableMapOf<String, Transfer>()

    fun handle(type: String, payload: JSONObject) {
        worker.execute {
            runCatching {
                when (type) {
                    "photo-start" -> begin(payload)
                    "photo-chunk" -> append(payload)
                    "photo-complete" -> complete(payload)
                    "photo-error" -> cancel(payload.optString("id"), "Web photo capture failed")
                }
            }.onFailure { error ->
                val id = payload.optString("id")
                cancelInternal(id)
                onError(error.message ?: "Unknown photo error")
            }
        }
    }

    private fun begin(payload: JSONObject) {
        val id = payload.optString("id")
        require(ID_PATTERN.matcher(id).matches()) { "Invalid photo transfer ID" }
        require(!transfers.containsKey(id)) { "Duplicate photo transfer" }
        require(transfers.isEmpty()) { "A photo is already being exported" }

        val expectedBytes = payload.optLong("size", -1L)
        require(expectedBytes in 1..MAX_PHOTO_BYTES) { "Photo exceeds the 16 MiB export limit" }
        val mime = payload.optString("mime", "image/jpeg")
        require(mime == "image/jpeg") { "Only JPEG photo exports are supported" }

        val fileName = safeFileName(payload.optString("filename", "DYSTOPIA.jpg"))
        val values = ContentValues().apply {
            put(MediaStore.Images.Media.DISPLAY_NAME, fileName)
            put(MediaStore.Images.Media.MIME_TYPE, "image/jpeg")
            put(
                MediaStore.Images.Media.RELATIVE_PATH,
                "${Environment.DIRECTORY_PICTURES}/DYSTOPIA"
            )
            put(MediaStore.Images.Media.IS_PENDING, 1)
        }

        val uri = resolver.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, values)
            ?: error("Android could not create the photo file")
        val output = resolver.openOutputStream(uri, "w") ?: run {
            resolver.delete(uri, null, null)
            error("Android could not open the photo file")
        }
        transfers[id] = Transfer(uri, output, expectedBytes, fileName)
    }

    private fun append(payload: JSONObject) {
        val id = payload.optString("id")
        val transfer = transfers[id] ?: error("Photo transfer was not started")
        val index = payload.optInt("index", -1)
        require(index == transfer.nextIndex) { "Photo chunks arrived out of order" }

        val encoded = payload.optString("data")
        require(encoded.isNotEmpty() && encoded.length <= MAX_ENCODED_CHUNK) {
            "Invalid photo chunk size"
        }
        val bytes = Base64.decode(encoded, Base64.DEFAULT)
        require(bytes.size <= MAX_RAW_CHUNK) { "Photo chunk exceeds the allowed size" }
        require(transfer.writtenBytes + bytes.size <= transfer.expectedBytes) {
            "Photo data exceeds the declared file size"
        }

        transfer.output.write(bytes)
        transfer.writtenBytes += bytes.size
        transfer.nextIndex += 1
    }

    private fun complete(payload: JSONObject) {
        val id = payload.optString("id")
        val transfer = transfers[id] ?: error("Photo transfer was not started")
        require(transfer.writtenBytes == transfer.expectedBytes) { "Photo transfer was incomplete" }

        transfer.output.flush()
        transfer.output.close()
        val updated = resolver.update(
            transfer.uri,
            ContentValues().apply { put(MediaStore.Images.Media.IS_PENDING, 0) },
            null,
            null
        )
        require(updated == 1) { "Android could not publish the photo" }
        transfers.remove(id)
        onSaved(transfer.uri, transfer.displayName, transfer.expectedBytes)
    }

    private fun cancel(id: String, message: String) {
        cancelInternal(id)
        onError(message)
    }

    private fun cancelInternal(id: String) {
        val transfer = transfers.remove(id) ?: return
        runCatching { transfer.output.close() }
        runCatching { resolver.delete(transfer.uri, null, null) }
    }

    fun close() {
        worker.execute {
            transfers.keys.toList().forEach(::cancelInternal)
        }
        worker.shutdown()
    }

    private fun safeFileName(candidate: String): String {
        val leaf = candidate.substringAfterLast('/').substringAfterLast('\\')
        val cleaned = leaf.replace(Regex("[^A-Za-z0-9._-]"), "_").take(80)
            .ifBlank { "DYSTOPIA-${System.currentTimeMillis()}" }
        return if (cleaned.endsWith(".jpg", ignoreCase = true) ||
            cleaned.endsWith(".jpeg", ignoreCase = true)
        ) cleaned else "$cleaned.jpg"
    }

    companion object {
        private const val MAX_PHOTO_BYTES = 16L * 1024L * 1024L
        private const val MAX_RAW_CHUNK, = 48 * 1024
        private const val MAX_ENCODED_CHUNK = 70_000
        private val ID_PATTERN = Pattern.compile("[A-Za-z0-9_-]{8,80}")
    }
}

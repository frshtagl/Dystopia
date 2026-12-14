package com.dystopia.game

import android.content.Context
import android.net.Uri
import org.json.JSONArray
import org.json.JSONObject

/** Small, versioned local save store. No account, network, or storage permission is required. */
class GameSaveStore(context: Context) {
    private val preferences = context.applicationContext.getSharedPreferences(
        PREFERENCES_NAME,
        Context.MODE_PRIVATE
    )

    data class PhotoRecord(
        val uri: String,
        val displayName: String,
        val bytes: Long,
        val createdAt: Long,
        val checkpoint: String
    )

    fun checkpoint(): String = preferences.getString(KEY_CHECKPOINT, CHECKPOINT_POOL)
        ?.takeIf { it in ALLOWED_CHECKPOINTS } ?: CHECKPOINT_POOL

    fun saveCheckpoint(value: String) {
        if (value !in ALLOWED_CHECKPOINTS) return
        preferences.edit()
            .putString(KEY_CHECKPOINT, value)
            .putLong(KEY_UPDATED_AT, System.currentTimeMillis())
            .apply()
    }

    fun quality(): String = preferences.getString(KEY_QUALITY, QUALITY_LOW)
        ?.takeIf { it in ALLOWED_QUALITIES } ?: QUALITY_LOW

    fun saveQuality(value: String) {
        if (value !in ALLOWED_QUALITIES) return
        preferences.edit()
            .putString(KEY_QUALITY, value)
            .putLong(KEY_UPDATED_AT, System.currentTimeMillis())
            .apply()
    }

    @Synchronized
    fun recordPhoto(uri: Uri, displayName: String, bytes: Long) {
        val existing = runCatching {
            JSONArray(preferences.getString(KEY_PHOTOS, "[]") ?: "[]")
        }.getOrElse { JSONArray() }

        val updated = JSONArray().put(
            JSONObject()
                .put("uri", uri.toString())
                .put("displayName", displayName)
                .put("bytes", bytes)
                .put("createdAt", System.currentTimeMillis())
                .put("checkpoint", checkpoint())
        )

        // Bound metadata growth; the actual JPEGs remain in MediaStore/Pictures/DYSTOPIA.
        for (index in 0 until minOf(existing.length(), MAX_PHOTO_RECORDS - 1)) {
            existing.optJSONObject(index)?.let { updated.put(it) }
        }

        preferences.edit().putString(KEY_PHOTOS, updated.toString()).apply()
    }

    fun photoRecords(): List<PhotoRecord> {
        val array = runCatching {
            JSONArray(preferences.getString(KEY_PHOTOS, "[]") ?: "[]")
        }.getOrElse { JSONArray() }

        return buildList {
            for (index in 0 until array.length()) {
                val item = array.optJSONObject(index) ?: continue
                val uri = item.optString("uri")
                if (uri.isBlank()) continue
                add(
                    PhotoRecord(
                        uri = uri,
                        displayName = item.optString("displayName", "DYSTOPIA.jpg"),
                        bytes = item.optLong("bytes", 0L),
                        createdAt = item.optLong("createdAt", 0L),
                        checkpoint = item.optString("checkpoint", CHECKPOINT_POOL)
                            .takeIf { it in ALLOWED_CHECKPOINTS } ?: CHECKPOINT_POOL
                    )
                )
            }
        }
    }

    companion object {
        const val CHECKPOINT_POOL = "pool"
        private const val PREFERENCES_NAME = "dystopia_local_save_v1"
        private const val KEY_CHECKPOINT = "last_checkpoint"
        private const val KEY_QUALITY = "graphics_quality"
        private const val KEY_PHOTOS = "photo_records"
        private const val KEY_UPDATED_AT = "updated_at"
        private const val MAX_PHOTO_RECORDS = 200

        private const val QUALITY_LOW = "low"
        private val ALLOWED_QUALITIES = setOf("low", "balanced", "high", "ultra")
        private val ALLOWED_CHECKPOINTS = setOf(
            CHECKPOINT_POOL, "filters", "showers", "basin2", "splash", "gallery2", "iris"
        )
    }
}

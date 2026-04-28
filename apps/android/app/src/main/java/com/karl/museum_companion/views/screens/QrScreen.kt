package com.karl.museum_companion.views.screens

import androidx.compose.runtime.*
import androidx.compose.ui.platform.LocalContext
import com.karl.museum_companion.services.AudioManager
import org.json.JSONObject

@Composable
fun QrScreen(onBack: () -> Unit = {}) {
    val context = LocalContext.current
    var scannedStop by remember { mutableStateOf<JSONObject?>(null) }
    var isPlayerVisible by remember { mutableStateOf(false) }
    var isManualInputVisible by remember { mutableStateOf(false) }

    val collectionJson = remember { loadJson(context) }

    if (isPlayerVisible && scannedStop != null) {
        ArtworkPlayerScreen(
            stop = scannedStop!!,
            onBack = {
                AudioManager.stop()
                isPlayerVisible = false
                scannedStop = null
            }
        )
    } else if (isManualInputVisible) {
        ManualCodeScreen(
            onBack = { isManualInputVisible = false },
            onCodeSubmit = { code ->
                val stop = findStopById(collectionJson, code)
                if (stop != null) {
                    scannedStop = stop
                    isPlayerVisible = true
                    isManualInputVisible = false
                }
            }
        )
    } else {
        QrScannerScreen(
            onBackClick = onBack,
            onQrScanned = { qrData ->
                try {
                    val stop = if (qrData.trim().startsWith("{")) {
                        JSONObject(qrData)
                    } else {
                        findStopById(collectionJson, qrData.trim())
                    }

                    if (stop != null) {
                        scannedStop = stop
                        isPlayerVisible = true
                    }
                } catch (e: Exception) { }
            },
            onManualInputClick = { isManualInputVisible = true }
        )
    }
}

private fun findStopById(collection: JSONObject, id: String): JSONObject? {
    val stops = collection.optJSONArray("stops") ?: return null
    for (i in 0 until stops.length()) {
        val stop = stops.getJSONObject(i)
        if (stop.optString("id") == id || stop.optString("image") == id) {
            return stop
        }
    }
    return null
}

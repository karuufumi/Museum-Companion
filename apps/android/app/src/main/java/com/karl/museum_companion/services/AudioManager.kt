package com.karl.museum_companion.services

import android.content.Context
import android.media.MediaPlayer

object AudioManager {

    private var mediaPlayer: MediaPlayer? = null
    private var currentId: String? = null

    // ▶️ PLAY / TOGGLE
    fun play(context: Context, id: String, path: String) {

        // toggle pause if same audio
        if (currentId == id) {
            mediaPlayer?.pause()
            currentId = null
            return
        }

        // stop previous
        mediaPlayer?.stop()
        mediaPlayer?.release()

        val afd = context.assets.openFd(path)

        mediaPlayer = MediaPlayer().apply {
            setDataSource(afd.fileDescriptor, afd.startOffset, afd.length)
            prepare()
            start()

            setOnCompletionListener {
                currentId = null
            }
        }

        currentId = id
    }

    // ⏩ SEEK FORWARD (+10s)
    fun seekForward(ms: Int = 10000) {
        mediaPlayer?.let { mp ->
            val newPos = (mp.currentPosition + ms).coerceAtMost(mp.duration)
            mp.seekTo(newPos)
        }
    }

    // ⏪ SEEK BACKWARD (-10s)
    fun seekBackward(ms: Int = 10000) {
        mediaPlayer?.let { mp ->
            val newPos = (mp.currentPosition - ms).coerceAtLeast(0)
            mp.seekTo(newPos)
        }
    }

    // 🎯 SEEK TO POSITION
    fun seekTo(position: Int) {
        mediaPlayer?.seekTo(position)
    }

    // ⏱ CURRENT TIME
    fun getCurrentPosition(): Int {
        return mediaPlayer?.currentPosition ?: 0
    }

    // ⏱ TOTAL DURATION
    fun getDuration(): Int {
        return mediaPlayer?.duration ?: 1
    }

    // ⏹ STOP
    fun stop() {
        mediaPlayer?.stop()
        mediaPlayer?.release()
        mediaPlayer = null
        currentId = null
    }

    fun isPlaying(id: String): Boolean {
        return currentId == id
    }
}
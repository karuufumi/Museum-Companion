package com.karl.museum_companion.views.screens

import android.graphics.Bitmap
import android.graphics.drawable.BitmapDrawable
import android.os.Environment
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.karl.museum_companion.services.AudioManager
import com.karl.museum_companion.services.generateQRCode
import kotlinx.coroutines.delay
import org.json.JSONObject
import java.io.File
import java.io.FileOutputStream

// =========================
// MODE
// =========================
enum class PlayerMode {
    PLAYER,
    TRANSCRIPT,
    QR,
    PICTURES
}

// =========================
// SCREEN
// =========================
@Composable
fun ArtworkPlayerScreen(
    stop: JSONObject,
    onBack: () -> Unit
) {

    val context = LocalContext.current

    val id = stop.optString("id")
    val title = stop.optString("title")
    val artist = stop.optString("artist")
    val location = stop.optString("location")
    val image = stop.optString("image")
    val audio = stop.optJSONObject("audio")?.optString("file")

    var mode by remember { mutableStateOf(PlayerMode.PLAYER) }
    var showQR by remember { mutableStateOf(false) }

    var isPlaying by remember { mutableStateOf(false) }
    var currentPosition by remember { mutableStateOf(0) }
    var duration by remember { mutableStateOf(1) }

    // 🔄 update progress
    LaunchedEffect(isPlaying) {
        while (isPlaying) {
            currentPosition = AudioManager.getCurrentPosition()
            duration = AudioManager.getDuration()
            delay(500)
        }
    }

    Box(modifier = Modifier.fillMaxSize()) {

        Column(modifier = Modifier.fillMaxSize()) {

            // IMAGE HEADER (hidden in picture mode)
            if (mode != PlayerMode.PICTURES) {
                Box {
                    Image(
                        painter = painterResource(getImageRes(image)),
                        contentDescription = null,
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(260.dp),
                        contentScale = ContentScale.Crop
                    )

                    IconButton(
                        onClick = {
                            AudioManager.stop()
                            onBack()
                        },
                        modifier = Modifier.padding(16.dp)
                    ) {
                        Icon(Icons.Default.ArrowBack, null)
                    }
                }
            }

            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .background(Color.White)
                    .padding(16.dp)
            ) {

                when (mode) {

                    // =========================
                    // 🎧 PLAYER
                    // =========================
                    PlayerMode.PLAYER -> {

                        Text("Artwork")
                        Text(title, fontSize = 28.sp)
                        Text(artist)
                        Text(location)

                        Spacer(Modifier.height(20.dp))

                        Slider(
                            value = currentPosition.toFloat(),
                            onValueChange = {
                                AudioManager.seekTo(it.toInt())
                                currentPosition = it.toInt()
                            },
                            valueRange = 0f..duration.toFloat()
                        )

                        Row(
                            horizontalArrangement = Arrangement.SpaceBetween,
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Text(formatTime(currentPosition))
                            Text(formatTime(duration - currentPosition))
                        }

                        Spacer(Modifier.height(20.dp))

                        Row(
                            horizontalArrangement = Arrangement.SpaceEvenly,
                            modifier = Modifier.fillMaxWidth()
                        ) {

                            Icon(Icons.Default.SkipPrevious, null)

                            IconButton(onClick = { AudioManager.seekBackward() }) {
                                Icon(Icons.Default.Replay10, null)
                            }

                            IconButton(onClick = {
                                if (isPlaying) {
                                    AudioManager.stop()
                                } else {
                                    if (audio != null) {
                                        AudioManager.play(context, id, audio)
                                    }
                                }
                                isPlaying = !isPlaying
                            }) {
                                Icon(
                                    if (isPlaying) Icons.Default.Pause else Icons.Default.PlayArrow,
                                    null,
                                    modifier = Modifier.size(48.dp)
                                )
                            }

                            IconButton(onClick = { AudioManager.seekForward() }) {
                                Icon(Icons.Default.Forward10, null)
                            }

                            Icon(Icons.Default.SkipNext, null)
                        }
                    }

                    // =========================
                    // 📝 TRANSCRIPT
                    // =========================
                    PlayerMode.TRANSCRIPT -> {

                        val transcriptArray = stop
                            .optJSONObject("transcript")
                            ?.optJSONArray("text")

                        Text(title, fontSize = 24.sp)

                        Spacer(Modifier.height(12.dp))

                        if (transcriptArray != null) {
                            for (i in 0 until transcriptArray.length()) {
                                Text(
                                    text = transcriptArray.getString(i),
                                    modifier = Modifier.padding(bottom = 10.dp)
                                )
                            }
                        }
                    }

                    // =========================
                    // 🖼 PICTURES
                    // =========================
                    PlayerMode.PICTURES -> {

                        val painter = painterResource(getImageRes(image))

                        Image(
                            painter = painter,
                            contentDescription = null,
                            modifier = Modifier
                                .fillMaxWidth()
                                .aspectRatio(1f)
                                .clip(RoundedCornerShape(16.dp)),
                            contentScale = ContentScale.Crop
                        )

                        Spacer(Modifier.height(16.dp))

                        Text(title, fontSize = 26.sp)
                        Text(artist)

                        Spacer(Modifier.height(20.dp))

                        Row(
                            horizontalArrangement = Arrangement.SpaceEvenly,
                            modifier = Modifier.fillMaxWidth()
                        ) {

                            // DOWNLOAD
                            Column(
                                horizontalAlignment = Alignment.CenterHorizontally,
                                modifier = Modifier.clickable {

                                    val bitmap =
                                        (context.getDrawable(getImageRes(image)) as BitmapDrawable).bitmap

                                    val file = File(
                                        context.getExternalFilesDir(Environment.DIRECTORY_PICTURES),
                                        "$title.jpg"
                                    )

                                    FileOutputStream(file).use {
                                        bitmap.compress(Bitmap.CompressFormat.JPEG, 100, it)
                                    }
                                }
                            ) {
                                Icon(Icons.Default.Download, null)
                                Text("Download")
                            }

                            // FULLSCREEN (simple version)
                            Column(
                                horizontalAlignment = Alignment.CenterHorizontally,
                                modifier = Modifier.clickable {
                                    // you can later expand this to true fullscreen mode
                                }
                            ) {
                                Icon(Icons.Default.Fullscreen, null)
                                Text("Fullscreen")
                            }
                        }
                    }

                    PlayerMode.QR -> {
                        showQR = true
                    }
                }

                Spacer(Modifier.height(24.dp))

                // 🔘 ACTION ROW
                Row(
                    horizontalArrangement = Arrangement.SpaceEvenly,
                    modifier = Modifier.fillMaxWidth()
                ) {

                    Text(
                        "Pictures",
                        modifier = Modifier.clickable {
                            mode = PlayerMode.PICTURES
                        }
                    )

                    Text(
                        "Transcript",
                        modifier = Modifier.clickable {
                            mode = PlayerMode.TRANSCRIPT
                        }
                    )

                    Text(
                        "QR",
                        modifier = Modifier.clickable {
                            showQR = true
                        }
                    )
                }
            }
        }

        // =========================
        // 🔴 QR OVERLAY
        // =========================
        if (showQR) {

            val wiki = stop.optString("wiki")
            val qrBitmap = remember(wiki) { generateQRCode(wiki) }

            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .clickable { showQR = false }
            ) {

                Column(
                    modifier = Modifier
                        .align(Alignment.BottomCenter)
                        .fillMaxWidth()
                        .fillMaxHeight(0.5f)
                        .clip(RoundedCornerShape(topStart = 24.dp, topEnd = 24.dp))
                        .background(Color(0xFF9E3D45))
                        .padding(20.dp),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.Center
                ) {

                    Image(
                        bitmap = qrBitmap.asImageBitmap(),
                        contentDescription = null,
                        modifier = Modifier.size(200.dp)
                    )

                    Spacer(Modifier.height(12.dp))

                    Text(title, fontSize = 20.sp, color = Color.White)
                    Text(location, color = Color.White)
                }
            }
        }
    }
}

// =========================
// TIME FORMAT
// =========================
fun formatTime(ms: Int): String {
    val totalSeconds = ms / 1000
    val minutes = totalSeconds / 60
    val seconds = totalSeconds % 60
    return "%d:%02d".format(minutes, seconds)
}
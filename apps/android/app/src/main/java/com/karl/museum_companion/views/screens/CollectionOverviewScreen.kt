package com.karl.museum_companion.views.screens

import android.content.Context
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.AccessTime
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.karl.museum_companion.R
import org.json.JSONObject

// ---------------- JSON LOADER ----------------

fun loadJson(context: Context): JSONObject {
    return try {
        val json = context.assets.open("collection.json")
            .bufferedReader().use { it.readText() }
        JSONObject(json)
    } catch (e: Exception) {
        JSONObject("{}")
    }
}

// ---------------- IMAGE MAPPER ----------------

fun getImageRes(name: String): Int {
    return when (name) {
        "art1" -> R.drawable.art1
        "art2" -> R.drawable.art2
        "art3" -> R.drawable.art3
        "art4" -> R.drawable.art4
        "header_art" -> R.drawable.header_art
        else -> R.drawable.ic_launcher_background
    }
}

// ---------------- SCREEN ----------------

@Composable
fun CollectionOverviewScreen(
    onBack: () -> Unit = {},
    onStart: (JSONObject) -> Unit = {},
    onItemClick: (JSONObject) -> Unit = {}
) {

    val context = LocalContext.current
    val json = remember { loadJson(context) }

    val title = json.optString("title", "")
    val duration = json.optString("duration", "")
    val cover = json.optString("coverImage", "header_art")
    val stops = json.optJSONArray("stops")

    LazyColumn {

        // HEADER
        item {
            Box {
                Image(
                    painter = painterResource(getImageRes(cover)),
                    contentDescription = null,
                    contentScale = ContentScale.Crop,
                    modifier = Modifier
                        .fillMaxWidth()
                        .aspectRatio(16f / 9f)
                )

                IconButton(
                    onClick = onBack,
                    modifier = Modifier
                        .padding(16.dp)
                        .background(Color.Black.copy(alpha = 0.3f), RoundedCornerShape(50))
                ) {
                    Icon(
                        imageVector = Icons.AutoMirrored.Filled.ArrowBack,
                        contentDescription = "Back",
                        tint = Color.White
                    )
                }
            }
        }

        // TITLE
        item {
            Column(Modifier.padding(16.dp)) {

                Text(stringResource(R.string.trip), fontSize = 14.sp)

                Text(title, fontSize = 26.sp)

                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(Icons.Default.AccessTime, null)
                    Spacer(Modifier.width(6.dp))
                    Text(duration)
                }
            }
        }

        // START BUTTON
        item {
            Button(
                onClick = { onStart(json) },
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(16.dp)
            ) {
                Text(stringResource(R.string.start))
            }
        }

        // STOPS TITLE
        item {
            Text(
                stringResource(R.string.stops),
                modifier = Modifier.padding(16.dp),
                fontSize = 18.sp
            )
        }

        // STOPS LIST
        item {
            Column {
                if (stops != null) {
                    for (i in 0 until stops.length()) {

                        val stop = stops.getJSONObject(i)

                        val image = stop.optString("image")
                        val stopTitle = stop.optString("title")
                        val stopDuration = stop.optString("duration")
                        val location = stop.optString("location")

                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clickable { onItemClick(stop) }
                                .padding(horizontal = 16.dp, vertical = 8.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {

                            Image(
                                painter = painterResource(getImageRes(image)),
                                contentDescription = null,
                                modifier = Modifier
                                    .size(64.dp)
                                    .clip(RoundedCornerShape(12.dp)),
                                contentScale = ContentScale.Crop
                            )

                            Spacer(Modifier.width(12.dp))

                            Column(
                                modifier = Modifier.weight(1f)
                            ) {
                                Text(stopTitle, maxLines = 2)
                                Text("$stopDuration  $location")
                            }

                            IconButton(
                                onClick = { onItemClick(stop) }
                            ) {
                                Icon(Icons.Default.PlayArrow, null)
                            }
                        }
                    }
                }
            }
        }

        // RETURN TO HOME BUTTON
        item {
            OutlinedButton(
                onClick = onBack,
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp, vertical = 24.dp)
            ) {
                Text("Return to Home")
            }
        }
    }
}

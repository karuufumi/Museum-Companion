package com.karl.museum_companion.views.screens

import androidx.compose.foundation.Image
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowBack
import androidx.compose.material.icons.filled.BookmarkBorder
import androidx.compose.material.icons.filled.VolumeUp
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.*
import androidx.compose.ui.draw.clip
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import org.json.JSONObject
import com.karl.museum_companion.views.screens.getImageRes

@Composable
fun ArtworkDetailScreen(
    stop: JSONObject,
    allStops: List<JSONObject>,
    onBack: () -> Unit,
    onItemClick: (JSONObject) -> Unit = {},
    onPlayClick: (JSONObject) -> Unit = {} // 🔥 NEW
) {

    val id = stop.optString("id")
    val title = stop.optString("title")
    val location = stop.optString("location")
    val image = stop.optString("image")
    val transcriptArray = stop
        .optJSONObject("transcript")
        ?.optJSONArray("text")

    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp)
    ) {

        // 🔙 BACK
        IconButton(onClick = onBack) {
            Icon(Icons.Default.ArrowBack, null)
        }

        // 🖼 IMAGE
        Image(
            painter = painterResource(getImageRes(image)),
            contentDescription = null,
            modifier = Modifier
                .fillMaxWidth()
                .aspectRatio(1f)
                .clip(RoundedCornerShape(20.dp)),
            contentScale = ContentScale.Crop
        )

        Spacer(Modifier.height(16.dp))

        // TITLE
        Text(title, fontSize = 28.sp)

        Spacer(Modifier.height(6.dp))

        Text("Location: $location")

        Spacer(Modifier.height(12.dp))

        if (transcriptArray != null) {
            for (i in 0 until transcriptArray.length()) {
                Text(
                    text = transcriptArray.getString(i),
                    modifier = Modifier.padding(bottom = 10.dp)
                )
            }
        }

        Spacer(Modifier.height(16.dp))

        // 🔥 PLAY BUTTON → NAVIGATE
        Row(verticalAlignment = Alignment.CenterVertically) {

            TextButton(
                onClick = { onPlayClick(stop) }
            ) {
                Icon(Icons.Default.VolumeUp, null)
                Spacer(Modifier.width(6.dp))
                Text("Play description")
            }

            Spacer(Modifier.weight(1f))

            Icon(Icons.Default.BookmarkBorder, null)
            Spacer(Modifier.width(6.dp))
            Text("Save")
        }

        Spacer(Modifier.height(16.dp))

        // SEE MORE
        Text("See more", fontSize = 18.sp)

        Spacer(Modifier.height(12.dp))

        val other = allStops.firstOrNull { it.optString("id") != id }

        if (other != null) {

            val otherTitle = other.optString("title")
            val otherImage = other.optString("image")
            val otherDuration = other.optString("duration")
            val otherLocation = other.optString("location")

            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { onItemClick(other) }
            ) {

                Image(
                    painter = painterResource(getImageRes(otherImage)),
                    contentDescription = null,
                    modifier = Modifier
                        .size(80.dp)
                        .clip(RoundedCornerShape(12.dp)),
                    contentScale = ContentScale.Crop
                )

                Spacer(Modifier.width(12.dp))

                Column {
                    Text(otherTitle)
                    Text("$otherDuration  $otherLocation")
                }
            }
        }
    }
}
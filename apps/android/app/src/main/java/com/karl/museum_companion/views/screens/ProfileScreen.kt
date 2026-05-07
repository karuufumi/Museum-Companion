package com.karl.museum_companion.views.screens

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.karl.museum_companion.R
import com.karl.museum_companion.ui.theme.MuseumIvory
import com.karl.museum_companion.ui.theme.MuseumPrimary
import com.karl.museum_companion.ui.theme.MuseumText
import com.karl.museum_companion.ui.theme.SelectedGold

import androidx.compose.ui.tooling.preview.Preview

@Preview(showBackground = true)
@Composable
fun ProfileScreenPreview() {
    ProfileScreen()
}

@Composable
fun ProfileScreen(onLogout: () -> Unit = {}) {
    var activeSubScreen by remember { mutableStateOf<String?>(null) }

    Box(modifier = Modifier.fillMaxSize()) {
        when (activeSubScreen) {
            "saved_art" -> SavedArtworksScreen()
            "history" -> VisitHistoryScreen()
            "rewards" -> RewardsScreen()
            "saved_trips" -> SavedTripsScreen()
            else -> ProfileMainContent(
                onNavigate = { activeSubScreen = it },
                onLogout = onLogout
            )
        }

        if (activeSubScreen != null) {
            Text(
                text = "← Back",
                color = MuseumPrimary,
                fontWeight = FontWeight.Bold,
                modifier = Modifier
                    .align(Alignment.TopStart)
                    .padding(16.dp)
                    .clickable { activeSubScreen = null }
                    .background(Color.White.copy(alpha = 0.7f), RoundedCornerShape(8.dp))
                    .padding(8.dp)
            )
        }
    }
}

@Composable
fun ProfileMainContent(
    onNavigate: (String) -> Unit,
    onLogout: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(MuseumIvory)
            .padding(horizontal = 32.dp, vertical = 40.dp)
    ) {
        Text(
            text = "Profile",
            color = MuseumPrimary,
            fontSize = 34.sp,
            fontWeight = FontWeight.Bold,
            fontFamily = FontFamily.Serif
        )

        Spacer(modifier = Modifier.height(40.dp))

        // Profile Info Row
        Row(
            verticalAlignment = Alignment.CenterVertically,
            modifier = Modifier.fillMaxWidth()
        ) {
            // Avatar Placeholder (Circle with Profile Icon)
            Box(
                modifier = Modifier
                    .size(110.dp)
                    .clip(CircleShape)
                    .background(Color(0xFFD9D9D9)),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    painter = painterResource(id = R.drawable.profile),
                    contentDescription = "Avatar",
                    modifier = Modifier.size(65.dp),
                    tint = Color(0xFFC4C4C4) // Match the light outline look
                )
            }

            Spacer(modifier = Modifier.width(24.dp))

            Column {
                Text(
                    text = "NGUYEN VAN A",
                    fontSize = 26.sp,
                    fontWeight = FontWeight.ExtraBold,
                    color = Color.Black,
                    lineHeight = 30.sp
                )
                Text(
                    text = "NGUYENVANA@GMAIL.COM",
                    fontSize = 14.sp,
                    color = Color.Gray,
                    fontWeight = FontWeight.Medium
                )
                Text(
                    text = "POINT: 1920",
                    fontSize = 20.sp,
                    color = MuseumPrimary,
                    fontWeight = FontWeight.Bold,
                    modifier = Modifier.padding(top = 4.dp)
                )
            }
        }

        Spacer(modifier = Modifier.height(64.dp))

        // Menu Items
        val menuItems = listOf(
            "Saved Artworks" to "saved_art",
            "Visit History" to "history",
            "Rewards" to "rewards",
            "Saved Trips" to "saved_trips"
        )

        menuItems.forEach { (label, route) ->
            Text(
                text = label,
                fontSize = 24.sp,
                fontWeight = FontWeight.Bold,
                color = Color.Black,
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { onNavigate(route) }
                    .padding(vertical = 18.dp)
            )
        }

        Spacer(modifier = Modifier.weight(1f))

        // Logout Button
        Button(
            onClick = onLogout,
            modifier = Modifier
                .fillMaxWidth()
                .height(60.dp),
            colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF1F1A1B)),
            shape = RoundedCornerShape(16.dp)
        ) {
            Text(
                text = "Logout",
                color = Color.White,
                fontSize = 22.sp,
                fontWeight = FontWeight.Bold
            )
        }
    }
}

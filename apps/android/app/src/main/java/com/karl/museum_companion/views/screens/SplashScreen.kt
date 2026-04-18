package com.karl.museum_companion.views.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import com.karl.museum_companion.views.components.MuseumIvory
import com.karl.museum_companion.views.components.MuseumSealLogo
import kotlinx.coroutines.delay

@Composable
fun SplashScreen(onFinished: () -> Unit) {
    LaunchedEffect(Unit) {
        delay(1400)
        onFinished()
    }

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(MuseumIvory)
            .clickable { onFinished() },
        contentAlignment = Alignment.Center
    ) {
        MuseumSealLogo()
    }
}

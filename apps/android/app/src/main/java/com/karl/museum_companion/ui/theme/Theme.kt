package com.karl.museum_companion.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable

private val DarkColorScheme = darkColorScheme(
    primary = MuseumPrimary,
    secondary = MuseumMuted,
    background = MuseumSurface,
    surface = MuseumSurface,
    onPrimary = MuseumSurface,
    onBackground = MuseumOnSurface,
    onSurface = MuseumOnSurface
)

private val LightColorScheme = lightColorScheme(
    primary = MuseumPrimary,
    secondary = MuseumMuted,
    background = MuseumSurface,
    surface = MuseumSurface,
    onPrimary = MuseumSurface,
    onBackground = MuseumOnSurface,
    onSurface = MuseumOnSurface
)

@Composable
fun Museum_CompanionTheme(
    darkTheme: Boolean = false,
    dynamicColor: Boolean = false,
    content: @Composable () -> Unit
) {
    val colorScheme = when {
        darkTheme -> DarkColorScheme
        else -> LightColorScheme
    }

    MaterialTheme(
        colorScheme = colorScheme,
        typography = Typography,
        content = content
    )
}
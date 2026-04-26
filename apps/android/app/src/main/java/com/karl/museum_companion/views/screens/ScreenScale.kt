package com.karl.museum_companion.views.screens

import androidx.compose.runtime.Composable
import androidx.compose.runtime.Stable
import androidx.compose.runtime.remember
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.TextUnit
import androidx.compose.ui.unit.sp

@Stable
data class ScreenScale(
    val widthScale: Float,
    val heightScale: Float,
    val spacingScale: Float,
    val textScale: Float
)

@Composable
fun rememberScreenScale(
    baseWidthDp: Float = 360f,
    baseHeightDp: Float = 800f
): ScreenScale {
    val configuration = LocalConfiguration.current
    return remember(
        configuration.screenWidthDp,
        configuration.screenHeightDp,
        baseWidthDp,
        baseHeightDp
    ) {
        val width = (configuration.screenWidthDp / baseWidthDp).coerceIn(0.85f, 1.25f)
        val height = (configuration.screenHeightDp / baseHeightDp).coerceIn(0.85f, 1.2f)
        val spacing = ((width + height) / 2f).coerceIn(0.85f, 1.2f)
        val text = (width * 0.7f + height * 0.3f).coerceIn(0.9f, 1.2f)

        ScreenScale(
            widthScale = width,
            heightScale = height,
            spacingScale = spacing,
            textScale = text
        )
    }
}

fun ScreenScale.space(base: Dp): Dp = base * spacingScale

fun ScreenScale.width(base: Dp): Dp = base * widthScale

fun ScreenScale.height(base: Dp): Dp = base * heightScale

fun ScreenScale.text(base: TextUnit): TextUnit = (base.value * textScale).sp
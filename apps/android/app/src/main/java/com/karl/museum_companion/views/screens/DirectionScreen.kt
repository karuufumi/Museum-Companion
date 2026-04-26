package com.karl.museum_companion.views.screens

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.karl.museum_companion.views.components.MuseumBurgundy
import com.karl.museum_companion.views.components.MuseumIvory
import com.karl.museum_companion.views.components.MuseumPrimaryButton
import com.karl.museum_companion.views.components.MuseumText
import kotlin.math.min

@Composable
fun DirectionScreen(onBack: () -> Unit, onStart: () -> Unit) {
    val scale = rememberScreenScale()

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(MuseumIvory)
            .padding(horizontal = scale.space(10.dp), vertical = scale.space(18.dp))
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = "<",
                color = MuseumText,
                fontSize = scale.text(28.sp),
                modifier = Modifier
                    .clip(RoundedCornerShape(scale.space(8.dp)))
                    .clickable { onBack() }
                    .padding(horizontal = scale.space(6.dp), vertical = scale.space(2.dp))
            )
            Text(
                text = "Direction",
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(end = scale.width(30.dp)),
                textAlign = TextAlign.Center,
                color = MuseumBurgundy,
                fontFamily = FontFamily.Serif,
                fontWeight = FontWeight.Bold,
                fontSize = scale.text(46.sp)
            )
        }

        Spacer(modifier = Modifier.height(scale.space(12.dp)))

        MapPlaceholderCard(
            modifier = Modifier
                .fillMaxWidth()
                .weight(1f),
            scale = scale
        )

        Spacer(modifier = Modifier.height(scale.space(18.dp)))

        MuseumPrimaryButton(
            label = "Start",
            onClick = onStart,
            modifier = Modifier.fillMaxWidth()
        )
    }
}

@Composable
private fun MapPlaceholderCard(
    modifier: Modifier = Modifier,
    scale: ScreenScale
) {
    Box(
        modifier = modifier
            .clip(RoundedCornerShape(scale.space(12.dp)))
            .background(Color(0xFF172947))
    ) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            val width = size.width
            val height = size.height
            val minDimension = min(width, height)
            val corner = minDimension * 0.045f
            val primaryGridStroke = (minDimension * 0.0045f).coerceAtLeast(1f)
            val secondaryGridStroke = (minDimension * 0.0055f).coerceAtLeast(1.2f)

            drawRoundRect(
                brush = Brush.verticalGradient(
                    colors = listOf(Color(0xFF2C4772), Color(0xFF1A2E4E))
                ),
                cornerRadius = CornerRadius(corner, corner)
            )

            repeat(9) { index ->
                val x = width * (index + 1) / 10f
                drawLine(
                    color = Color(0xFF375885),
                    start = Offset(x, 0f),
                    end = Offset(x, height),
                    strokeWidth = primaryGridStroke
                )
            }

            repeat(8) { index ->
                val y = height * (index + 1) / 9f
                drawLine(
                    color = Color(0xFF244068),
                    start = Offset(0f, y),
                    end = Offset(width, y + minDimension * 0.05f),
                    strokeWidth = secondaryGridStroke
                )
            }

            val pinCenter = Offset(width * 0.64f, height * 0.42f)
            drawCircle(color = Color(0xFFD32F2F), radius = minDimension * 0.032f, center = pinCenter)
            drawCircle(color = Color.White, radius = minDimension * 0.013f, center = pinCenter)
        }

        Box(
            modifier = Modifier
                .align(Alignment.BottomStart)
                .fillMaxWidth()
                .background(Color(0xB10E1A2B))
                .padding(horizontal = scale.space(12.dp), vertical = scale.space(10.dp))
        ) {
            Column {
                Text(
                    text = "Ho Chi Minh City Fine Arts Museum",
                    color = Color.White,
                    fontSize = scale.text(14.sp),
                    fontWeight = FontWeight.SemiBold
                )
                Spacer(modifier = Modifier.height(scale.space(4.dp)))
                Text(
                    text = "Bao tang My thuat Thanh pho Ho Chi Minh",
                    color = Color(0xFFD1D8E2),
                    fontSize = scale.text(11.sp)
                )
            }
        }
    }
}

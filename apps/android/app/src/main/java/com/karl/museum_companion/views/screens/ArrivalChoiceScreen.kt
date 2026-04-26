package com.karl.museum_companion.views.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.karl.museum_companion.views.components.LanguageBadge
import com.karl.museum_companion.views.components.MuseumHeader
import com.karl.museum_companion.views.components.MuseumIvory
import com.karl.museum_companion.views.components.MuseumOutlineButton
import com.karl.museum_companion.views.components.MuseumPrimaryButton

@Composable
fun ArrivalChoiceScreen(onContinue: () -> Unit) {
    val scale = rememberScreenScale()

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(MuseumIvory)
            .padding(horizontal = scale.space(18.dp), vertical = scale.space(24.dp))
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(bottom = scale.space(56.dp))
        ) {
            MuseumHeader(title = "Welcome Traveler!")
            Spacer(modifier = Modifier.height(scale.height(24.dp)))
            Spacer(modifier = Modifier.weight(1f))

            MuseumOutlineButton(
                label = "I'm on my way/I'm at home  ->",
                onClick = onContinue,
                modifier = Modifier.fillMaxWidth()
            )
            Spacer(modifier = Modifier.height(scale.space(12.dp)))
            MuseumPrimaryButton(
                label = "I'm at the museum  ->",
                onClick = onContinue,
                modifier = Modifier.fillMaxWidth()
            )
        }

        LanguageBadge(modifier = Modifier.align(Alignment.BottomStart))
    }
}

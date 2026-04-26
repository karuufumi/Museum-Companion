package com.karl.museum_companion.views.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.karl.museum_companion.views.components.LanguageBadge
import com.karl.museum_companion.views.components.MuseumHeader
import com.karl.museum_companion.views.components.MuseumIvory
import com.karl.museum_companion.views.components.MuseumOutlineButton
import com.karl.museum_companion.views.components.MuseumPrimaryButton
import com.karl.museum_companion.views.components.MuseumText
import com.karl.museum_companion.views.components.UnderlineInput

@Composable
fun TicketScreen(
    ticketId: String,
    showError: Boolean,
    onTicketChange: (String) -> Unit,
    onRegister: () -> Unit,
    onSkip: () -> Unit
) {
    val scale = rememberScreenScale()

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(MuseumIvory)
            .padding(horizontal = scale.space(18.dp), vertical = scale.space(24.dp))
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .verticalScroll(rememberScrollState())
                .padding(bottom = scale.space(56.dp))
        ) {
            MuseumHeader(title = "Welcome back Nguyen Van A!")
            Spacer(modifier = Modifier.height(scale.height(48.dp)))

            Text(
                text = "Enter your Ticket Id",
                modifier = Modifier.fillMaxWidth(),
                textAlign = TextAlign.Center,
                color = MuseumText,
                fontFamily = FontFamily.Serif,
                fontWeight = FontWeight.Bold,
                fontSize = scale.text(41.sp),
                lineHeight = scale.text(44.sp)
            )
            Spacer(modifier = Modifier.height(scale.space(12.dp)))

            if (showError) {
                Text(
                    text = "Error!",
                    modifier = Modifier.fillMaxWidth(),
                    textAlign = TextAlign.Center,
                    color = Color(0xFFD22A2A),
                    fontWeight = FontWeight.Bold,
                    fontSize = scale.text(21.sp)
                )
                Text(
                    text = "Id is not available",
                    modifier = Modifier.fillMaxWidth(),
                    textAlign = TextAlign.Center,
                    color = Color(0xFFD22A2A),
                    fontWeight = FontWeight.Bold,
                    fontSize = scale.text(20.sp)
                )
                Spacer(modifier = Modifier.height(scale.space(8.dp)))
            } else {
                Spacer(modifier = Modifier.height(scale.height(44.dp)))
            }

            UnderlineInput(
                value = ticketId,
                onValueChange = onTicketChange,
                placeholder = "Enter it here",
                keyboardType = KeyboardType.Number
            )

            Spacer(modifier = Modifier.height(scale.height(30.dp)))
            MuseumPrimaryButton(
                label = "Register",
                onClick = onRegister,
                modifier = Modifier.fillMaxWidth()
            )
            Spacer(modifier = Modifier.height(scale.height(32.dp)))
            MuseumOutlineButton(
                label = "Skip",
                onClick = onSkip,
                modifier = Modifier.fillMaxWidth()
            )
        }

        LanguageBadge(modifier = Modifier.align(Alignment.BottomStart))
    }
}

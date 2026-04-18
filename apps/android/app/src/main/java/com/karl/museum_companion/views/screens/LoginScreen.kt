package com.karl.museum_companion.views.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.karl.museum_companion.views.components.LanguageBadge
import com.karl.museum_companion.views.components.MuseumHeader
import com.karl.museum_companion.views.components.MuseumIvory
import com.karl.museum_companion.views.components.MuseumOutlineButton
import com.karl.museum_companion.views.components.MuseumPrimaryButton
import com.karl.museum_companion.views.components.MuseumText
import com.karl.museum_companion.views.components.SocialCircle
import com.karl.museum_companion.views.components.UnderlineInput

@Composable
fun LoginScreen(
    emailOrPhone: String,
    password: String,
    onEmailOrPhoneChange: (String) -> Unit,
    onPasswordChange: (String) -> Unit,
    onLogin: () -> Unit,
    onGuestLogin: () -> Unit
) {
    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(MuseumIvory)
            .padding(horizontal = 18.dp, vertical = 24.dp)
    ) {
        Column(modifier = Modifier.fillMaxWidth()) {
            MuseumHeader(title = "Welcome Traveler!")
            Spacer(modifier = Modifier.height(24.dp))

            Text(
                text = "Login",
                modifier = Modifier.fillMaxWidth(),
                textAlign = TextAlign.Center,
                fontSize = 38.sp,
                fontFamily = FontFamily.Serif,
                fontWeight = FontWeight.ExtraBold,
                color = MuseumText
            )

            Spacer(modifier = Modifier.height(18.dp))

            UnderlineInput(
                value = emailOrPhone,
                onValueChange = onEmailOrPhoneChange,
                placeholder = "Email/Phone Number"
            )
            Spacer(modifier = Modifier.height(16.dp))
            UnderlineInput(
                value = password,
                onValueChange = onPasswordChange,
                placeholder = "Password",
                isPassword = true
            )

            Spacer(modifier = Modifier.height(10.dp))
            Text(
                text = "Forgot Password?",
                color = MuseumText,
                fontSize = 13.sp,
                modifier = Modifier.padding(start = 2.dp)
            )
            Spacer(modifier = Modifier.height(10.dp))
            Text(
                text = "Create Account",
                color = MuseumText,
                fontSize = 27.sp,
                fontFamily = FontFamily.Serif,
                fontWeight = FontWeight.Bold,
                modifier = Modifier.padding(start = 2.dp)
            )

            Spacer(modifier = Modifier.height(16.dp))
            Row(
                horizontalArrangement = Arrangement.spacedBy(24.dp),
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically
            ) {
                SocialCircle(label = "G")
                SocialCircle(label = "f")
                SocialCircle(label = "Z")
            }

            Spacer(modifier = Modifier.height(34.dp))
            MuseumPrimaryButton(
                label = "Login",
                onClick = onLogin,
                modifier = Modifier.fillMaxWidth()
            )
            Spacer(modifier = Modifier.height(14.dp))
            MuseumOutlineButton(
                label = "Login as guest",
                onClick = onGuestLogin,
                modifier = Modifier.fillMaxWidth()
            )
        }

        LanguageBadge(modifier = Modifier.align(Alignment.BottomStart))
    }
}

package com.karl.museum_companion.views.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

@Composable
fun MuseumSealLogo() {
    Box(
        contentAlignment = Alignment.Center,
        modifier = Modifier.size(252.dp)
    ) {
        Row(
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically,
            modifier = Modifier.fillMaxWidth()
        ) {
            LogoSideBar()
            LogoSideBar()
        }

        Box(
            modifier = Modifier
                .size(224.dp)
                .clip(CircleShape)
                .border(width = 6.dp, color = MuseumBurgundy, shape = CircleShape)
                .padding(20.dp),
            contentAlignment = Alignment.Center
        ) {
            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                Text(
                    text = "BAO TANG MY THUAT",
                    color = MuseumBurgundy,
                    fontSize = 14.sp,
                    fontWeight = FontWeight.Bold,
                    letterSpacing = 0.4.sp
                )
                Spacer(modifier = Modifier.height(10.dp))
                Box(
                    modifier = Modifier
                        .size(width = 126.dp, height = 86.dp)
                        .border(2.dp, MuseumBurgundy, RoundedCornerShape(10.dp)),
                    contentAlignment = Alignment.Center
                ) {
                    Text(
                        text = "MUSEUM",
                        color = MuseumBurgundy,
                        fontFamily = FontFamily.Serif,
                        fontWeight = FontWeight.Bold,
                        fontSize = 20.sp
                    )
                }
                Spacer(modifier = Modifier.height(10.dp))
                Text(
                    text = "HO CHI MINH CITY FINE ARTS MUSEUM",
                    color = MuseumBurgundy,
                    fontSize = 8.sp,
                    fontWeight = FontWeight.Bold,
                    textAlign = TextAlign.Center,
                    lineHeight = 11.sp
                )
            }
        }
    }
}

@Composable
private fun LogoSideBar() {
    Box(
        modifier = Modifier
            .size(width = 20.dp, height = 78.dp)
            .clip(RoundedCornerShape(10.dp))
            .background(MuseumBurgundy)
    )
}

@Composable
fun MuseumHeader(title: String) {
    val screenWidth = LocalConfiguration.current.screenWidthDp.toFloat()
    val headerSize = (screenWidth * 0.072f).coerceIn(24f, 32f).sp
    val headerLineHeight = (headerSize.value * 1.1f).sp
    val subtitleSize = (screenWidth * 0.056f).coerceIn(19f, 27f).sp
    val subtitleLineHeight = (subtitleSize.value * 1.14f).sp
    val dividerWidth = (screenWidth * 0.28f).coerceIn(90f, 120f).dp

    Column {
        Text(
            text = "Bao tang My Thuat",
            color = MuseumBurgundy,
            fontSize = headerSize,
            fontFamily = FontFamily.Serif,
            fontWeight = FontWeight.ExtraBold,
            lineHeight = headerLineHeight
        )
        Text(
            text = "Thanh pho Ho Chi Minh",
            color = MuseumBurgundy,
            fontSize = headerSize,
            fontFamily = FontFamily.Serif,
            fontWeight = FontWeight.ExtraBold,
            lineHeight = headerLineHeight
        )
        Spacer(modifier = Modifier.height(8.dp))
        Text(
            text = title,
            color = MuseumText,
            fontSize = subtitleSize,
            fontFamily = FontFamily.Serif,
            fontWeight = FontWeight.SemiBold,
            lineHeight = subtitleLineHeight
        )
        Spacer(modifier = Modifier.height(10.dp))
        Box(
            modifier = Modifier
                .size(width = dividerWidth, height = 3.dp)
                .background(MuseumBurgundy)
        )
    }
}

@Composable
fun UnderlineInput(
    value: String,
    onValueChange: (String) -> Unit,
    placeholder: String,
    modifier: Modifier = Modifier,
    isPassword: Boolean = false,
    keyboardType: KeyboardType = KeyboardType.Text
) {
    val transformation = if (isPassword) {
        PasswordVisualTransformation()
    } else {
        VisualTransformation.None
    }

    Column(modifier = modifier.fillMaxWidth()) {
        BasicTextField(
            value = value,
            onValueChange = onValueChange,
            textStyle = TextStyle(
                color = MuseumText,
                fontSize = 18.sp,
                textAlign = TextAlign.Center
            ),
            singleLine = true,
            visualTransformation = transformation,
            keyboardOptions = KeyboardOptions(keyboardType = keyboardType),
            modifier = Modifier.fillMaxWidth(),
            decorationBox = { innerTextField ->
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 8.dp),
                    contentAlignment = Alignment.Center
                ) {
                    if (value.isBlank()) {
                        Text(
                            text = placeholder,
                            color = MuseumMuted,
                            fontSize = 18.sp
                        )
                    }
                    innerTextField()
                }
            }
        )
        Spacer(modifier = Modifier.height(8.dp))
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(2.dp)
                .background(MuseumLine)
        )
    }
}

@Composable
fun MuseumPrimaryButton(label: String, onClick: () -> Unit, modifier: Modifier = Modifier) {
    Button(
        onClick = onClick,
        modifier = modifier.height(49.dp),
        shape = RoundedCornerShape(9.dp),
        colors = ButtonDefaults.buttonColors(
            containerColor = MuseumBurgundy,
            contentColor = Color.White
        )
    ) {
        Text(text = label, fontSize = 24.sp, fontWeight = FontWeight.Bold)
    }
}

@Composable
fun MuseumOutlineButton(label: String, onClick: () -> Unit, modifier: Modifier = Modifier) {
    OutlinedButton(
        onClick = onClick,
        modifier = modifier.height(49.dp),
        shape = RoundedCornerShape(9.dp),
        border = BorderStroke(1.dp, MuseumBurgundy),
        colors = ButtonDefaults.outlinedButtonColors(contentColor = MuseumBurgundy)
    ) {
        Text(text = label, fontSize = 24.sp, fontWeight = FontWeight.Bold)
    }
}

@Composable
fun SocialCircle(label: String) {
    Surface(
        modifier = Modifier.size(44.dp),
        shape = CircleShape,
        color = Color.White,
        shadowElevation = 2.dp
    ) {
        Box(contentAlignment = Alignment.Center) {
            Text(
                text = label,
                color = MuseumBurgundyDark,
                fontWeight = FontWeight.Bold,
                fontSize = 26.sp
            )
        }
    }
}

@Composable
fun LanguageBadge(modifier: Modifier = Modifier) {
    Box(
        modifier = modifier
            .size(40.dp)
            .clip(CircleShape)
            .background(Color.White)
            .border(1.dp, MuseumBurgundy, CircleShape),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = "EN",
            color = MuseumBurgundy,
            fontWeight = FontWeight.Bold,
            fontSize = 14.sp
        )
    }
}

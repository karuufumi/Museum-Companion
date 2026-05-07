package com.karl.museum_companion.views.screens

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.karl.museum_companion.R
import com.karl.museum_companion.ui.theme.MuseumIvory
import com.karl.museum_companion.ui.theme.MuseumPrimary
import com.karl.museum_companion.ui.theme.MuseumText

@Composable
fun ManualCodeScreen(
    onBack: () -> Unit,
    onCodeSubmit: (String) -> Unit
) {
    var code by remember { mutableStateOf("") }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(MuseumIvory)
            .padding(24.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Box(modifier = Modifier.fillMaxWidth()) {
            IconButton(onClick = onBack) {
                Icon(
                    Icons.AutoMirrored.Filled.ArrowBack,
                    contentDescription = "Back",
                    tint = MuseumText,
                    modifier = Modifier.size(32.dp)
                )
            }
        }

        Spacer(modifier = Modifier.height(60.dp))

        Text(
            text = "Enter\nYour Code",
            fontSize = 32.sp,
            fontFamily = FontFamily.Serif,
            fontWeight = FontWeight.Bold,
            color = MuseumText,
            textAlign = TextAlign.Center,
            lineHeight = 40.sp
        )

        Spacer(modifier = Modifier.height(48.dp))

        // Code Display Area
        Column(horizontalAlignment = Alignment.CenterHorizontally) {
            Text(
                text = code,
                fontSize = 40.sp,
                letterSpacing = 8.sp,
                color = MuseumText,
                minLines = 1
            )
            Box(
                modifier = Modifier
                    .width(200.dp)
                    .height(1.dp)
                    .background(Color.Gray.copy(alpha = 0.5f))
            )
        }

        Spacer(modifier = Modifier.height(60.dp))

        // Number Pad
        Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
            val rows = listOf(
                listOf("1", "2", "3"),
                listOf("4", "5", "6"),
                listOf("7", "8", "9"),
                listOf("delete", "0", "search")
            )

            rows.forEach { row ->
                Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    row.forEach { key ->
                        KeyButton(key = key) {
                            when (key) {
                                "delete" -> if (code.isNotEmpty()) code = code.dropLast(1)
                                "search" -> if (code.isNotEmpty()) onCodeSubmit(code)
                                else -> if (code.length < 6) code += key
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun KeyButton(key: String, onClick: () -> Unit) {
    val iconRes = when (key) {
        "1" -> R.drawable.arcticons_number1
        "2" -> R.drawable.arcticons_number2
        "3" -> R.drawable.arcticons_number3
        "4" -> R.drawable.arcticons_number4
        "5" -> R.drawable.arcticons_number5
        "6" -> R.drawable.arcticons_number6
        "7" -> R.drawable.arcticons_number7
        "8" -> R.drawable.arcticons_number8
        "9" -> R.drawable.arcticons_number9
        "0" -> R.drawable.arcticons_number0
        "delete" -> R.drawable.mynaui_delete
        "search" -> R.drawable.ic_baselinesearch
        else -> null
    }

    Box(
        modifier = Modifier
            .size(80.dp)
            .clickable { onClick() },
        contentAlignment = Alignment.Center
    ) {
        iconRes?.let {
            Image(
                painter = painterResource(id = it),
                contentDescription = key,
                modifier = Modifier.size(if (key == "delete" || key == "search") 48.dp else 64.dp)
            )
        }
    }
}

package com.karl.museum_companion.views.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.KeyboardArrowDown
import androidx.compose.material.icons.filled.KeyboardArrowUp
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.karl.museum_companion.R
import com.karl.museum_companion.views.components.*

@Composable
fun MapScreen() {
    var selectedBuilding by remember { mutableStateOf("Building 1") }
    var selectedFloor by remember { mutableStateOf("Floor 1") }
    var floorExpanded by remember { mutableStateOf(false) }

    val buildings = listOf("Building 1", "Building 2", "Building 3", "Yard")
    val floors = listOf("Floor 1", "Floor 2", "Floor 3")

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(MuseumIvory)
            .padding(16.dp)
    ) {
        Text(
            text = "Museum Map",
            fontSize = 24.sp,
            fontWeight = FontWeight.Bold,
            color = MuseumBurgundy,
            modifier = Modifier.padding(bottom = 16.dp)
        )

        // Building Chips
        LazyRow(
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            modifier = Modifier.padding(bottom = 16.dp)
        ) {
            items(buildings) { building ->
                val isSelected = building == selectedBuilding
                Surface(
                    onClick = { selectedBuilding = building },
                    shape = RoundedCornerShape(8.dp),
                    color = if (isSelected) MuseumBurgundy else Color(0xFFC6BFBA),
                    modifier = Modifier.height(32.dp)
                ) {
                    Box(
                        contentAlignment = Alignment.Center,
                        modifier = Modifier.padding(horizontal = 16.dp)
                    ) {
                        Text(
                            text = building,
                            color = if (isSelected) Color.White else MuseumText,
                            fontSize = 14.sp
                        )
                    }
                }
            }
        }

        // Floor Selector
        Box {
            Surface(
                onClick = { floorExpanded = !floorExpanded },
                shape = RoundedCornerShape(8.dp),
                border = BorderStroke(1.dp, Color.Black),
                color = Color.White,
                modifier = Modifier
                    .width(130.dp)
                    .height(40.dp)
            ) {
                Row(
                    modifier = Modifier.padding(horizontal = 12.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Text(text = selectedFloor, color = MuseumText, fontSize = 16.sp)
                    Icon(
                        imageVector = if (floorExpanded) Icons.Default.KeyboardArrowUp else Icons.Default.KeyboardArrowDown,
                        contentDescription = null,
                        tint = MuseumText
                    )
                }
            }

            DropdownMenu(
                expanded = floorExpanded,
                onDismissRequest = { floorExpanded = false },
                modifier = Modifier
                    .background(Color.White)
                    .width(130.dp)
            ) {
                floors.forEach { floor ->
                    DropdownMenuItem(
                        text = { Text(floor, color = MuseumText) },
                        onClick = {
                            selectedFloor = floor
                            floorExpanded = false
                        }
                    )
                }
            }
        }

        Spacer(modifier = Modifier.height(24.dp))

        Text(
            text = "POSTWAR ART OF 1975-1986",
            fontSize = 20.sp,
            fontWeight = FontWeight.Bold,
            color = MuseumBurgundy,
            textAlign = TextAlign.Center,
            modifier = Modifier
                .fillMaxWidth()
                .padding(bottom = 16.dp)
        )

        // Map Image Container
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .weight(1f)
                .border(1.dp, Color.Black)
                .background(Color.White)
                .padding(16.dp),
            contentAlignment = Alignment.Center
        ) {
            Image(
                painter = painterResource(id = R.drawable.floor_view),
                contentDescription = "Museum Floor Plan",
                modifier = Modifier.fillMaxSize(),
                contentScale = ContentScale.Fit
            )
        }
    }
}

package com.karl.museum_companion.views.components

import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.size
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.karl.museum_companion.R
import com.karl.museum_companion.ui.theme.SelectedGold
import com.karl.museum_companion.ui.theme.UnselectedGray

@Composable
fun MuseumBottomBar(
    selectedItem: Int,
    onItemSelected: (Int) -> Unit,
    modifier: Modifier = Modifier
) {
    val items = listOf("Home", "Search", "QR", "Map", "Personal")
    val icons = listOf(
        R.drawable.home to R.drawable.home_selected,
        R.drawable.search to R.drawable.search_selected,
        R.drawable.qr to R.drawable.qr_selected,
        R.drawable.map to R.drawable.map_selected,
        R.drawable.profile to R.drawable.profile_selected
    )

    NavigationBar(
        modifier = modifier.height(100.dp),
        containerColor = Color.White,
        contentColor = UnselectedGray,
        tonalElevation = 8.dp
    ) {
        items.forEachIndexed { index, item ->
            val isSelected = selectedItem == index
            NavigationBarItem(
                icon = {
                    Icon(
                        painter = painterResource(id = if (isSelected) icons[index].second else icons[index].first),
                        contentDescription = item,
                        modifier = Modifier.size(30.dp),
                        tint = if (isSelected) SelectedGold else UnselectedGray
                    )
                },
                label = {
                    Text(
                        text = item,
                        fontSize = 14.sp,
                        color = if (isSelected) SelectedGold else UnselectedGray
                    )
                },
                selected = isSelected,
                onClick = { onItemSelected(index) },
                colors = NavigationBarItemDefaults.colors(
                    indicatorColor = Color.Transparent
                )
            )
        }
    }
}

@Preview(showBackground = true)
@Composable
fun MuseumBottomBarPreview() {
    MuseumBottomBar(selectedItem = 0, onItemSelected = {})
}

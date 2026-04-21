package com.karl.museum_companion

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.viewModels
import com.karl.museum_companion.ui.theme.Museum_CompanionTheme
import com.karl.museum_companion.viewmodels.MuseumCompanionViewModel
import com.karl.museum_companion.views.MuseumCompanionApp

class MainActivity : ComponentActivity() {
    private val museumCompanionViewModel: MuseumCompanionViewModel by viewModels()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            Museum_CompanionTheme {
//                MuseumCompanionApp(viewModel = museumCompanionViewModel)
                MuseumCompanionApp()
            }
        }
    }
}

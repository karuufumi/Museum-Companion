package com.karl.museum_companion.views

import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.Surface
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.tooling.preview.Preview
import com.karl.museum_companion.models.AppScreen
import com.karl.museum_companion.ui.theme.Museum_CompanionTheme
import com.karl.museum_companion.viewmodels.MuseumCompanionViewModel
import com.karl.museum_companion.views.components.MuseumIvory
import com.karl.museum_companion.views.screens.ArrivalChoiceScreen
import com.karl.museum_companion.views.screens.DirectionScreen
import com.karl.museum_companion.views.screens.LoginScreen
import com.karl.museum_companion.views.screens.SplashScreen
import com.karl.museum_companion.views.screens.TicketScreen
import com.karl.museum_companion.services.AudioManager
import com.karl.museum_companion.views.screens.CollectionOverviewScreen
import com.karl.museum_companion.views.screens.ArtworkDetailScreen
import androidx.compose.runtime.*
import org.json.JSONObject
import com.karl.museum_companion.views.screens.ArtworkPlayerScreen
import com.karl.museum_companion.views.components.MuseumBottomBar
import com.karl.museum_companion.views.screens.SearchScreen
import com.karl.museum_companion.views.screens.QrScreen
import com.karl.museum_companion.views.screens.MapScreen
import com.karl.museum_companion.views.screens.ProfileScreen
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Scaffold
import androidx.compose.foundation.layout.Box
import androidx.compose.ui.unit.dp

import com.karl.museum_companion.views.screens.HomeScreen

@Composable
fun MuseumCompanionApp(viewModel: MuseumCompanionViewModel) {
    val uiState = viewModel.uiState

    // 🔥 artwork navigation states (moved here but scoped to Main screen usage)
    var selectedStop: JSONObject? by remember { mutableStateOf(null) }
    var playerStop: JSONObject? by remember { mutableStateOf(null) }
    var allStops: List<JSONObject> by remember { mutableStateOf(emptyList()) }
    var showOverview by remember { mutableStateOf(false) }

    Surface(
        modifier = Modifier.fillMaxSize(),
        color = MuseumIvory
    ) {
        if (uiState.screen == AppScreen.Main) {
            Scaffold(
                bottomBar = {
                    MuseumBottomBar(
                        selectedItem = uiState.selectedTab,
                        onItemSelected = viewModel::onTabSelected
                    )
                }
            ) { padding ->
                Box(modifier = Modifier.padding(padding)) {
                    when (uiState.selectedTab) {
                        0 -> { // Home
                            when {
                                // 🎧 PLAYER
                                playerStop != null -> {
                                    playerStop?.let { stop ->
                                        ArtworkPlayerScreen(
                                            stop = stop,
                                            onBack = {
                                                AudioManager.stop()
                                                playerStop = null
                                            }
                                        )
                                    }
                                }

                                // 📄 DETAIL
                                selectedStop != null -> {
                                    selectedStop?.let { stop ->
                                        ArtworkDetailScreen(
                                            stop = stop,
                                            allStops = allStops,
                                            onBack = { selectedStop = null },
                                            onItemClick = { selectedStop = it },
                                            onPlayClick = { playerStop = it }
                                        )
                                    }
                                }

                                // 🏠 OVERVIEW (Tour Details)
                                showOverview -> {
                                    CollectionOverviewScreen(
                                        onBack = { showOverview = false },
                                        onStart = { json ->
                                            val stopsArray = json.optJSONArray("stops")

                                            val list = mutableListOf<JSONObject>()
                                            if (stopsArray != null) {
                                                for (i in 0 until stopsArray.length()) {
                                                    list.add(stopsArray.getJSONObject(i))
                                                }
                                            }

                                            allStops = list
                                            selectedStop = list.firstOrNull()
                                        },
                                        onItemClick = { stop ->
                                            selectedStop = stop
                                        }
                                    )
                                }

                                // 🏠 PROPER HOME
                                else -> {
                                    HomeScreen(
                                        onFeaturedClick = { showOverview = true },
                                        onSuggestionClick = { title ->
                                            // Handle specific suggestion click
                                            showOverview = true
                                        }
                                    )
                                }
                            }
                        }
                        1 -> SearchScreen(onBack = { viewModel.onTabSelected(0) })
                        2 -> QrScreen()
                        3 -> MapScreen()
                        4 -> ProfileScreen(onLogout = viewModel::onLogout)
                    }
                }
            }
        } else {
            when (uiState.screen) {
                AppScreen.Splash -> {
                    SplashScreen(onFinished = viewModel::onSplashFinished)
                }

                AppScreen.Login -> {
                    LoginScreen(
                        emailOrPhone = uiState.emailOrPhone,
                        password = uiState.password,
                        onEmailOrPhoneChange = viewModel::onEmailOrPhoneChange,
                        onPasswordChange = viewModel::onPasswordChange,
                        onLogin = viewModel::onLogin,
                        onGuestLogin = viewModel::onGuestLogin
                    )
                }

                AppScreen.Arrival -> {
                    ArrivalChoiceScreen(onContinue = viewModel::onArrivalContinue)
                }

                AppScreen.Direction -> {
                    DirectionScreen(
                        onBack = viewModel::onDirectionBack,
                        onStart = viewModel::onDirectionStart
                    )
                }

                AppScreen.Ticket -> {
                    TicketScreen(
                        ticketId = uiState.ticketId,
                        showError = uiState.showTicketError,
                        onTicketChange = viewModel::onTicketChange,
                        onRegister = viewModel::onRegisterTicket,
                        onSkip = viewModel::onSkipTicket
                    )
                }

                else -> {}
            }
        }
    }
}
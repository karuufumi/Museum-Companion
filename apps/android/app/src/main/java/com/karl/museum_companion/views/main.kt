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
@Composable
fun MuseumCompanionApp(viewModel: MuseumCompanionViewModel) {
    val uiState = viewModel.uiState

    // 🔥 artwork navigation states (moved here but scoped to Main screen usage)
    var selectedStop: JSONObject? by remember { mutableStateOf(null) }
    var playerStop: JSONObject? by remember { mutableStateOf(null) }
    var allStops: List<JSONObject> by remember { mutableStateOf(emptyList()) }

    Surface(
        modifier = Modifier.fillMaxSize(),
        color = MuseumIvory
    ) {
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

            // 🎯 NEW: MAIN CONTENT FLOW
            AppScreen.Main -> {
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

                    // 🏠 OVERVIEW
                    else -> {
                        CollectionOverviewScreen(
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
                }
            }
        }
    }
}
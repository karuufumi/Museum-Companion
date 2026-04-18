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

@Composable
fun MuseumCompanionApp(viewModel: MuseumCompanionViewModel) {
    val uiState = viewModel.uiState

    Surface(
        modifier = Modifier.fillMaxSize(),
        color = MuseumIvory
    ) {
        when (uiState.screen) {
            AppScreen.Splash -> SplashScreen(onFinished = viewModel::onSplashFinished)
            AppScreen.Login -> LoginScreen(
                emailOrPhone = uiState.emailOrPhone,
                password = uiState.password,
                onEmailOrPhoneChange = viewModel::onEmailOrPhoneChange,
                onPasswordChange = viewModel::onPasswordChange,
                onLogin = viewModel::onLogin,
                onGuestLogin = viewModel::onGuestLogin
            )

            AppScreen.Arrival -> ArrivalChoiceScreen(onContinue = viewModel::onArrivalContinue)
            AppScreen.Direction -> DirectionScreen(
                onBack = viewModel::onDirectionBack,
                onStart = viewModel::onDirectionStart
            )

            AppScreen.Ticket -> TicketScreen(
                ticketId = uiState.ticketId,
                showError = uiState.showTicketError,
                onTicketChange = viewModel::onTicketChange,
                onRegister = viewModel::onRegisterTicket,
                onSkip = viewModel::onSkipTicket
            )
        }
    }
}

@Preview(showBackground = true, widthDp = 412, heightDp = 917)
@Composable
private fun MuseumCompanionAppPreview() {
    Museum_CompanionTheme {
        Surface(
            modifier = Modifier.fillMaxSize(),
            color = MuseumIvory
        ) {
            LoginScreen(
                emailOrPhone = "",
                password = "",
                onEmailOrPhoneChange = {},
                onPasswordChange = {},
                onLogin = {},
                onGuestLogin = {}
            )
        }
    }
}

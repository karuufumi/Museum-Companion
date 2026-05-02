package com.karl.museum_companion.viewmodels

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.lifecycle.ViewModel
import com.karl.museum_companion.models.AppScreen
import com.karl.museum_companion.models.AppUiState

class MuseumCompanionViewModel : ViewModel() {
	var uiState by mutableStateOf(AppUiState())
		private set

	fun onSplashFinished() {
		setScreen(AppScreen.Login)
	}

	fun onEmailOrPhoneChange(value: String) {
		uiState = uiState.copy(emailOrPhone = value)
	}

	fun onPasswordChange(value: String) {
		uiState = uiState.copy(password = value)
	}

	fun onLogin() {
		setScreen(AppScreen.Arrival)
	}

	fun onGuestLogin() {
		setScreen(AppScreen.Arrival)
	}

	fun onArrivalContinue() {
		setScreen(AppScreen.Direction)
	}

	fun onDirectionBack() {
		setScreen(AppScreen.Arrival)
	}

	fun onDirectionStart() {
		setScreen(AppScreen.Ticket)
	}

	fun onTicketChange(value: String) {
		uiState = uiState.copy(
			ticketId = value,
			showTicketError = if (uiState.showTicketError && value.isNotBlank()) false else uiState.showTicketError
		)
	}

	fun onRegisterTicket() {
		if (uiState.ticketId.isNotBlank()) {
			setScreen(AppScreen.Main)
		} else {
			uiState = uiState.copy(showTicketError = true)
		}
	}

	fun onSkipTicket() {
		uiState = uiState.copy(ticketId = "", showTicketError = false)
		setScreen(AppScreen.Main)
	}

	fun onTabSelected(index: Int) {
		uiState = uiState.copy(selectedTab = index)
	}

	fun onLogout() {
		uiState = AppUiState() // Reset state
		setScreen(AppScreen.Login)
	}

	private fun setScreen(screen: AppScreen) {
		uiState = uiState.copy(screen = screen)
	}
}


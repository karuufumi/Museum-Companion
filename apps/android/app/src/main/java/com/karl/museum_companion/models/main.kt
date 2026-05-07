package com.karl.museum_companion.models

enum class AppScreen {
	Splash,
	Login,
	Arrival,
	Direction,
	Ticket,
	Main
}

data class AppUiState(
	val screen: AppScreen = AppScreen.Splash,
	val emailOrPhone: String = "",
	val password: String = "",
	val ticketId: String = "",
	val showTicketError: Boolean = false,
	val selectedTab: Int = 0
)


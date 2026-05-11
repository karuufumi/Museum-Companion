import SwiftUI
import SwiftData

@main
struct Museum_Companion_iosApp: App {
    init() {
        FirebaseConfigurator.configureIfPossible()
    }

    var body: some Scene {
        WindowGroup {
            AppLaunchView()
                .onOpenURL { url in
                    _ = FirebaseAuthenticationService.handleOpenURL(url)
                }
        }
        .modelContainer(for: [
            Artwork.self,
            Artist.self,
            MuseumRoom.self,
            MuseumCollection.self,
            Tour.self,
            User.self,
            AssistantConversation.self,
            AssistantMessage.self
        ])
    }
}

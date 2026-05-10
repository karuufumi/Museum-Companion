import SwiftUI
import SwiftData

@main
struct Museum_Companion_iosApp: App {
    var body: some Scene {
        WindowGroup {
            AppLaunchView()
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

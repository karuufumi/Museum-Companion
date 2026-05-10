import SwiftUI

struct MainTabView: View {
    @State private var selectedTab: AppTab = .home
    @State private var speechService = SpeechService.shared
    
    var body: some View {
        ZStack(alignment: .bottomTrailing) {
            Group {
                switch selectedTab {
                case .home:
                    HomeView()
                case .search:
                    SearchView()
                case .code:
                    QRCodeView()
                case .map:
                    MapView()
                case .profile:
                    ProfileView()
                }
            }

            AssistantFloatingChatView(
                bottomPadding: speechService.hasActivePlayback ? 126 : 58
            )
        }
        .background(AppColors.background.ignoresSafeArea())
        .safeAreaInset(edge: .bottom, spacing: 0) {
            VStack(spacing: 0) {
                AudioMiniPlayerView()

                AppTabBar(selectedTab: $selectedTab)
            }
        }
        .animation(.spring(response: 0.32, dampingFraction: 0.88), value: speechService.hasActivePlayback)
    }
}

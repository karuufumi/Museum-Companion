import SwiftUI

struct MainTabView: View {
    @State private var selectedTab: AppTab = .home
    @State private var speechService = SpeechService.shared
    @State private var tabResetIDs: [AppTab: UUID] = Dictionary(
        uniqueKeysWithValues: AppTab.allCases.map { ($0, UUID()) }
    )
    
    var body: some View {
        ZStack(alignment: .bottomTrailing) {
            Group {
                switch selectedTab {
                case .home:
                    HomeView()
                        .id(tabResetID(for: .home))
                case .search:
                    SearchView()
                        .id(tabResetID(for: .search))
                case .code:
                    QRCodeView()
                        .id(tabResetID(for: .code))
                case .map:
                    MapView()
                        .id(tabResetID(for: .map))
                case .profile:
                    ProfileView()
                        .id(tabResetID(for: .profile))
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

                AppTabBar(selectedTab: $selectedTab) { tab in
                    resetTab(tab)
                }
            }
        }
        .animation(.spring(response: 0.32, dampingFraction: 0.88), value: speechService.hasActivePlayback)
    }

    private func tabResetID(for tab: AppTab) -> UUID {
        tabResetIDs[tab] ?? UUID()
    }

    private func resetTab(_ tab: AppTab) {
        tabResetIDs[tab] = UUID()
    }
}

import SwiftUI

struct MainTabView: View {
    @State private var selectedTab: AppTab = .home
    
    var body: some View {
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
        .background(AppColors.background.ignoresSafeArea())
        .safeAreaInset(edge: .bottom, spacing: 0) {
            AppTabBar(selectedTab: $selectedTab)
        }
    }
}

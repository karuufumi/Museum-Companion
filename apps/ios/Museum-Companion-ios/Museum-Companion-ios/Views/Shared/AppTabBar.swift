import SwiftUI

enum AppTab: CaseIterable {
    case home
    case search
    case code
    case map
    case profile
    
    var title: String {
        switch self {
        case .home: return "Home"
        case .search: return "Search"
        case .code: return "Code"
        case .map: return "Map"
        case .profile: return "Profile"
        }
    }
    
    var iconName: String {
        switch self {
        case .home: return "house"
        case .search: return "magnifyingglass"
        case .code: return "qrcode.viewfinder"
        case .map: return "map"
        case .profile: return "person"
        }
    }
}

struct AppTabBar: View {
    @Binding var selectedTab: AppTab
    var onTabTap: (AppTab) -> Void = { _ in }
    
    var body: some View {
        HStack {
            ForEach(AppTab.allCases, id: \.self) { tab in
                Button {
                    onTabTap(tab)
                    selectedTab = tab
                } label: {
                    VStack(spacing: 6) {
                        Image(systemName: tab.iconName)
                            .font(.system(size: 24, weight: .regular))
                        
                        Text(tab.title)
                            .font(selectedTab == tab ? AppFonts.semibold(12) : AppFonts.body(12))
                    }
                    .foregroundStyle(selectedTab == tab ? AppColors.accent : AppColors.secondaryText)
                    .frame(maxWidth: .infinity)
                }
                .buttonStyle(.plain)
            }
        }
        .padding(.horizontal, 16)
        .padding(.top, 12)
        .padding(.bottom, 10)
        .frame(maxWidth: .infinity)
        .background(AppColors.navBackground)
        .overlay(alignment: .top) {
            Divider().opacity(0.35)
        }
    }
}

#Preview {
    VStack(spacing: 0) {
        Spacer()
        AppTabBar(selectedTab: .constant(.home))
    }
    .background(AppColors.background)
}

import SwiftUI

struct AppLaunchView: View {
    @State private var viewModel = OnboardingViewModel()

    var body: some View {
        Group {
            switch viewModel.step {
            case .login:
                LoginView(viewModel: viewModel)
            case .arrivalChoice:
                ArrivalChoiceView(viewModel: viewModel)
            case .directions:
                DirectionView(viewModel: viewModel)
            case .ticket:
                TicketEntryView(viewModel: viewModel)
            case .completed:
                MainTabView()
            }
        }
    }
}

#Preview {
    AppLaunchView()
}

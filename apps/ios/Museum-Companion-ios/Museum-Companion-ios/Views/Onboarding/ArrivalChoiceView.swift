import SwiftUI

struct ArrivalChoiceView: View {
    @Bindable var viewModel: OnboardingViewModel

    var body: some View {
        ZStack {
            AppColors.background.ignoresSafeArea()

            VStack(alignment: .leading, spacing: 0) {
                OnboardingHeader(subtitle: "Welcome Traveler!")
                    .padding(.top, 58)

                Spacer()

                VStack(spacing: 18) {
                    OnboardingOutlineButton(
                        title: "I'm on my way/I'm at home",
                        systemImage: "arrow.right"
                    ) {
                        viewModel.chooseOnMyWay()
                    }

                    OnboardingPrimaryButton(title: "I’m at the museum") {
                        viewModel.chooseAtMuseum()
                    }
                }
                .padding(.bottom, 80)
            }
            .padding(.horizontal, 28)
        }
    }
}

#Preview {
    ArrivalChoiceView(viewModel: OnboardingViewModel())
}

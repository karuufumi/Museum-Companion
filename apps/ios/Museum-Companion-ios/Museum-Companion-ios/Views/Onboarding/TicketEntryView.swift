import SwiftUI

struct TicketEntryView: View {
    @Bindable var viewModel: OnboardingViewModel

    var body: some View {
        ZStack {
            AppColors.background.ignoresSafeArea()

            VStack(alignment: .leading, spacing: 0) {
                OnboardingHeader(
                    subtitle: "Welcome back \(viewModel.user?.displayName ?? "Traveler")!"
                )
                .padding(.top, 58)

                Text("Enter your Ticket Id")
                    .font(AppFonts.heading(25))
                    .foregroundStyle(.black)
                    .frame(maxWidth: .infinity)
                    .padding(.top, 60)

                if let errorMessage = viewModel.errorMessage {
                    Text("Error!\n\(errorMessage)")
                        .font(AppFonts.semibold(13))
                        .foregroundStyle(.red)
                        .multilineTextAlignment(.center)
                        .frame(maxWidth: .infinity)
                        .padding(.top, 10)
                }

                UnderlinedTextField(
                    placeholder: "Enter it here",
                    text: $viewModel.ticketId
                )
                .padding(.horizontal, 54)
                .padding(.top, 44)

                OnboardingPrimaryButton(title: viewModel.isLoading ? "Checking..." : "Register") {
                    Task {
                        await viewModel.submitTicket()
                    }
                }
                .disabled(viewModel.isLoading)
                .padding(.top, 50)

                Spacer()

                OnboardingOutlineButton(title: "Skip", systemImage: nil) {
                    viewModel.skipTicket()
                }
                .padding(.bottom, 90)
            }
            .padding(.horizontal, 28)
        }
    }
}

#Preview {
    TicketEntryView(viewModel: OnboardingViewModel())
}

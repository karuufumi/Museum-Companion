import SwiftUI

struct LoginView: View {
    @Bindable var viewModel: OnboardingViewModel

    var body: some View {
        ZStack {
            AppColors.background.ignoresSafeArea()

            VStack(alignment: .leading, spacing: 0) {
                OnboardingHeader(subtitle: "Welcome Traveler!")
                    .padding(.top, 58)

                Text("Login")
                    .font(AppFonts.heading(24))
                    .foregroundStyle(.black)
                    .frame(maxWidth: .infinity)
                    .padding(.top, 24)

                VStack(spacing: 22) {
                    UnderlinedTextField(
                        placeholder: "Email",
                        text: $viewModel.identifier,
                        keyboardType: .emailAddress,
                        textContentType: .emailAddress
                    )

                    UnderlinedTextField(
                        placeholder: "Password",
                        text: $viewModel.password,
                        isSecure: true,
                        textContentType: .password
                    )
                }
                .padding(.horizontal, 42)
                .padding(.top, 46)

                Button("Forgot Password?") { }
                    .font(AppFonts.body(12))
                    .foregroundStyle(.black.opacity(0.78))
                    .buttonStyle(.plain)
                    .padding(.leading, 42)
                    .padding(.top, 14)

                Button("Create Account") {
                    Task {
                        await viewModel.createAccount()
                    }
                }
                    .font(AppFonts.semibold(14))
                    .foregroundStyle(.black)
                    .buttonStyle(.plain)
                    .disabled(viewModel.isLoading)
                    .padding(.leading, 42)
                    .padding(.top, 14)

                HStack(spacing: 34) {
                    socialButton(
                        imageName: "Google",
                        accessibilityLabel: "Continue with Google"
                    ) {
                        Task {
                            await viewModel.loginWithGoogle()
                        }
                    }
                    socialButton(imageName: "Facebook", accessibilityLabel: "Facebook login") { }
                    socialButton(imageName: "zalo", accessibilityLabel: "Zalo login") { }
                }
                .frame(maxWidth: .infinity)
                .padding(.top, 32)

                if let errorMessage = viewModel.errorMessage {
                    Text(errorMessage)
                        .font(AppFonts.body(12))
                        .foregroundStyle(.red)
                        .frame(maxWidth: .infinity)
                        .padding(.top, 18)
                }

                Spacer()

                VStack(spacing: 22) {
                    OnboardingPrimaryButton(title: viewModel.isLoading ? "Loading..." : "Login") {
                        Task {
                            await viewModel.login()
                        }
                    }
                    .disabled(viewModel.isLoading)

                    OnboardingOutlineButton(title: "Login as guest", systemImage: nil) {
                        Task {
                            await viewModel.loginAsGuest()
                        }
                    }
                    .disabled(viewModel.isLoading)
                }
                .padding(.bottom, 56)
            }
            .padding(.horizontal, 28)
        }
    }

    private func socialButton(
        imageName: String,
        accessibilityLabel: String,
        action: @escaping () -> Void
    ) -> some View {
        Button(action: action) {
            Image(imageName)
                .resizable()
                .scaledToFit()
                .padding(6)
        }
        .frame(width: 42, height: 42)
        .background(Color.white.opacity(0.75))
        .clipShape(Circle())
        .buttonStyle(.plain)
        .disabled(viewModel.isLoading)
        .accessibilityLabel(Text(accessibilityLabel))
    }
}

#Preview {
    LoginView(viewModel: OnboardingViewModel())
}

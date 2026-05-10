import SwiftUI

struct DirectionView: View {
    @Bindable var viewModel: OnboardingViewModel

    var body: some View {
        ZStack {
            AppColors.background.ignoresSafeArea()

            VStack(spacing: 0) {
                HStack {
                    Button {
                        viewModel.step = .arrivalChoice
                    } label: {
                        Image(systemName: "arrow.left")
                            .font(.system(size: 24, weight: .regular))
                            .foregroundStyle(.black.opacity(0.85))
                    }
                    .buttonStyle(.plain)

                    Spacer()
                }
                .padding(.top, 52)

                Text("Direction")
                    .font(AppFonts.heading(28))
                    .foregroundStyle(AppColors.title)
                    .padding(.top, 22)

                directionCard
                    .padding(.top, 18)

                Spacer()

                OnboardingPrimaryButton(title: "Start") {
                    viewModel.continueFromDirections()
                }
                .padding(.bottom, 86)
            }
            .padding(.horizontal, 28)
        }
    }

    private var directionCard: some View {
        VStack(alignment: .leading, spacing: 0) {
            ZStack {
                LinearGradient(
                    colors: [
                        Color(red: 0.12, green: 0.24, blue: 0.36),
                        Color(red: 0.08, green: 0.18, blue: 0.28)
                    ],
                    startPoint: .topLeading,
                    endPoint: .bottomTrailing
                )

                ForEach(0..<9, id: \.self) { index in
                    Rectangle()
                        .fill(Color.white.opacity(0.18))
                        .frame(width: 2, height: 220)
                        .rotationEffect(.degrees(index.isMultiple(of: 2) ? 52 : -38))
                        .offset(x: CGFloat(index - 4) * 34)
                }

                VStack(spacing: 8) {
                    Image(systemName: "mappin.circle.fill")
                        .font(.system(size: 30, weight: .semibold))
                        .foregroundStyle(.red)

                    Text("Ho Chi Minh City\nFine Arts Museum")
                        .font(AppFonts.semibold(14))
                        .foregroundStyle(.white)
                        .multilineTextAlignment(.center)
                }
            }
            .frame(height: 236)

            VStack(alignment: .leading, spacing: 8) {
                Text("Ho Chi Minh City Fine\nArts Museum")
                    .font(AppFonts.semibold(16))
                    .foregroundStyle(.white)

                Text("Bảo tàng Mỹ thuật Thành phố Hồ Chí Minh")
                    .font(AppFonts.body(12))
                    .foregroundStyle(.white.opacity(0.72))

                HStack(spacing: 8) {
                    Label("Directions", systemImage: "arrow.triangle.turn.up.right.circle.fill")
                    Label("Tickets", systemImage: "ticket.fill")
                    Label("Call", systemImage: "phone.fill")
                }
                .font(AppFonts.body(10))
                .foregroundStyle(.white)
                .padding(.top, 4)
            }
            .padding(14)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(Color.black.opacity(0.88))
        }
        .clipShape(RoundedRectangle(cornerRadius: 8))
        .overlay {
            RoundedRectangle(cornerRadius: 8)
                .stroke(Color.cyan, lineWidth: 4)
        }
    }
}

#Preview {
    DirectionView(viewModel: OnboardingViewModel())
}

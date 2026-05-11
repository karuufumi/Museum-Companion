import SwiftUI

struct OnboardingHeader: View {
    let subtitle: String

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("Bảo tàng Mỹ Thuật\nThành phố Hồ Chí Minh")
                .font(AppFonts.heading(25))
                .foregroundStyle(AppColors.title)
                .lineSpacing(4)

            Text(subtitle)
                .font(AppFonts.headingMedium(16))
                .foregroundStyle(AppColors.mutedText)

            Rectangle()
                .fill(AppColors.title)
                .frame(width: 154, height: 2)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

struct UnderlinedTextField: View {
    let placeholder: String
    @Binding var text: String
    var isSecure = false
    var keyboardType: UIKeyboardType = .default
    var textContentType: UITextContentType?

    var body: some View {
        VStack(spacing: 4) {
            Group {
                if isSecure {
                    SecureField(placeholder, text: $text)
                } else {
                    TextField(placeholder, text: $text)
                }
            }
            .font(AppFonts.body(14))
            .multilineTextAlignment(.center)
            .textInputAutocapitalization(.never)
            .autocorrectionDisabled()
            .keyboardType(keyboardType)
            .textContentType(textContentType)

            Rectangle()
                .fill(Color.black.opacity(0.65))
                .frame(height: 1)
        }
    }
}

struct OnboardingPrimaryButton: View {
    let title: String
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            Text(title)
                .font(AppFonts.semibold(15))
                .foregroundStyle(.white)
                .frame(maxWidth: .infinity)
                .frame(height: 44)
                .background(AppColors.title)
                .clipShape(RoundedRectangle(cornerRadius: 7))
                .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }
}

struct OnboardingOutlineButton: View {
    let title: String
    let systemImage: String?
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            HStack {
                Text(title)
                    .font(AppFonts.semibold(14))
                Spacer()
                if let systemImage {
                    Image(systemName: systemImage)
                        .font(.system(size: 22, weight: .regular))
                }
            }
            .foregroundStyle(AppColors.title)
            .padding(.horizontal, 14)
            .frame(maxWidth: .infinity)
            .frame(height: 38)
            .overlay {
                RoundedRectangle(cornerRadius: 7)
                    .stroke(AppColors.title, lineWidth: 1)
            }
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }
}

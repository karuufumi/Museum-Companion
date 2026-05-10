import SwiftUI

struct ManualCodeEntryView: View {
    @Environment(\.dismiss) private var dismiss
    
    @State private var enteredCode: String = ""
    @State private var showError: Bool = false
    @State private var selectedArtwork: Artwork?
    @State private var viewModel = QRCodeViewModel()
    
    private let maxDigits = 9
    private let columns = Array(repeating: GridItem(.fixed(78), spacing: 16), count: 3)
    
    var body: some View {
        NavigationStack {
            ZStack {
                AppColors.background
                    .ignoresSafeArea()
                
                VStack(alignment: .leading, spacing: 24) {
                    BackButtonView {
                        dismiss()
                    }
                    
                    VStack(spacing: 12) {
                        if showError {
                            Text("Error!\n\(viewModel.errorMessage ?? "No artwork available")")
                                .font(AppFonts.semibold(22))
                                .foregroundStyle(.red)
                                .multilineTextAlignment(.center)
                        }
                        
                        Text("Enter\nYour Code")
                            .font(AppFonts.headingMedium(32))
                            .foregroundStyle(.black.opacity(0.9))
                            .multilineTextAlignment(.center)
                        
                        VStack(spacing: 10) {
                            Text(enteredCode.isEmpty ? "—" : enteredCode)
                                .font(AppFonts.semibold(24))
                                .foregroundStyle(.black.opacity(0.85))
                                .frame(minHeight: 30)
                            
                            Rectangle()
                                .fill(Color.gray.opacity(0.45))
                                .frame(width: 180, height: 1.5)
                        }
                        .padding(.top, 4)
                    }
                    .frame(maxWidth: .infinity)
                    .padding(.top, 12)
                    
                    LazyVGrid(columns: columns, spacing: 14) {
                        ForEach(1...9, id: \.self) { number in
                            keypadButton(title: "\(number)") {
                                appendDigit("\(number)")
                            }
                        }
                        
                        keypadButton(title: "⌫") {
                            deleteDigit()
                        }
                        
                        keypadButton(title: "0") {
                            appendDigit("0")
                        }
                        
                        keypadActionButton(systemName: "magnifyingglass") {
                            submitCode()
                        }
                        .disabled(viewModel.isLookingUpArtwork)
                    }
                    .frame(maxWidth: .infinity)
                    .padding(.top, 8)
                    
                    Spacer()
                }
                .padding(.horizontal, 24)
                .padding(.top, 22)
                .padding(.bottom, 110)
            }
            .toolbar(.hidden, for: .navigationBar)
            .navigationDestination(item: $selectedArtwork) { artwork in
                ArtworkDetailView(artwork: artwork)
            }
        }
    }
    
    private func appendDigit(_ digit: String) {
        guard enteredCode.count < maxDigits else { return }
        enteredCode += digit
        showError = false
    }
    
    private func deleteDigit() {
        guard !enteredCode.isEmpty else { return }
        enteredCode.removeLast()
        showError = false
    }
    
    private func submitCode() {
        let trimmedCode = enteredCode.trimmingCharacters(in: .whitespacesAndNewlines)
        
        guard !trimmedCode.isEmpty else {
            viewModel.handleError("Enter a code to continue.")
            showError = true
            return
        }

        viewModel.handleSubmittedCode(trimmedCode)

        Task {
            if let artwork = await viewModel.lookupArtwork(code: trimmedCode) {
                showError = false
                selectedArtwork = artwork
            } else {
                showError = true
            }
        }
    }
    
    private func keypadButton(title: String, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Text(title)
                .font(AppFonts.semibold(32))
                .foregroundStyle(.gray.opacity(0.9))
                .frame(width: 78, height: 62)
                .background(Color.white.opacity(0.45))
                .clipShape(RoundedRectangle(cornerRadius: 10))
                .overlay(
                    RoundedRectangle(cornerRadius: 10)
                        .stroke(Color.gray.opacity(0.45), lineWidth: 1.2)
                )
        }
        .buttonStyle(.plain)
    }
    
    private func keypadActionButton(systemName: String, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Image(systemName: systemName)
                .font(.system(size: 30, weight: .regular))
                .foregroundStyle(.black.opacity(0.85))
                .frame(width: 78, height: 62)
                .background(Color.white.opacity(0.45))
                .clipShape(RoundedRectangle(cornerRadius: 10))
                .overlay(
                    RoundedRectangle(cornerRadius: 10)
                        .stroke(Color.gray.opacity(0.45), lineWidth: 1.2)
                )
        }
        .buttonStyle(.plain)
    }
}

#Preview {
    ManualCodeEntryView()
}

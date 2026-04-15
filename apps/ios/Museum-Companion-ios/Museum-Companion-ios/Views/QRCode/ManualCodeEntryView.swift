import SwiftUI

struct ManualCodeEntryView: View {
    @Environment(\.dismiss) private var dismiss
    
    @State private var enteredCode: String = ""
    @State private var showError: Bool = false
    
    private let maxDigits = 9
    private let columns = Array(repeating: GridItem(.fixed(42), spacing: 10), count: 3)
    
    var body: some View {
        NavigationStack {
            ZStack {
                AppColors.background
                    .ignoresSafeArea()
                
                VStack(alignment: .leading, spacing: 18) {
                    BackButtonView {
                        dismiss()
                    }
                    
                    VStack(spacing: 8) {
                        if showError {
                            Text("Error!\nNo artwork Available")
                                .font(AppFonts.semibold(20))
                                .foregroundStyle(.red)
                                .multilineTextAlignment(.center)
                        }
                        
                        Text("Enter\nYour Code")
                            .font(AppFonts.headingMedium(24))
                            .foregroundStyle(.black.opacity(0.9))
                            .multilineTextAlignment(.center)
                    }
                    .frame(maxWidth: .infinity)
                    .padding(.top, 12)
                    
                    Rectangle()
                        .fill(Color.gray.opacity(0.45))
                        .frame(width: 110, height: 1)
                        .frame(maxWidth: .infinity)
                        .padding(.bottom, 8)
                    
                    LazyVGrid(columns: columns, spacing: 10) {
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
                    }
                    .frame(maxWidth: .infinity)
                    
                    Text("Code: \(enteredCode.isEmpty ? "—" : enteredCode)")
                        .font(AppFonts.body(14))
                        .foregroundStyle(AppColors.mutedText)
                        .frame(maxWidth: .infinity)
                        .padding(.top, 8)
                    
                    Spacer()
                }
                .padding(.horizontal, 24)
                .padding(.top, 22)
                .padding(.bottom, 110)
            }
            .toolbar(.hidden, for: .navigationBar)
        }
    }
    
    private func appendDigit(_ digit: String) {
        guard enteredCode.count < maxDigits else { return }
        enteredCode += digit
    }
    
    private func deleteDigit() {
        guard !enteredCode.isEmpty else { return }
        enteredCode.removeLast()
    }
    
    private func submitCode() {
        let validDemoCodes = ["1919", "1943", "1970"]
        
        showError = !validDemoCodes.contains(enteredCode)
    }
    
    private func keypadButton(title: String, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Text(title)
                .font(AppFonts.body(22))
                .foregroundStyle(.gray)
                .frame(width: 42, height: 32)
                .overlay(
                    RoundedRectangle(cornerRadius: 2)
                        .stroke(Color.gray.opacity(0.55), lineWidth: 1)
                )
        }
        .buttonStyle(.plain)
    }
    
    private func keypadActionButton(systemName: String, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Image(systemName: systemName)
                .font(.system(size: 20, weight: .regular))
                .foregroundStyle(.black.opacity(0.85))
                .frame(width: 42, height: 32)
                .overlay(
                    RoundedRectangle(cornerRadius: 2)
                        .stroke(Color.gray.opacity(0.55), lineWidth: 1)
                )
        }
        .buttonStyle(.plain)
    }
}

#Preview {
    ManualCodeEntryView()
}

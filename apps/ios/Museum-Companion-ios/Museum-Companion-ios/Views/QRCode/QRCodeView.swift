import SwiftUI

struct QRCodeView: View {
    @State private var showError: Bool = false
    @State private var showManualEntry: Bool = false
    
    var body: some View {
        NavigationStack {
            ZStack {
                AppColors.background
                    .ignoresSafeArea()
                
                VStack(alignment: .leading, spacing: 22) {
                    Text("QR Code Scan")
                        .font(AppFonts.semibold(18))
                        .foregroundStyle(AppColors.title)
                    
                    VStack(spacing: 10) {
                        if showError {
                            Text("✕ Error!\nNo artwork available")
                                .font(AppFonts.semibold(16))
                                .foregroundStyle(.red)
                                .multilineTextAlignment(.center)
                        }
                        
                        ZStack {
                            AppAssetImage(name: "qr_placeholder", height: 230, cornerRadius: 18)
                            
                            RoundedRectangle(cornerRadius: 18)
                                .stroke(AppColors.title, lineWidth: 2)
                            
                            Rectangle()
                                .fill(AppColors.title)
                                .frame(height: 2)
                                .padding(.horizontal, 20)
                        }
                    }
                    .frame(maxWidth: .infinity)
                    
                    Button(action: {}) {
                        Label("Upload from Photos", systemImage: "photo.on.rectangle")
                            .font(AppFonts.semibold(14))
                            .foregroundStyle(.white)
                            .frame(maxWidth: .infinity)
                            .frame(height: 42)
                            .background(AppColors.title)
                            .clipShape(RoundedRectangle(cornerRadius: 8))
                    }
                    
                    Button(action: {
                        showManualEntry = true
                    }) {
                        HStack(spacing: 8) {
                            Image(systemName: "number")
                            Text("Enter code manually")
                        }
                        .font(AppFonts.body(14))
                        .foregroundStyle(.black.opacity(0.82))
                    }
                    .frame(maxWidth: .infinity)
                    
                    Button(action: {
                        showError.toggle()
                    }) {
                        Text("Toggle Error State")
                            .font(AppFonts.body(13))
                            .foregroundStyle(.gray)
                    }
                    .frame(maxWidth: .infinity)
                    
                    Spacer()
                }
                .padding(.horizontal, 24)
                .padding(.top, 24)
                .padding(.bottom, 110)
            }
            .toolbar(.hidden, for: .navigationBar)
            .navigationDestination(isPresented: $showManualEntry) {
                ManualCodeEntryView()
            }
        }
    }
}

#Preview {
    QRCodeView()
}

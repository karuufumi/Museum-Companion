import SwiftUI
import VisionKit
import AVFoundation

struct QRCodeView: View {
    @State private var showError: Bool = false
    @State private var showManualEntry: Bool = false
    @State private var showScanner: Bool = false
    @State private var showPermissionAlert: Bool = false
    @State private var showNotFoundAlert: Bool = false
    
    @State private var qrViewModel = QRCodeViewModel()
    @State private var journeyViewModel = JourneyViewModel()
    @State private var selectedArtwork: Artwork?
    
    private let artworks = MuseumMockData.artworks
    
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
                        if showError, let errorMessage = qrViewModel.errorMessage {
                            Text("✕ Error!\n\(errorMessage)")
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
                    .onTapGesture {
                        openScanner()
                    }
                    
                    Button(action: {
                        openScanner()
                    }) {
                        Label("Open Camera Scanner", systemImage: "qrcode.viewfinder")
                            .font(AppFonts.semibold(14))
                            .foregroundStyle(.white)
                            .frame(maxWidth: .infinity)
                            .frame(height: 42)
                            .background(AppColors.title)
                            .clipShape(RoundedRectangle(cornerRadius: 8))
                    }
                    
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
                    
                    if let scannedCode = qrViewModel.scannedCode {
                        VStack(alignment: .leading, spacing: 6) {
                            Text("Last scanned code")
                                .font(AppFonts.semibold(13))
                                .foregroundStyle(AppColors.title)
                            
                            Text(scannedCode)
                                .font(AppFonts.body(12))
                                .foregroundStyle(.gray)
                                .textSelection(.enabled)
                        }
                        .padding(12)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .background(.white.opacity(0.65))
                        .clipShape(RoundedRectangle(cornerRadius: 12))
                    }
                    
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
            
            .navigationDestination(item: $selectedArtwork) { artwork in
                ArtworkDetailView(artwork: artwork)
            }
            .sheet(isPresented: $showScanner) {
                QRScannerView(
                    onCodeScanned: { code in
                        qrViewModel.handleScannedCode(code)
                        
                        if let artwork = MuseumMockData.artwork(forQRCode: code) {
                            selectedArtwork = artwork
                            showError = false
                        } else {
                            qrViewModel.handleError("No artwork available")
                            showError = true
                            showNotFoundAlert = true
                        }
                        
                        showScanner = false
                    },
                    onScannerError: { message in
                        qrViewModel.handleError(message)
                        showError = true
                        showScanner = false
                    }
                )
                .ignoresSafeArea()
            }
            .alert("Camera Access Needed", isPresented: $showPermissionAlert) {
                Button("OK", role: .cancel) { }
            } message: {
                Text("Please allow camera access in Settings to scan QR codes.")
            }
            .alert("Artwork Not Found", isPresented: $showNotFoundAlert) {
                Button("OK", role: .cancel) { }
            } message: {
                Text("This QR code does not match any artwork in the current dataset.")
            }
        }
    }
    
    private func openScanner() {
        Task {
            let granted = await qrViewModel.requestCameraPermission()
            if granted {
                showScanner = true
            } else {
                showPermissionAlert = true
            }
        }
    }
}

#Preview {
    QRCodeView()
}

import Foundation
import Observation
import AVFoundation

@Observable
final class QRCodeViewModel {
    var scannedCode: String?
    var errorMessage: String?
    var cameraPermissionDenied = false
    var isLookingUpArtwork = false

    private let artworkRepository: ArtworkRepository
    private let scanStore: QRCodeScanStore

    init(
        artworkRepository: ArtworkRepository = ArtworkRepository(
            museumAPI: AppDependencies.shared.museumAPI
        ),
        scanStore: QRCodeScanStore = AppDependencies.shared.qrCodeScanStore
    ) {
        self.artworkRepository = artworkRepository
        self.scanStore = scanStore
        scannedCode = scanStore.loadLastScannedCode()
    }
    
    func requestCameraPermission() async -> Bool {
        let status = AVCaptureDevice.authorizationStatus(for: .video)
        
        switch status {
        case .authorized:
            return true
            
        case .notDetermined:
            let granted = await AVCaptureDevice.requestAccess(for: .video)
            cameraPermissionDenied = !granted
            return granted
            
        case .denied, .restricted:
            cameraPermissionDenied = true
            return false
            
        @unknown default:
            cameraPermissionDenied = true
            return false
        }
    }
    
    func handleScannedCode(_ code: String) {
        let trimmedCode = code.trimmingCharacters(in: .whitespacesAndNewlines)

        guard !trimmedCode.isEmpty else {
            return
        }

        scannedCode = trimmedCode
        scanStore.saveLastScannedCode(trimmedCode)
        errorMessage = nil
    }

    func handleSubmittedCode(_ code: String) {
        handleScannedCode(code)
    }

    func lookupArtwork(code: String) async -> Artwork? {
        let trimmedCode = code.trimmingCharacters(in: .whitespacesAndNewlines)

        guard !trimmedCode.isEmpty else {
            errorMessage = "Enter a code to continue."
            return nil
        }

        isLookingUpArtwork = true
        errorMessage = nil
        defer { isLookingUpArtwork = false }

        do {
            return try await artworkRepository.lookupArtworkByCode(trimmedCode)
        } catch {
            errorMessage = "No artwork available"
            return nil
        }
    }
    
    func handleError(_ message: String) {
        errorMessage = message
    }
    
    func reset() {
        scannedCode = nil
        errorMessage = nil
        isLookingUpArtwork = false
        scanStore.clearLastScannedCode()
    }
}

import Foundation
import Observation
import AVFoundation

@Observable
@MainActor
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
        let trimmedCode = Self.extractLookupCode(from: code)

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
        let trimmedCode = Self.extractLookupCode(from: code)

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

    static func extractLookupCode(from payload: String) -> String {
        let trimmedPayload = payload.trimmingCharacters(in: .whitespacesAndNewlines)

        guard !trimmedPayload.isEmpty else {
            return ""
        }

        if let url = URL(string: trimmedPayload),
           let components = URLComponents(url: url, resolvingAgainstBaseURL: false) {
            if let queryCode = components.queryItems?.first(where: { item in
                ["code", "qr", "qrCode", "artworkId", "id"].contains(item.name)
            })?.value?.trimmingCharacters(in: .whitespacesAndNewlines),
               !queryCode.isEmpty {
                return queryCode
            }

            if let pathComponent = components.path
                .split(separator: "/")
                .last
                .map(String.init),
               let lastPathComponent = pathComponent
                   .removingPercentEncoding?
                   .trimmingCharacters(in: .whitespacesAndNewlines),
               !lastPathComponent.isEmpty {
                return lastPathComponent
            }
        }

        return trimmedPayload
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

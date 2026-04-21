import Foundation
import Observation
import AVFoundation

@Observable
final class QRCodeViewModel {
    var scannedCode: String?
    var errorMessage: String?
    var cameraPermissionDenied = false
    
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
        scannedCode = code
        errorMessage = nil
    }
    
    func handleError(_ message: String) {
        errorMessage = message
    }
    
    func reset() {
        scannedCode = nil
        errorMessage = nil
    }
}

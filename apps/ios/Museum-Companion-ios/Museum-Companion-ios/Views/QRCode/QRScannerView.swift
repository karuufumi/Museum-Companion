import SwiftUI
import VisionKit
internal import Vision

struct QRScannerView: UIViewControllerRepresentable {
    let onCodeScanned: (String) -> Void
    let onScannerError: (String) -> Void
    
    func makeCoordinator() -> Coordinator {
        Coordinator(
            onCodeScanned: onCodeScanned,
            onScannerError: onScannerError
        )
    }
    
    func makeUIViewController(context: Context) -> UIViewController {
        let fallbackVC = UIViewController()
        fallbackVC.view.backgroundColor = .black
        
        guard DataScannerViewController.isSupported else {
            DispatchQueue.main.async {
                onScannerError("This device does not support live scanning.")
            }
            return fallbackVC
        }
        
        guard DataScannerViewController.isAvailable else {
            DispatchQueue.main.async {
                onScannerError("Scanner unavailable. Check camera permission.")
            }
            return fallbackVC
        }
        
        let scannerVC = DataScannerViewController(
            recognizedDataTypes: [.barcode(symbologies: [.qr])],
            qualityLevel: .balanced,
            recognizesMultipleItems: false,
            isHighFrameRateTrackingEnabled: true,
            isPinchToZoomEnabled: true,
            isGuidanceEnabled: true,
            isHighlightingEnabled: true
        )
        
        scannerVC.delegate = context.coordinator
        
        do {
            try scannerVC.startScanning()
        } catch {
            DispatchQueue.main.async {
                onScannerError("Failed to start scanner: \(error.localizedDescription)")
            }
        }
        
        return scannerVC
    }
    
    func updateUIViewController(_ uiViewController: UIViewController, context: Context) { }
    
    final class Coordinator: NSObject, DataScannerViewControllerDelegate {
        private let onCodeScanned: (String) -> Void
        private let onScannerError: (String) -> Void
        private var hasScanned = false
        
        init(
            onCodeScanned: @escaping (String) -> Void,
            onScannerError: @escaping (String) -> Void
        ) {
            self.onCodeScanned = onCodeScanned
            self.onScannerError = onScannerError
        }
        
        func dataScanner(
            _ dataScanner: DataScannerViewController,
            didAdd addedItems: [RecognizedItem],
            allItems: [RecognizedItem]
        ) {
            guard !hasScanned else { return }
            
            for item in addedItems {
                if case .barcode(let barcode) = item,
                   let payload = barcode.payloadStringValue,
                   !payload.isEmpty {
                    hasScanned = true
                    dataScanner.stopScanning()
                    onCodeScanned(payload)
                    return
                }
            }
        }
        
        func dataScanner(
            _ dataScanner: DataScannerViewController,
            becameUnavailableWithError error: DataScannerViewController.ScanningUnavailable
        ) {
            onScannerError("Scanner became unavailable.")
        }
    }
}

import Foundation

protocol QRCodeScanStore {
    func saveLastScannedCode(_ code: String)
    func loadLastScannedCode() -> String?
    func clearLastScannedCode()
}

final class UserDefaultsQRCodeScanStore: QRCodeScanStore {
    private let userDefaults: UserDefaults
    private let lastScannedCodeKey = "qrCode.lastScannedCode"

    init(userDefaults: UserDefaults = .standard) {
        self.userDefaults = userDefaults
    }

    func saveLastScannedCode(_ code: String) {
        userDefaults.set(code, forKey: lastScannedCodeKey)
    }

    func loadLastScannedCode() -> String? {
        userDefaults.string(forKey: lastScannedCodeKey)
    }

    func clearLastScannedCode() {
        userDefaults.removeObject(forKey: lastScannedCodeKey)
    }
}

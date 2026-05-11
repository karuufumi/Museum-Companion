import FirebaseCore
import Foundation

enum FirebaseConfigurator {
    private(set) static var isConfigured = false

    static func configureIfPossible() {
        guard !isConfigured else {
            return
        }

        guard
            let path = Bundle.main.path(forResource: "GoogleService-Info", ofType: "plist"),
            let options = FirebaseOptions(contentsOfFile: path)
        else {
            return
        }

        FirebaseApp.configure(options: options)
        isConfigured = true
    }
}

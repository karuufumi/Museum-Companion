import FirebaseCore
import Foundation

enum FirebaseConfigurator {
    static func configureIfPossible() {
        guard FirebaseApp.app() == nil else {
            return
        }

        guard
            let path = Bundle.main.path(forResource: "GoogleService-Info", ofType: "plist"),
            let options = FirebaseOptions(contentsOfFile: path)
        else {
            return
        }

        FirebaseApp.configure(options: options)
    }
}

import FirebaseAuth
import FirebaseCore
import Foundation
import GoogleSignIn
import UIKit

final class FirebaseAuthenticationService {
    enum AuthError: LocalizedError {
        case missingFirebaseConfiguration
        case missingGoogleClientID
        case missingPresentingViewController
        case missingGoogleIDToken

        var errorDescription: String? {
            switch self {
            case .missingFirebaseConfiguration:
                "Google Sign-In is not configured. Add GoogleService-Info.plist to the iOS target and configure the REVERSED_CLIENT_ID URL scheme."
            case .missingGoogleClientID:
                "Google Sign-In is missing the Firebase client ID."
            case .missingPresentingViewController:
                "Google Sign-In could not find a screen to present from."
            case .missingGoogleIDToken:
                "Google Sign-In did not return an ID token."
            }
        }
    }

    func signIn(
        email: String,
        password: String
    ) async throws {
        guard FirebaseConfigurator.isConfigured else {
            try await FirebaseRESTAuthSession.shared.signIn(
                email: email,
                password: password
            )
            return
        }

        try await withCheckedThrowingContinuation { (continuation: CheckedContinuation<Void, Error>) in
            Auth.auth().signIn(withEmail: email, password: password) { _, error in
                if let error {
                    continuation.resume(throwing: error)
                } else {
                    continuation.resume()
                }
            }
        }
    }

    @MainActor
    func signInWithGoogle() async throws {
        guard FirebaseConfigurator.isConfigured else {
            throw AuthError.missingFirebaseConfiguration
        }

        guard let clientID = FirebaseApp.app()?.options.clientID else {
            throw AuthError.missingGoogleClientID
        }

        guard let presentingViewController = UIApplication.shared.topMostViewController else {
            throw AuthError.missingPresentingViewController
        }

        GIDSignIn.sharedInstance.configuration = GIDConfiguration(clientID: clientID)

        let result = try await GIDSignIn.sharedInstance.signIn(
            withPresenting: presentingViewController
        )

        guard let idToken = result.user.idToken?.tokenString else {
            throw AuthError.missingGoogleIDToken
        }

        let credential = GoogleAuthProvider.credential(
            withIDToken: idToken,
            accessToken: result.user.accessToken.tokenString
        )

        _ = try await Auth.auth().signIn(with: credential)
    }

    static func handleOpenURL(_ url: URL) -> Bool {
        GIDSignIn.sharedInstance.handle(url)
    }

    @MainActor
    func currentUserModel() -> User? {
        let firebaseUser = Auth.auth().currentUser

        guard let firebaseUser else {
            return nil
        }

        return User(
            id: "user-\(firebaseUser.uid)",
            authProviderId: firebaseUser.uid,
            displayName: firebaseUser.displayName
                ?? firebaseUser.email
                ?? "Museum Explorer",
            email: firebaseUser.email,
            avatarUrl: firebaseUser.photoURL?.absoluteString,
            level: 1,
            score: 0
        )
    }

    func createAccount(
        email: String,
        password: String
    ) async throws {
        guard FirebaseConfigurator.isConfigured else {
            try await FirebaseRESTAuthSession.shared.createAccount(
                email: email,
                password: password
            )
            return
        }

        try await withCheckedThrowingContinuation { (continuation: CheckedContinuation<Void, Error>) in
            Auth.auth().createUser(withEmail: email, password: password) { _, error in
                if let error {
                    continuation.resume(throwing: error)
                } else {
                    continuation.resume()
                }
            }
        }
    }

    func signInAnonymously() async throws {
        guard FirebaseConfigurator.isConfigured else {
            try await FirebaseRESTAuthSession.shared.signInAnonymously()
            return
        }

        try await withCheckedThrowingContinuation { (continuation: CheckedContinuation<Void, Error>) in
            Auth.auth().signInAnonymously { _, error in
                if let error {
                    continuation.resume(throwing: error)
                } else {
                    continuation.resume()
                }
            }
        }
    }

    func signOut() throws {
        if FirebaseConfigurator.isConfigured {
            try Auth.auth().signOut()
        } else {
            Task {
                await FirebaseRESTAuthSession.shared.signOut()
            }
        }
    }
}

private extension UIApplication {
    @MainActor
    var topMostViewController: UIViewController? {
        connectedScenes
            .compactMap { $0 as? UIWindowScene }
            .flatMap(\.windows)
            .first { $0.isKeyWindow }?
            .rootViewController?
            .topMostPresentedViewController
    }
}

private extension UIViewController {
    var topMostPresentedViewController: UIViewController {
        if let presentedViewController {
            return presentedViewController.topMostPresentedViewController
        }

        if let navigationController = self as? UINavigationController {
            return navigationController.visibleViewController?.topMostPresentedViewController ?? navigationController
        }

        if let tabBarController = self as? UITabBarController {
            return tabBarController.selectedViewController?.topMostPresentedViewController ?? tabBarController
        }

        return self
    }
}

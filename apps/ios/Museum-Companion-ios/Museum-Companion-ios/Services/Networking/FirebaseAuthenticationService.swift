import FirebaseAuth
import Foundation

final class FirebaseAuthenticationService {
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

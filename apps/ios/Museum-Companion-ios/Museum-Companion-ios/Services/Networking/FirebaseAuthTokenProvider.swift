import FirebaseAuth
import Foundation

struct FirebaseAuthTokenProvider: AuthTokenProvider {
    func getAuthToken() async throws -> String {
        guard let user = Auth.auth().currentUser else {
            throw AuthTokenProviderError.notSignedIn
        }

        return try await withCheckedThrowingContinuation { continuation in
            user.getIDToken { token, error in
                if let error {
                    continuation.resume(throwing: error)
                    return
                }

                guard let token else {
                    continuation.resume(throwing: AuthTokenProviderError.notSignedIn)
                    return
                }

                continuation.resume(returning: token)
            }
        }
    }
}

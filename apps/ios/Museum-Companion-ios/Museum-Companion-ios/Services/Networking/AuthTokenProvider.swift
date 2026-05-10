import Foundation

protocol AuthTokenProvider {
    func getAuthToken() async throws -> String
}

enum AuthTokenProviderError: LocalizedError {
    case notSignedIn
    case missingFirebaseAuth

    var errorDescription: String? {
        switch self {
        case .notSignedIn:
            return "No authenticated Firebase user is signed in."
        case .missingFirebaseAuth:
            return "FirebaseAuth is not linked in the iOS target yet."
        }
    }
}

struct MissingFirebaseAuthTokenProvider: AuthTokenProvider {
    func getAuthToken() async throws -> String {
        throw AuthTokenProviderError.missingFirebaseAuth
    }
}

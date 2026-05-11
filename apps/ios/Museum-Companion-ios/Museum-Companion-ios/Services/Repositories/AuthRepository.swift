import Foundation
import FirebaseCore

enum AuthRepositoryError: LocalizedError {
    case firebaseNotConfigured

    var errorDescription: String? {
        switch self {
        case .firebaseNotConfigured:
            "Firebase Auth is not configured. Add GoogleService-Info.plist to the iOS target before using email login."
        }
    }
}

final class AuthRepository {
    private let userAPI: UserAPIService
    private let firebaseAuth: FirebaseAuthenticationService?

    init(
        userAPI: UserAPIService,
        firebaseAuth: FirebaseAuthenticationService? = FirebaseApp.app() == nil ? nil : FirebaseAuthenticationService()
    ) {
        self.userAPI = userAPI
        self.firebaseAuth = firebaseAuth
    }

    func login(
        identifier: String,
        password: String
    ) async throws -> User {
        guard let firebaseAuth else {
            throw AuthRepositoryError.firebaseNotConfigured
        }

        let email = identifier.trimmingCharacters(in: .whitespacesAndNewlines)
        try await firebaseAuth.signIn(email: email, password: password)

        return try await userAPI.getCurrentUser().toModel()
    }

    func createAccount(
        identifier: String,
        password: String
    ) async throws -> User {
        guard let firebaseAuth else {
            throw AuthRepositoryError.firebaseNotConfigured
        }

        let email = identifier.trimmingCharacters(in: .whitespacesAndNewlines)
        try await firebaseAuth.createAccount(email: email, password: password)

        return try await userAPI.getCurrentUser().toModel()
    }

    func loginAsGuest() async throws -> User {
        if let firebaseAuth {
            try await firebaseAuth.signInAnonymously()
        }

        return try await userAPI.getCurrentUser().toModel()
    }

    func validateTicketId(_ ticketId: String) async throws -> Bool {
        let trimmedTicketId = ticketId.trimmingCharacters(in: .whitespacesAndNewlines)
        return !trimmedTicketId.isEmpty && trimmedTicketId.count >= 4
    }
}

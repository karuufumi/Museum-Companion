import Foundation

final class AuthRepository {
    private let userAPI: UserAPIService
    private let firebaseAuth: FirebaseAuthenticationService

    init(
        userAPI: UserAPIService,
        firebaseAuth: FirebaseAuthenticationService = FirebaseAuthenticationService()
    ) {
        self.userAPI = userAPI
        self.firebaseAuth = firebaseAuth
    }

    func login(
        identifier: String,
        password: String
    ) async throws -> User {
        let email = identifier.trimmingCharacters(in: .whitespacesAndNewlines)
        try await firebaseAuth.signIn(email: email, password: password)

        return try await userAPI.getCurrentUser().toModel()
    }

    @MainActor
    func loginWithGoogle() async throws -> User {
        try await firebaseAuth.signInWithGoogle()

        Task {
            _ = try? await userAPI.getCurrentUser()
        }

        if let firebaseUser = firebaseAuth.currentUserModel() {
            return firebaseUser
        }

        return try await userAPI.getCurrentUser().toModel()
    }

    func createAccount(
        identifier: String,
        password: String
    ) async throws -> User {
        let email = identifier.trimmingCharacters(in: .whitespacesAndNewlines)
        try await firebaseAuth.createAccount(email: email, password: password)

        return try await userAPI.getCurrentUser().toModel()
    }

    func loginAsGuest() async throws -> User {
        do {
            try await firebaseAuth.signInAnonymously()
        } catch {
            return try await MockUserAPIService().getCurrentUser().toModel()
        }

        return try await userAPI.getCurrentUser().toModel()
    }

    func validateTicketId(_ ticketId: String) async throws -> Bool {
        let trimmedTicketId = ticketId.trimmingCharacters(in: .whitespacesAndNewlines)
        return !trimmedTicketId.isEmpty && trimmedTicketId.count >= 4
    }
}

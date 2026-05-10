import Foundation

final class AuthRepository {
    private let userAPI: UserAPIService

    init(userAPI: UserAPIService) {
        self.userAPI = userAPI
    }

    func login(
        identifier: String,
        password: String
    ) async throws -> User {
        try await userAPI.getCurrentUser().toModel()
    }

    func loginAsGuest() async throws -> User {
        try await userAPI.getCurrentUser().toModel()
    }

    func validateTicketId(_ ticketId: String) async throws -> Bool {
        let trimmedTicketId = ticketId.trimmingCharacters(in: .whitespacesAndNewlines)
        return !trimmedTicketId.isEmpty && trimmedTicketId.count >= 4
    }
}

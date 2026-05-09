import Foundation

protocol UserAPIService {
    func getCurrentUser(authToken: String) async throws -> UserDTO
    func updateCurrentUser(
        authToken: String,
        displayName: String?,
        avatarUrl: String?
    ) async throws -> UserDTO
    func addScore(authToken: String, amount: Int) async throws -> UserDTO
}

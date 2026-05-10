import Foundation

final class RemoteUserAPIService: UserAPIService {
    private let client: BackendAPIClient
    private let authTokenProvider: AuthTokenProvider

    init(
        client: BackendAPIClient,
        authTokenProvider: AuthTokenProvider
    ) {
        self.client = client
        self.authTokenProvider = authTokenProvider
    }

    func getCurrentUser() async throws -> UserDTO {
        let authToken = try await authTokenProvider.getAuthToken()
        return try await client.get("users/me", authToken: authToken)
    }

    func updateCurrentUser(
        displayName: String?,
        avatarUrl: String?
    ) async throws -> UserDTO {
        let authToken = try await authTokenProvider.getAuthToken()
        let request = UpdateCurrentUserRequest(
            displayName: displayName,
            avatarUrl: avatarUrl
        )

        return try await client.patch(
            "users/me",
            body: request,
            authToken: authToken
        )
    }

    func addScore(
        amount: Int
    ) async throws -> UserDTO {
        let authToken = try await authTokenProvider.getAuthToken()
        return try await client.post(
            "users/me/score",
            body: AddScoreRequest(amount: amount),
            authToken: authToken
        )
    }

    func fetchSavedArtworks() async throws -> [ArtworkDTO] {
        let authToken = try await authTokenProvider.getAuthToken()
        return try await client.get("users/me/saved-artworks", authToken: authToken)
    }

    func saveArtwork(artworkId: String) async throws {
        let authToken = try await authTokenProvider.getAuthToken()
        try await client.post(
            "users/me/saved-artworks/\(artworkId.urlPathEncoded)",
            body: EmptyUserRequest(),
            authToken: authToken
        )
    }

    func deleteSavedArtwork(artworkId: String) async throws {
        let authToken = try await authTokenProvider.getAuthToken()
        try await client.delete(
            "users/me/saved-artworks/\(artworkId.urlPathEncoded)",
            authToken: authToken
        )
    }

    func fetchSavedTours() async throws -> [TourDTO] {
        let authToken = try await authTokenProvider.getAuthToken()
        return try await client.get("users/me/saved-tours", authToken: authToken)
    }

    func saveTour(tourId: String) async throws {
        let authToken = try await authTokenProvider.getAuthToken()
        try await client.post(
            "users/me/saved-tours/\(tourId.urlPathEncoded)",
            body: EmptyUserRequest(),
            authToken: authToken
        )
    }

    func deleteSavedTour(tourId: String) async throws {
        let authToken = try await authTokenProvider.getAuthToken()
        try await client.delete(
            "users/me/saved-tours/\(tourId.urlPathEncoded)",
            authToken: authToken
        )
    }
}

private struct UpdateCurrentUserRequest: Encodable {
    let displayName: String?
    let avatarUrl: String?
}

private struct AddScoreRequest: Encodable {
    let amount: Int
}

private struct EmptyUserRequest: Encodable {}

private extension String {
    var urlPathEncoded: String {
        addingPercentEncoding(withAllowedCharacters: .urlPathAllowed) ?? self
    }
}

import Foundation

final class RemoteUserAPIService: UserAPIService {
    private let client: BackendAPIClient

    init(client: BackendAPIClient) {
        self.client = client
    }

    func getCurrentUser() async throws -> UserDTO {
        try await client.get("users/me", authMode: .firebase)
    }

    func updateCurrentUser(
        displayName: String?,
        avatarUrl: String?
    ) async throws -> UserDTO {
        let request = UpdateCurrentUserRequest(
            displayName: displayName,
            avatarUrl: avatarUrl
        )

        return try await client.patch(
            "users/me",
            body: request,
            authMode: .firebase
        )
    }

    func addScore(
        amount: Int
    ) async throws -> UserDTO {
        return try await client.post(
            "users/me/score",
            body: AddScoreRequest(amount: amount),
            authMode: .firebase
        )
    }

    func fetchSavedArtworks() async throws -> [ArtworkDTO] {
        try await client.get("users/me/saved-artworks", authMode: .firebase)
    }

    func saveArtwork(artworkId: String) async throws {
        try await client.post(
            "users/me/saved-artworks/\(artworkId.urlPathEncoded)",
            body: EmptyUserRequest(),
            authMode: .firebase
        )
    }

    func deleteSavedArtwork(artworkId: String) async throws {
        try await client.delete(
            "users/me/saved-artworks/\(artworkId.urlPathEncoded)",
            authMode: .firebase
        )
    }

    func fetchSavedTours() async throws -> [TourDTO] {
        try await client.get("users/me/saved-tours", authMode: .firebase)
    }

    func saveTour(tourId: String) async throws {
        try await client.post(
            "users/me/saved-tours/\(tourId.urlPathEncoded)",
            body: EmptyUserRequest(),
            authMode: .firebase
        )
    }

    func deleteSavedTour(tourId: String) async throws {
        try await client.delete(
            "users/me/saved-tours/\(tourId.urlPathEncoded)",
            authMode: .firebase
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

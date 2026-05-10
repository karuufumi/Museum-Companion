import Foundation

final class MockUserAPIService: UserAPIService {
    func getCurrentUser() async throws -> UserDTO {
        UserDTO(
            id: "user-001",
            authProviderId: "mock-auth-provider-id",
            displayName: "Museum Explorer",
            email: "explorer@example.com",
            avatarUrl: nil,
            level: 1,
            score: 120,
            createdAt: .now,
            updatedAt: .now
        )
    }
    
    func updateCurrentUser(
        displayName: String?,
        avatarUrl: String?
    ) async throws -> UserDTO {
        UserDTO(
            id: "user-001",
            authProviderId: "mock-auth-provider-id",
            displayName: displayName ?? "Museum Explorer",
            email: "explorer@example.com",
            avatarUrl: avatarUrl,
            level: 1,
            score: 120,
            createdAt: .now,
            updatedAt: .now
        )
    }
    
    func addScore(amount: Int) async throws -> UserDTO {
        UserDTO(
            id: "user-001",
            authProviderId: "mock-auth-provider-id",
            displayName: "Museum Explorer",
            email: "explorer@example.com",
            avatarUrl: nil,
            level: 1,
            score: 120 + amount,
            createdAt: .now,
            updatedAt: .now
        )
    }

    func fetchSavedArtworks() async throws -> [ArtworkDTO] {
        []
    }

    func saveArtwork(artworkId: String) async throws {
    }

    func deleteSavedArtwork(artworkId: String) async throws {
    }

    func fetchSavedTours() async throws -> [TourDTO] {
        []
    }

    func saveTour(tourId: String) async throws {
    }

    func deleteSavedTour(tourId: String) async throws {
    }
}

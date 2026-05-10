import Foundation

protocol UserAPIService {
    
    func getCurrentUser() async throws -> UserDTO
    
    
    func updateCurrentUser(
        displayName: String?,
        avatarUrl: String?
    ) async throws -> UserDTO
    
    
    func addScore(
        amount: Int
    ) async throws -> UserDTO


    // MARK: - Saved Items

    func fetchSavedArtworks() async throws -> [ArtworkDTO]

    func saveArtwork(
        artworkId: String
    ) async throws

    func deleteSavedArtwork(
        artworkId: String
    ) async throws

    func fetchSavedTours() async throws -> [TourDTO]

    func saveTour(
        tourId: String
    ) async throws

    func deleteSavedTour(
        tourId: String
    ) async throws
}

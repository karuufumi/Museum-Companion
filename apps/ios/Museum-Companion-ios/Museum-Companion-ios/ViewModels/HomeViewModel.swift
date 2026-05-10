import Foundation
import Observation

@Observable
final class HomeViewModel {
    var searchText: String = ""

    private(set) var recommendedArtworks: [Artwork] = []
    private(set) var isLoading = false
    private(set) var errorMessage: String?

    private let artworkRepository: ArtworkRepository

    init(
        artworkRepository: ArtworkRepository = ArtworkRepository(
            museumAPI: AppDependencies.shared.museumAPI
        )
    ) {
        self.artworkRepository = artworkRepository
    }

    func loadRecommendations() async {
        isLoading = true
        errorMessage = nil
        defer { isLoading = false }

        do {
            recommendedArtworks = try await artworkRepository.fetchRecommendedArtworks(limit: 5)
        } catch {
            errorMessage = error.localizedDescription
        }
    }
}

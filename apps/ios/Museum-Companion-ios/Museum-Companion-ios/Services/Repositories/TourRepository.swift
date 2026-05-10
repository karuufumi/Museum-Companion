import Foundation

final class TourRepository {
    private let museumAPI: MuseumAPIService
    private let artworkRepository: ArtworkRepository

    init(
        museumAPI: MuseumAPIService,
        artworkRepository: ArtworkRepository
    ) {
        self.museumAPI = museumAPI
        self.artworkRepository = artworkRepository
    }

    func fetchTours() async throws -> [Tour] {
        async let tourDTOs = museumAPI.fetchTours()
        async let artworkModels = artworkRepository.fetchArtworks()

        let (tours, artworks) = try await (tourDTOs, artworkModels)
        let artworksById = Dictionary(
            uniqueKeysWithValues: artworks.map { artwork in
                (artwork.id, artwork)
            }
        )

        return tours.map { tour in
            tour.toModel(
                artworks: tour.artworkIds.compactMap { artworksById[$0] }
            )
        }
    }

    func fetchTour(id: String) async throws -> Tour {
        async let tourDTO = museumAPI.fetchTour(id: id)
        async let artworkModels = artworkRepository.fetchArtworks()

        let (tour, artworks) = try await (tourDTO, artworkModels)
        let artworksById = Dictionary(
            uniqueKeysWithValues: artworks.map { artwork in
                (artwork.id, artwork)
            }
        )

        return tour.toModel(
            artworks: tour.artworkIds.compactMap { artworksById[$0] }
        )
    }
}

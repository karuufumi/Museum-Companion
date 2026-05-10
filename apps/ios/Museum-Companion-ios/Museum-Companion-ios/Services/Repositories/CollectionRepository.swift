import Foundation

final class CollectionRepository {
    private let museumAPI: MuseumAPIService
    private let artworkRepository: ArtworkRepository

    init(
        museumAPI: MuseumAPIService,
        artworkRepository: ArtworkRepository
    ) {
        self.museumAPI = museumAPI
        self.artworkRepository = artworkRepository
    }

    func fetchCollections() async throws -> [MuseumCollection] {
        async let collectionDTOs = museumAPI.fetchCollections()
        async let artworkModels = artworkRepository.fetchArtworks()

        let (collections, artworks) = try await (collectionDTOs, artworkModels)
        let artworksById = Dictionary(
            uniqueKeysWithValues: artworks.map { artwork in
                (artwork.id, artwork)
            }
        )

        return collections.map { collection in
            collection.toModel(
                artworks: collection.artworkIds.compactMap { artworksById[$0] }
            )
        }
    }

    func fetchCollection(id: String) async throws -> MuseumCollection {
        async let collectionDTO = museumAPI.fetchCollection(id: id)
        async let artworkModels = artworkRepository.fetchArtworks()

        let (collection, artworks) = try await (collectionDTO, artworkModels)
        let artworksById = Dictionary(
            uniqueKeysWithValues: artworks.map { artwork in
                (artwork.id, artwork)
            }
        )

        return collection.toModel(
            artworks: collection.artworkIds.compactMap { artworksById[$0] }
        )
    }
}

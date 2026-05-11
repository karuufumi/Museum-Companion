import Foundation

final class MuseumRoomRepository {
    private let museumAPI: MuseumAPIService
    private let artworkRepository: ArtworkRepository

    init(
        museumAPI: MuseumAPIService,
        artworkRepository: ArtworkRepository
    ) {
        self.museumAPI = museumAPI
        self.artworkRepository = artworkRepository
    }

    func fetchRooms() async throws -> [MuseumRoom] {
        async let roomDTOs = museumAPI.fetchRooms()
        async let artworkModels = artworkRepository.fetchArtworks()

        let (rooms, artworks) = try await (roomDTOs, artworkModels)
        let artworksById = Dictionary(
            uniqueKeysWithValues: artworks.map { artwork in
                (artwork.id, artwork)
            }
        )

        return rooms.map { room in
            room.toModel(
                artworks: room.artworkIds.compactMap { artworksById[$0] }
            )
        }
    }

    func fetchRoom(id: String) async throws -> MuseumRoom {
        async let roomDTO = museumAPI.fetchRoom(id: id)
        async let artworkModels = artworkRepository.fetchArtworks()

        let (room, artworks) = try await (roomDTO, artworkModels)
        let artworksById = Dictionary(
            uniqueKeysWithValues: artworks.map { artwork in
                (artwork.id, artwork)
            }
        )

        return room.toModel(
            artworks: room.artworkIds.compactMap { artworksById[$0] }
        )
    }
}

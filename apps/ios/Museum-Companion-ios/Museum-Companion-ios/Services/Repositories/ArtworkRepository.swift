import Foundation

final class ArtworkRepository {
    private let museumAPI: MuseumAPIService

    init(museumAPI: MuseumAPIService) {
        self.museumAPI = museumAPI
    }

    func fetchArtworks() async throws -> [Artwork] {
        async let artworkDTOs = museumAPI.fetchArtworks()
        async let artistDTOs = museumAPI.fetchArtists()

        let (artworks, artists) = try await (artworkDTOs, artistDTOs)
        let artistsById = Dictionary(
            uniqueKeysWithValues: artists.map { artist in
                (artist.id, artist.toModel())
            }
        )

        return artworks.map { artwork in
            artwork.toModel(
                artist: artwork.artistId.flatMap { artistsById[$0] }
            )
        }
    }

    func fetchArtwork(id: String) async throws -> Artwork {
        let artwork = try await museumAPI.fetchArtwork(id: id)

        let artist: Artist?
        if let artistId = artwork.artistId {
            artist = try? await museumAPI.fetchArtist(id: artistId).toModel()
        } else {
            artist = nil
        }

        return artwork.toModel(artist: artist)
    }

    func searchArtworks(
        query: String,
        category: SearchCategory? = nil
    ) async throws -> [Artwork] {
        async let artworkDTOs = museumAPI.searchArtworks(
            query: query,
            category: category
        )
        async let artistDTOs = museumAPI.fetchArtists()

        let (artworks, artists) = try await (artworkDTOs, artistDTOs)
        let artistsById = Dictionary(
            uniqueKeysWithValues: artists.map { artist in
                (artist.id, artist.toModel())
            }
        )

        return artworks.map { artwork in
            artwork.toModel(
                artist: artwork.artistId.flatMap { artistsById[$0] }
            )
        }
    }

    func fetchRecommendedArtworks(limit: Int = 5) async throws -> [Artwork] {
        let artworkDTOs: [ArtworkDTO]

        do {
            artworkDTOs = try await museumAPI.fetchRecommendedArtworks(limit: limit)
        } catch {
            artworkDTOs = Array(try await museumAPI.fetchArtworks().prefix(limit))
        }

        let artists = try await museumAPI.fetchArtists()
        let artistsById = Dictionary(
            uniqueKeysWithValues: artists.map { artist in
                (artist.id, artist.toModel())
            }
        )

        return artworkDTOs.map { artwork in
            artwork.toModel(
                artist: artwork.artistId.flatMap { artistsById[$0] }
            )
        }
    }

    func lookupArtworkByCode(_ code: String) async throws -> Artwork {
        let artwork = try await museumAPI.lookupArtworkByCode(code)

        let artist: Artist?
        if let artistId = artwork.artistId {
            artist = try? await museumAPI.fetchArtist(id: artistId).toModel()
        } else {
            artist = nil
        }

        return artwork.toModel(artist: artist)
    }
}

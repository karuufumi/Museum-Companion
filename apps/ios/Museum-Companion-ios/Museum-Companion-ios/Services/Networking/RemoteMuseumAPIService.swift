import Foundation

final class RemoteMuseumAPIService: MuseumAPIService {
    private let client: BackendAPIClient

    init(client: BackendAPIClient) {
        self.client = client
    }

    func fetchArtworks() async throws -> [ArtworkDTO] {
        try await client.get("artworks")
    }

    func fetchArtwork(id: String) async throws -> ArtworkDTO {
        try await client.get("artworks/\(id.urlPathEncoded)")
    }

    func fetchArtists() async throws -> [ArtistDTO] {
        try await client.get("artists")
    }

    func fetchArtist(id: String) async throws -> ArtistDTO {
        try await client.get("artists/\(id.urlPathEncoded)")
    }

    func fetchRooms() async throws -> [MuseumRoomDTO] {
        try await client.get("rooms")
    }

    func fetchRoom(id: String) async throws -> MuseumRoomDTO {
        try await client.get("rooms/\(id.urlPathEncoded)")
    }

    func fetchCollections() async throws -> [MuseumCollectionDTO] {
        try await client.get("collections")
    }

    func fetchCollection(id: String) async throws -> MuseumCollectionDTO {
        try await client.get("collections/\(id.urlPathEncoded)")
    }

    func fetchTours() async throws -> [TourDTO] {
        try await client.get("tours")
    }

    func fetchTour(id: String) async throws -> TourDTO {
        try await client.get("tours/\(id.urlPathEncoded)")
    }

    func searchArtworks(
        query: String,
        category: SearchCategory?
    ) async throws -> [ArtworkDTO] {
        var queryItems = [
            URLQueryItem(name: "query", value: query)
        ]

        if let category {
            queryItems.append(URLQueryItem(name: "category", value: category.id))
        }

        return try await client.get("artworks/search", queryItems: queryItems)
    }

    func fetchRecommendedArtworks(limit: Int?) async throws -> [ArtworkDTO] {
        var queryItems: [URLQueryItem] = []

        if let limit {
            queryItems.append(URLQueryItem(name: "limit", value: "\(limit)"))
        }

        return try await client.get("artworks/recommendations", queryItems: queryItems)
    }

    func lookupArtworkByCode(_ code: String) async throws -> ArtworkDTO {
        try await client.get("artworks/code/\(code.urlPathEncoded)")
    }
}

private extension String {
    var urlPathEncoded: String {
        addingPercentEncoding(withAllowedCharacters: .urlPathAllowed) ?? self
    }
}

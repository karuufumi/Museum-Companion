import Foundation

final class MockMuseumAPIService: MuseumAPIService {
    private let artists: [ArtistDTO] = [
        ArtistDTO(
            id: "artist_nguyen_gia_tri",
            name: "Nguyễn Gia Trí",
            birthYear: 1908,
            deathYear: 1993,
            nationality: "Vietnamese",
            biography: "A major Vietnamese painter known for lacquer works and modern Vietnamese fine arts.",
            portraitImageUrl: nil
        ),
        ArtistDTO(
            id: "artist_to_ngoc_van",
            name: "Tô Ngọc Vân",
            birthYear: 1906,
            deathYear: 1954,
            nationality: "Vietnamese",
            biography: "A leading figure in modern Vietnamese painting.",
            portraitImageUrl: nil
        ),
        ArtistDTO(
            id: "artist_tran_van_can",
            name: "Trần Văn Cẩn",
            birthYear: 1910,
            deathYear: 1994,
            nationality: "Vietnamese",
            biography: "A renowned painter known for realism and emotional subtlety.",
            portraitImageUrl: nil
        )
    ]

    private let artworks: [ArtworkDTO] = [
        ArtworkDTO(
            id: "artwork_thieu_nu_ben_hoa_hue",
            title: "Thiếu nữ bên hoa huệ",
            imageUrl: "thieu_nu_ben_hoa_hue",
            artistId: "artist_to_ngoc_van",
            roomId: "building_1_floor_1_room_1",
            collectionId: "collection_modern_vietnamese_art",
            year: "1943",
            medium: "Oil on canvas",
            dimensions: nil,
            description: "One of the best-known works in Vietnamese modern art.",
            audioUrl: nil,
            qrCode: "1943"
        ),
        ArtworkDTO(
            id: "artwork_em_thuy",
            title: "Em Thúy",
            imageUrl: "em_thuy",
            artistId: "artist_tran_van_can",
            roomId: "building_1_floor_1_room_3",
            collectionId: "collection_modern_vietnamese_art",
            year: "1943",
            medium: "Oil on canvas",
            dimensions: nil,
            description: "A celebrated portrait known for gentle realism.",
            audioUrl: nil,
            qrCode: "1919"
        ),
        ArtworkDTO(
            id: "artwork_vuon_xuan_trung_nam_bac",
            title: "Vườn Xuân Trung Nam Bắc",
            imageUrl: "vuon_xuan_trung_nam_bac",
            artistId: "artist_nguyen_gia_tri",
            roomId: "building_1_floor_1_room_7",
            collectionId: "collection_nguyen_gia_tri",
            year: "1970",
            medium: "Lacquer",
            dimensions: nil,
            description: "A landmark lacquer painting in Vietnamese fine arts.",
            audioUrl: nil,
            qrCode: "1970"
        )
    ]

    private let rooms: [MuseumRoomDTO] = [
        MuseumRoomDTO(
            id: "building_1_floor_1_room_1",
            roomNumber: "1",
            title: "Main Entrance Gallery",
            building: "Building 1",
            floor: "1",
            description: "Introductory gallery near the main entrance.",
            mapX: 0.16,
            mapY: 0.45,
            mapWidth: 0.20,
            mapHeight: 0.10,
            artworkIds: ["artwork_thieu_nu_ben_hoa_hue"]
        ),
        MuseumRoomDTO(
            id: "building_1_floor_1_room_3",
            roomNumber: "3",
            title: "Side Exhibition Room",
            building: "Building 1",
            floor: "1",
            description: "A smaller side room used for featured displays and temporary exhibits.",
            mapX: 0.76,
            mapY: 0.45,
            mapWidth: 0.20,
            mapHeight: 0.10,
            artworkIds: ["artwork_em_thuy"]
        ),
        MuseumRoomDTO(
            id: "building_1_floor_1_room_7",
            roomNumber: "7",
            title: "Upper Right Gallery",
            building: "Building 1",
            floor: "1",
            description: "A larger room for grouped thematic exhibits and curated highlights.",
            mapX: 0.56,
            mapY: 0.25,
            mapWidth: 0.20,
            mapHeight: 0.21,
            artworkIds: ["artwork_vuon_xuan_trung_nam_bac"]
        )
    ]

    private let collections: [MuseumCollectionDTO] = [
        MuseumCollectionDTO(
            id: "collection_highlights",
            title: "Highlights",
            description: "A curated set of iconic museum works for first-time visitors.",
            coverImageUrl: "collection_highlights",
            artworkIds: [
                "artwork_thieu_nu_ben_hoa_hue",
                "artwork_em_thuy",
                "artwork_vuon_xuan_trung_nam_bac"
            ]
        ),
        MuseumCollectionDTO(
            id: "collection_nguyen_gia_tri",
            title: "Nguyễn Gia Trí",
            description: "Works related to Nguyễn Gia Trí and lacquer art.",
            coverImageUrl: "nguyen_gia_tri",
            artworkIds: ["artwork_vuon_xuan_trung_nam_bac"]
        ),
        MuseumCollectionDTO(
            id: "collection_modern_vietnamese_art",
            title: "Modern Vietnamese Art",
            description: "Representative works from modern Vietnamese fine arts.",
            coverImageUrl: "modern_vietnamese_art",
            artworkIds: [
                "artwork_thieu_nu_ben_hoa_hue",
                "artwork_em_thuy"
            ]
        )
    ]

    private let tours: [TourDTO] = [
        TourDTO(
            id: "tour_museum_highlights",
            title: "Museum Highlights",
            description: "A short guided route through some of the museum’s most iconic works.",
            coverImageUrl: "tour_highlights",
            durationMinutes: 35,
            difficulty: "Highlights",
            artworkIds: [
                "artwork_thieu_nu_ben_hoa_hue",
                "artwork_em_thuy",
                "artwork_vuon_xuan_trung_nam_bac"
            ]
        ),
        TourDTO(
            id: "tour_portraits_and_presence",
            title: "Portraits and Presence",
            description: "A focused tour exploring portraiture and emotional atmosphere.",
            coverImageUrl: "tour_portraits",
            durationMinutes: 22,
            difficulty: "Portrait",
            artworkIds: [
                "artwork_thieu_nu_ben_hoa_hue",
                "artwork_em_thuy"
            ]
        )
    ]

    func fetchArtworks() async throws -> [ArtworkDTO] {
        artworks
    }

    func fetchArtwork(id: String) async throws -> ArtworkDTO {
        try item(withID: id, in: artworks)
    }

    func fetchArtists() async throws -> [ArtistDTO] {
        artists
    }

    func fetchArtist(id: String) async throws -> ArtistDTO {
        try item(withID: id, in: artists)
    }

    func fetchRooms() async throws -> [MuseumRoomDTO] {
        rooms
    }

    func fetchRoom(id: String) async throws -> MuseumRoomDTO {
        try item(withID: id, in: rooms)
    }

    func fetchCollections() async throws -> [MuseumCollectionDTO] {
        collections
    }

    func fetchCollection(id: String) async throws -> MuseumCollectionDTO {
        try item(withID: id, in: collections)
    }

    func fetchTours() async throws -> [TourDTO] {
        tours
    }

    func fetchTour(id: String) async throws -> TourDTO {
        try item(withID: id, in: tours)
    }

    func searchArtworks(
        query: String,
        category: SearchCategory?
    ) async throws -> [ArtworkDTO] {
        let trimmedQuery = query.trimmingCharacters(in: .whitespacesAndNewlines)

        guard !trimmedQuery.isEmpty else {
            return artworks
        }

        return artworks.filter { artwork in
            artwork.title.localizedCaseInsensitiveContains(trimmedQuery) ||
            (artwork.description?.localizedCaseInsensitiveContains(trimmedQuery) ?? false)
        }
    }

    func fetchRecommendedArtworks(limit: Int?) async throws -> [ArtworkDTO] {
        Array(artworks.prefix(limit ?? artworks.count))
    }

    func lookupArtworkByCode(_ code: String) async throws -> ArtworkDTO {
        guard let artwork = artworks.first(where: { $0.qrCode == code || $0.id == code }) else {
            throw MockMuseumAPIServiceError.itemNotFound
        }

        return artwork
    }

    private func item<T: Identifiable>(
        withID id: String,
        in items: [T]
    ) throws -> T where T.ID == String {
        guard let item = items.first(where: { $0.id == id }) else {
            throw MockMuseumAPIServiceError.itemNotFound
        }

        return item
    }
}

private enum MockMuseumAPIServiceError: Error {
    case itemNotFound
}

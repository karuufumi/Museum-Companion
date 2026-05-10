import Foundation

protocol MuseumAPIService {
    
    // MARK: - Artworks
    
    func fetchArtworks() async throws -> [ArtworkDTO]
    
    func fetchArtwork(
        id: String
    ) async throws -> ArtworkDTO
    
    
    // MARK: - Artists
    
    func fetchArtists() async throws -> [ArtistDTO]
    
    func fetchArtist(
        id: String
    ) async throws -> ArtistDTO
    
    
    // MARK: - Rooms
    
    func fetchRooms() async throws -> [MuseumRoomDTO]
    
    func fetchRoom(
        id: String
    ) async throws -> MuseumRoomDTO
    
    
    // MARK: - Collections
    
    func fetchCollections() async throws -> [MuseumCollectionDTO]
    
    func fetchCollection(
        id: String
    ) async throws -> MuseumCollectionDTO
    
    
    // MARK: - Tours
    
    func fetchTours() async throws -> [TourDTO]
    
    func fetchTour(
        id: String
    ) async throws -> TourDTO
    
    
    // MARK: - Search
    
    func searchArtworks(
        query: String,
        category: SearchCategory?
    ) async throws -> [ArtworkDTO]


    // MARK: - Recommendations

    func fetchRecommendedArtworks(
        limit: Int?
    ) async throws -> [ArtworkDTO]
    
    
    // MARK: - QR / Code Lookup
    
    func lookupArtworkByCode(
        _ code: String
    ) async throws -> ArtworkDTO
}

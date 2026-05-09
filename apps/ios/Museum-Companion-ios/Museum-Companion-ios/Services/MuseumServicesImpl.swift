import Foundation

final class MuseumServiceImpl: IMuseumService {
    func fetchArtworks() -> [Artwork] {
        MuseumMockData.artworks
    }
    
    func fetchCollections() -> [MuseumCollection] {
        if let collections = MuseumMockData.collections as? [MuseumCollection] {
            return collections
        }
        // Fallback: if the mock data might contain optionals, unwrap safely or return empty
        return (MuseumMockData.collections as? [MuseumCollection?])?.compactMap { $0 } ?? []
    }
    
    func fetchTours() -> [Tour] {
        MuseumMockData.tours
    }
    
    func fetchArtwork(by id: String) -> Artwork? {
        MuseumMockData.artworks.first(where: { $0.id == id })
    }
    
    func fetchCollection(by id: UUID) -> MuseumCollection? {
        (MuseumMockData.collections as? [MuseumCollection])?.first(where: { $0.id == id })
    }
    
    func fetchTour(by id: UUID) -> Tour? {
        MuseumMockData.tours.first(where: { $0.id == id })
    }
}

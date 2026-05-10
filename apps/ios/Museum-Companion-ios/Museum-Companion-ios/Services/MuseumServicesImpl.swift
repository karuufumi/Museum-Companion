import Foundation

final class MuseumServiceImpl: IMuseumService {
    func fetchArtworks() -> [Artwork] {
        MuseumMockData.artworks
    }
    
    func fetchCollections() -> [MuseumCollection] {
        MuseumMockData.collections
    }
    
    func fetchTours() -> [Tour] {
        MuseumMockData.tours
    }
    
    func fetchArtwork(by id: String) -> Artwork? {
        MuseumMockData.artworks.first(where: { $0.id == id })
    }
    
    func fetchCollection(by id: String) -> MuseumCollection? {
        MuseumMockData.collections.first(where: { $0.id == id })
    }
    
    func fetchTour(by id: String) -> Tour? {
        MuseumMockData.tours.first(where: { $0.id == id })
    }
}

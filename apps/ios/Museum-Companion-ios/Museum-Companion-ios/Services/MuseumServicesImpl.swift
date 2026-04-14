import Foundation

final class MuseumServiceImpl: IMuseumService {
    func fetchArtworks() -> [Artwork] {
        MuseumMockData.artworks
    }
    
    func fetchCollections() -> [Collection] {
        MuseumMockData.collections
    }
    
    func fetchTours() -> [Tour] {
        MuseumMockData.tours
    }
    
    func fetchArtwork(by id: UUID) -> Artwork? {
        MuseumMockData.artworks.first { $0.id == id }
    }
    
    func fetchCollection(by id: UUID) -> Collection? {
        MuseumMockData.collections.first { $0.id == id }
    }
    
    func fetchTour(by id: UUID) -> Tour? {
        MuseumMockData.tours.first { $0.id == id }
    }
}

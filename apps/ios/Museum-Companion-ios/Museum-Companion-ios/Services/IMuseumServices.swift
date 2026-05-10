import Foundation

protocol IMuseumService {
    func fetchArtworks() -> [Artwork]
    func fetchCollections() -> [MuseumCollection]
    func fetchTours() -> [Tour]
    
    func fetchArtwork(by id: String) -> Artwork?
    func fetchCollection(by id: String) -> MuseumCollection?
    func fetchTour(by id: String) -> Tour?
}

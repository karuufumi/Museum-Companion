import Foundation

protocol IMuseumService {
    func fetchArtworks() -> [Artwork]
    func fetchCollections() -> [Collection]
    func fetchTours() -> [Tour]
    func fetchArtwork(by id: UUID) -> Artwork?
    func fetchCollection(by id: UUID) -> Collection?
    func fetchTour(by id: UUID) -> Tour?
}

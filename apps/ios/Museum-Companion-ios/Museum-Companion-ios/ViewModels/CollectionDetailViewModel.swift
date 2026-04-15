import Foundation
import Observation

@Observable
final class CollectionDetailViewModel {
    let collection: Collection
    private let museumService: IMuseumService
    
    init(
        collection: Collection,
        museumService: IMuseumService = MuseumServiceImpl()
    ) {
        self.collection = collection
        self.museumService = museumService
    }
    
    var artworks: [Artwork] {
        collection.artworkIDs.compactMap { museumService.fetchArtwork(by: $0) }
    }
    
    var artworkCountText: String {
        "\(artworks.count) pieces"
    }
}

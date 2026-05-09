import Foundation
import Observation

@Observable
final class CollectionDetailViewModel {
    let collection: MuseumCollection
    
    init(collection: MuseumCollection) {
        self.collection = collection
    }
    
    var artworks: [Artwork] {
        collection.artworks
    }
    
    var artworkCountText: String {
        "\(collection.artworks.count) pieces"
    }
}

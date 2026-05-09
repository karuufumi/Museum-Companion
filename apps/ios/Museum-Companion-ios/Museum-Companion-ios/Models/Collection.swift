import Foundation
import SwiftData

@Model
final class MuseumCollection {
    @Attribute(.unique) var id: UUID
    
    var title: String
    var collectionDescription: String
    var coverImageUrl: String?
    
    @Relationship
    var artworks: [Artwork]
    
    init(
        id: UUID = UUID(),
        title: String,
        collectionDescription: String,
        coverImageUrl: String? = nil,
        artworks: [Artwork] = []
    ) {
        self.id = id
        self.title = title
        self.collectionDescription = collectionDescription
        self.coverImageUrl = coverImageUrl
        self.artworks = artworks
    }
}

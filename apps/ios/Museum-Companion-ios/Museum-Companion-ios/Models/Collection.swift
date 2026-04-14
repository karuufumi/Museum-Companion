import Foundation

struct Collection: Identifiable, Hashable {
    let id: UUID
    let title: String
    let description: String
    let artworkIDs: [UUID]
    let coverImageName: String
    
    init(
        id: UUID = UUID(),
        title: String,
        description: String,
        artworkIDs: [UUID],
        coverImageName: String
    ) {
        self.id = id
        self.title = title
        self.description = description
        self.artworkIDs = artworkIDs
        self.coverImageName = coverImageName
    }
}

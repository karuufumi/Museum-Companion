import Foundation

struct Artwork: Identifiable, Hashable {
    let id: UUID
    let title: String
    let artist: Artist
    let year: String
    let medium: String
    let location: String
    let summary: String
    let imageName: String
    let audioDuration: String?
    let collectionIDs: [UUID]
    var isFavorite: Bool
    
    init(
        id: UUID = UUID(),
        title: String,
        artist: Artist,
        year: String,
        medium: String,
        location: String,
        summary: String,
        imageName: String,
        audioDuration: String? = nil,
        collectionIDs: [UUID] = [],
        isFavorite: Bool = false
    ) {
        self.id = id
        self.title = title
        self.artist = artist
        self.year = year
        self.medium = medium
        self.location = location
        self.summary = summary
        self.imageName = imageName
        self.audioDuration = audioDuration
        self.collectionIDs = collectionIDs
        self.isFavorite = isFavorite
    }
}

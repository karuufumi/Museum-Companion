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
    var tags: [String] = []
    var room: String = ""
    var period: String = ""
    var estimatedViewingMinutes: Int32 = 0
    var relatedArtworkIDs: [String] = []
    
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
        isFavorite: Bool = false,
        tags: [String] = [],
        room: String = "",
        period: String = "",
        estimatedViewingMinutes: Int32 = 0,
        relatedArtworkIDs: [String] = []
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
        
        self.tags = tags
        self.room = room
        self.period = period
        self.estimatedViewingMinutes = estimatedViewingMinutes
        self.relatedArtworkIDs = relatedArtworkIDs
    }
}

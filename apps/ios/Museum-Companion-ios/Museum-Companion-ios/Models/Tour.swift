import Foundation

struct Tour: Identifiable, Hashable {
    let id: UUID
    let title: String
    let subtitle: String
    let description: String
    let durationMinutes: Int
    let artworkIDs: [UUID]
    let theme: String
    let coverImageName: String
    
    init(
        id: UUID = UUID(),
        title: String,
        subtitle: String,
        description: String,
        durationMinutes: Int,
        artworkIDs: [UUID],
        theme: String,
        coverImageName: String
    ) {
        self.id = id
        self.title = title
        self.subtitle = subtitle
        self.description = description
        self.durationMinutes = durationMinutes
        self.artworkIDs = artworkIDs
        self.theme = theme
        self.coverImageName = coverImageName
    }
}

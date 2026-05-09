import Foundation
import SwiftData

@Model
final class Tour {
    @Attribute(.unique) var id: UUID
    
    var title: String
    var subtitle: String
    var tourDescription: String
    var durationMinutes: Int
    var theme: String
    var coverImageUrl: String?
    
    @Relationship
    var artworks: [Artwork]
    
    init(
        id: UUID = UUID(),
        title: String,
        subtitle: String,
        tourDescription: String,
        durationMinutes: Int,
        theme: String,
        coverImageUrl: String? = nil,
        artworks: [Artwork] = []
    ) {
        self.id = id
        self.title = title
        self.subtitle = subtitle
        self.tourDescription = tourDescription
        self.durationMinutes = durationMinutes
        self.theme = theme
        self.coverImageUrl = coverImageUrl
        self.artworks = artworks
    }
}

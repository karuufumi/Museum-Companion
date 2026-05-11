import Foundation
import SwiftData

@Model
final class Artwork {
    @Attribute(.unique) var id: String
    
    var title: String
    var year: String?
    var period: String?
    var material: String?
    var medium: String?
    var artworkDescription: String
    
    var imageUrl: String?
    var audioUrl: String?
    var qrCode: String?
    
    var location: String
    var tags: [String]
    
    var artist: Artist?
    
    init(
        id: String,
        title: String,
        artist: Artist? = nil,
        year: String? = nil,
        period: String? = nil,
        material: String? = nil,
        medium: String? = nil,
        artworkDescription: String,
        location: String,
        imageUrl: String? = nil,
        audioUrl: String? = nil,
        qrCode: String? = nil,
        tags: [String] = []
    ) {
        self.id = id
        self.title = title
        self.artist = artist
        self.year = year
        self.period = period
        self.material = material
        self.medium = medium
        self.artworkDescription = artworkDescription
        self.location = location
        self.imageUrl = imageUrl
        self.audioUrl = audioUrl
        self.qrCode = qrCode
        self.tags = tags
    }
}

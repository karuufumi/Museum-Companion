import Foundation
import SwiftData

@Model
final class MuseumRoom {
    @Attribute(.unique) var id: UUID
    
    var roomNumber: String
    var title: String
    var building: String
    var floor: Int
    var roomDescription: String
    
    var mapX: Double
    var mapY: Double
    var mapWidth: Double
    var mapHeight: Double
    
    @Relationship
    var artworks: [Artwork]
    
    init(
        id: UUID = UUID(),
        roomNumber: String,
        title: String,
        building: String,
        floor: Int,
        roomDescription: String,
        mapX: Double = 0,
        mapY: Double = 0,
        mapWidth: Double = 0,
        mapHeight: Double = 0,
        artworks: [Artwork] = []
    ) {
        self.id = id
        self.roomNumber = roomNumber
        self.title = title
        self.building = building
        self.floor = floor
        self.roomDescription = roomDescription
        self.mapX = mapX
        self.mapY = mapY
        self.mapWidth = mapWidth
        self.mapHeight = mapHeight
        self.artworks = artworks
    }
}

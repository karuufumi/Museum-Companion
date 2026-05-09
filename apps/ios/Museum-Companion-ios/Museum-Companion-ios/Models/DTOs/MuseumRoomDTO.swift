import Foundation

struct MuseumRoomDTO: Codable, Identifiable {
    let id: String
    let roomNumber: String
    let title: String
    let building: String
    let floor: String
    let description: String?
    
    let mapX: Double
    let mapY: Double
    let mapWidth: Double
    let mapHeight: Double
    
    let artworkIds: [String]
}

import Foundation

struct JourneyPreferencesDTO: Codable {
    let availableMinutes: Int?
    
    let preferredThemes: [String]
    
    let accessibilityNeeds: [String]
    
    let startingRoomId: String?
}

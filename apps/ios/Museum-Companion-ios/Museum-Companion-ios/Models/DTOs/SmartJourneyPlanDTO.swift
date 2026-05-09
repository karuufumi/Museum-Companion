import Foundation

struct SmartJourneyPlanDTO: Codable, Identifiable {
    let id: String
    let title: String
    let description: String?
    let estimatedDurationMinutes: Int
    let roomIds: [String]
    let artworkIds: [String]
}

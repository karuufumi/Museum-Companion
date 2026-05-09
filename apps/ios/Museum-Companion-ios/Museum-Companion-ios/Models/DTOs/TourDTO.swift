import Foundation

struct TourDTO: Codable, Identifiable {
    let id: String
    let title: String
    let description: String?
    let coverImageUrl: String?
    let durationMinutes: Int?
    let difficulty: String?
    let artworkIds: [String]
}

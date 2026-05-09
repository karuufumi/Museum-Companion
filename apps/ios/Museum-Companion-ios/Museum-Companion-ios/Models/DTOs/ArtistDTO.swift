import Foundation

struct ArtistDTO: Codable, Identifiable {
    let id: String
    let name: String
    let birthYear: Int?
    let deathYear: Int?
    let nationality: String?
    let biography: String?
    let portraitImageUrl: String?
}

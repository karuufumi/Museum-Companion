import Foundation

struct MuseumCollectionDTO: Codable, Identifiable {
    let id: String
    let title: String
    let description: String?
    let coverImageUrl: String?
    let artworkIds: [String]
}


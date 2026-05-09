
import Foundation

struct ArtworkDTO: Codable, Identifiable {
    let id: String
    let title: String
    let imageUrl: String?
    let artistId: String?
    let roomId: String?
    let collectionId: String?
    let year: String?
    let medium: String?
    let dimensions: String?
    let description: String?
    let audioUrl: String?
    let qrCode: String?
}

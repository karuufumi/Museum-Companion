import Foundation
import CoreGraphics

struct MuseumRoom: Identifiable, Hashable {
    let id = UUID()
    let roomNumber: String
    let title: String
    let building: String
    let floor: String
    let description: String
    let frame: CGRect
    let artworks: [String]
}

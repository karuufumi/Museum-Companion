import Foundation

struct SearchCategory: Identifiable, Codable, Hashable {
    let id: UUID
    let title: String
    let imageName: String
    
    init(
        id: UUID = UUID(),
        title: String,
        imageName: String
    ) {
        self.id = id
        self.title = title
        self.imageName = imageName
    }
}

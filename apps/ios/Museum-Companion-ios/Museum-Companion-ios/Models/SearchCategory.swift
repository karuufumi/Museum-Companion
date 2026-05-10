import Foundation

struct SearchCategory: Identifiable, Codable, Hashable {
    let id: String
    let title: String
    let imageName: String
    
    init(
        id: String,
        title: String,
        imageName: String
    ) {
        self.id = id
        self.title = title
        self.imageName = imageName
    }
}

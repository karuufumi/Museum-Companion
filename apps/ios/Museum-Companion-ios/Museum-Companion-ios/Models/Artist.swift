import Foundation
import SwiftData

@Model
final class Artist {
    @Attribute(.unique) var id: String
    
    var name: String
    var birthYear: Int?
    var deathYear: Int?
    var nationality: String?
    var biography: String
    var imageUrl: String?
    
    init(
        id: String,
        name: String,
        birthYear: Int? = nil,
        deathYear: Int? = nil,
        nationality: String? = nil,
        biography: String,
        imageUrl: String? = nil
    ) {
        self.id = id
        self.name = name
        self.birthYear = birthYear
        self.deathYear = deathYear
        self.nationality = nationality
        self.biography = biography
        self.imageUrl = imageUrl
    }
}

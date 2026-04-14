import Foundation

struct Artist: Identifiable, Hashable {
    let id: UUID
    let name: String
    let birthYear: String?
    let deathYear: String?
    let nationality: String?
    let biography: String
    
    init(
        id: UUID = UUID(),
        name: String,
        birthYear: String? = nil,
        deathYear: String? = nil,
        nationality: String? = nil,
        biography: String
    ) {
        self.id = id
        self.name = name
        self.birthYear = birthYear
        self.deathYear = deathYear
        self.nationality = nationality
        self.biography = biography
    }
}

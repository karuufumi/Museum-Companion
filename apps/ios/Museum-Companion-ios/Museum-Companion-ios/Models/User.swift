import Foundation
import SwiftUI
import SwiftData

@Model
final class User {
    @Attribute(.unique) var id: String
    
    var authProviderId: String
    var displayName: String
    var email: String?
    var avatarUrl: String?
    
    var level: Int
    var score: Int

    @Relationship
    var savedArtworks: [Artwork]

    @Relationship
    var savedTours: [Tour]
    
    var createdAt: Date
    var updatedAt: Date
    
    init(
        id: String,
        authProviderId: String,
        displayName: String,
        email: String? = nil,
        avatarUrl: String? = nil,
        level: Int = 1,
        score: Int = 0,
        savedArtworks: [Artwork] = [],
        savedTours: [Tour] = [],
        createdAt: Date = .now,
        updatedAt: Date = .now
    ) {
        self.id = id
        self.authProviderId = authProviderId
        self.displayName = displayName
        self.email = email
        self.avatarUrl = avatarUrl
        self.level = level
        self.score = score
        self.savedArtworks = savedArtworks
        self.savedTours = savedTours
        self.createdAt = createdAt
        self.updatedAt = updatedAt
    }
}

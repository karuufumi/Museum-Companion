import Foundation

struct UserDTO: Codable, Identifiable {
    let id: String
    let authProviderId: String
    let displayName: String
    let email: String?
    let avatarUrl: String?
    let level: Int
    let score: Int
    let createdAt: Date?
    let updatedAt: Date?
}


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

    enum CodingKeys: String, CodingKey {
        case id
        case authProviderId
        case firebaseUid
        case displayName
        case email
        case avatarUrl
        case level
        case score
        case createdAt
        case updatedAt
    }

    init(
        id: String,
        authProviderId: String,
        displayName: String,
        email: String?,
        avatarUrl: String?,
        level: Int,
        score: Int,
        createdAt: Date?,
        updatedAt: Date?
    ) {
        self.id = id
        self.authProviderId = authProviderId
        self.displayName = displayName
        self.email = email
        self.avatarUrl = avatarUrl
        self.level = level
        self.score = score
        self.createdAt = createdAt
        self.updatedAt = updatedAt
    }

    init(from decoder: Decoder) throws {
        let container = try decoder.container(keyedBy: CodingKeys.self)

        id = try container.decode(String.self, forKey: .id)
        authProviderId =
            try container.decodeIfPresent(String.self, forKey: .authProviderId)
            ?? container.decode(String.self, forKey: .firebaseUid)
        displayName = try container.decode(String.self, forKey: .displayName)
        email = try container.decodeIfPresent(String.self, forKey: .email)
        avatarUrl = try container.decodeIfPresent(String.self, forKey: .avatarUrl)
        level = try container.decode(Int.self, forKey: .level)
        score = try container.decode(Int.self, forKey: .score)
        createdAt = try container.decodeIfPresent(Date.self, forKey: .createdAt)
        updatedAt = try container.decodeIfPresent(Date.self, forKey: .updatedAt)
    }

    func encode(to encoder: Encoder) throws {
        var container = encoder.container(keyedBy: CodingKeys.self)

        try container.encode(id, forKey: .id)
        try container.encode(authProviderId, forKey: .authProviderId)
        try container.encode(displayName, forKey: .displayName)
        try container.encodeIfPresent(email, forKey: .email)
        try container.encodeIfPresent(avatarUrl, forKey: .avatarUrl)
        try container.encode(level, forKey: .level)
        try container.encode(score, forKey: .score)
        try container.encodeIfPresent(createdAt, forKey: .createdAt)
        try container.encodeIfPresent(updatedAt, forKey: .updatedAt)
    }
}

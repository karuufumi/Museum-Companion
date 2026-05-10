import Foundation

extension UserDTO {
    func toModel() -> User {
        User(
            id: id,
            authProviderId: authProviderId,
            displayName: displayName,
            email: email,
            avatarUrl: avatarUrl,
            level: level,
            score: score,
            createdAt: createdAt ?? .now,
            updatedAt: updatedAt ?? .now
        )
    }
}

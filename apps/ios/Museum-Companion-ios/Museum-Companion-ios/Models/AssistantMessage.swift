import Foundation
import SwiftUI
import SwiftData
@Model
final class AssistantMessage {
    @Attribute(.unique) var id: UUID
    var role: String // "user" or "assistant"
    var content: String
    var createdAt: Date
    
    init(
        id: UUID = UUID(),
        role: String,
        content: String,
        createdAt: Date = Date()
    ) {
        self.id = id
        self.role = role
        self.content = content
        self.createdAt = createdAt
    }
}

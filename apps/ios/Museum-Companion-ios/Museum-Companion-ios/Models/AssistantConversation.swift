import Foundation
import SwiftUI
import SwiftData

@Model
final class AssistantConversation {
    @Attribute(.unique) var id: String
    var title: String
    var createdAt: Date
    var updatedAt: Date
    
    @Relationship(deleteRule: .cascade)
    var messages: [AssistantMessage]
    
    init(
        id: String,
        title: String = "Museum Assistant",
        createdAt: Date = Date(),
        updatedAt: Date = Date(),
        messages: [AssistantMessage] = []
    ) {
        self.id = id
        self.title = title
        self.createdAt = createdAt
        self.updatedAt = updatedAt
        self.messages = messages
    }
}

import Foundation

extension AssistantMessageDTO {
    func toModel() -> AssistantMessage {
        AssistantMessage(
            id: id,
            role: role,
            content: content,
            createdAt: createdAt ?? .now
        )
    }
}

extension AssistantConversationDTO {
    func toModel() -> AssistantConversation {
        AssistantConversation(
            id: id,
            title: title ?? "Museum Assistant",
            createdAt: createdAt ?? .now,
            updatedAt: updatedAt ?? .now,
            messages: messages.map { $0.toModel() }
        )
    }
}

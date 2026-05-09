import Foundation

struct AssistantMessageDTO: Codable, Identifiable {
    let id: String
    let conversationId: String
    let role: String
    let content: String
    let createdAt: Date?
}

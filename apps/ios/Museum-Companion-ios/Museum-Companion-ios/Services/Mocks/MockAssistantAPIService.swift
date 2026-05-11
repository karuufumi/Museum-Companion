import Foundation

final class MockAssistantAPIService: AssistantAPIService {
    func sendMessage(
        _ text: String,
        conversationId: String?
    ) async throws -> AssistantResponseDTO {
        let resolvedConversationId = conversationId ?? "conversation-001"
        
        let message = AssistantMessageDTO(
            id: UUID().uuidString,
            conversationId: resolvedConversationId,
            role: "assistant",
            content: "I can help you find artworks, plan a route, or explain what you are seeing.",
            createdAt: .now
        )
        
        return AssistantResponseDTO(
            conversationId: resolvedConversationId,
            message: message,
            recommendedArtworkIds: ["artwork-001", "artwork-002"],
            suggestedRoomIds: ["room-001"],
            suggestedTourId: "tour-001"
        )
    }
    
    func generateJourney(
        preferences: JourneyPreferencesDTO
    ) async throws -> SmartJourneyPlanDTO {
        SmartJourneyPlanDTO(
            id: "journey-001",
            title: "Modern Vietnamese Art Highlights",
            description: "A short personalized route through selected artworks and rooms.",
            estimatedDurationMinutes: preferences.availableMinutes ?? 30,
            roomIds: ["room-001", "room-002"],
            artworkIds: ["artwork-001", "artwork-002", "artwork-003"]
        )
    }

    func fetchConversations() async throws -> [AssistantConversationDTO] {
        [
            try await fetchConversation(id: "conversation-001")
        ]
    }
    
    func fetchConversation(
        id: String
    ) async throws -> AssistantConversationDTO {
        AssistantConversationDTO(
            id: id,
            userId: "user-001",
            title: "Museum Assistant",
            messages: [
                AssistantMessageDTO(
                    id: "message-001",
                    conversationId: id,
                    role: "assistant",
                    content: "Welcome! What would you like to explore today?",
                    createdAt: .now
                )
            ],
            createdAt: .now,
            updatedAt: .now
        )
    }
}

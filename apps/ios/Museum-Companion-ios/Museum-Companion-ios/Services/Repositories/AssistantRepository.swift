import Foundation

final class AssistantRepository {
    private let assistantAPI: AssistantAPIService

    init(assistantAPI: AssistantAPIService) {
        self.assistantAPI = assistantAPI
    }

    func sendMessage(
        _ text: String,
        conversationId: String?
    ) async throws -> AssistantResponseDTO {
        return try await assistantAPI.sendMessage(
            text,
            conversationId: conversationId
        )
    }

    func generateJourney(
        preferences: JourneyPreferencesDTO
    ) async throws -> SmartJourneyPlanDTO {
        return try await assistantAPI.generateJourney(
            preferences: preferences
        )
    }

    func fetchConversations() async throws -> [AssistantConversation] {
        let dtos = try await assistantAPI.fetchConversations()
        return dtos.map { $0.toModel() }
    }

    func fetchConversation(id: String) async throws -> AssistantConversation {
        let dto = try await assistantAPI.fetchConversation(
            id: id
        )

        return dto.toModel()
    }
}

import Foundation

final class AssistantRepository {
    private let assistantAPI: AssistantAPIService
    private let tokenStore: AuthTokenStore

    init(
        assistantAPI: AssistantAPIService,
        tokenStore: AuthTokenStore
    ) {
        self.assistantAPI = assistantAPI
        self.tokenStore = tokenStore
    }

    func sendMessage(
        _ text: String,
        conversationId: String?
    ) async throws -> AssistantResponseDTO {
        let authToken = try tokenStore.loadToken()
        return try await assistantAPI.sendMessage(
            text,
            conversationId: conversationId,
            authToken: authToken
        )
    }

    func generateJourney(
        preferences: JourneyPreferencesDTO
    ) async throws -> SmartJourneyPlanDTO {
        let authToken = try tokenStore.loadToken()
        return try await assistantAPI.generateJourney(
            preferences: preferences,
            authToken: authToken
        )
    }

    func fetchConversation(id: String) async throws -> AssistantConversation {
        let authToken = try tokenStore.loadToken()
        let dto = try await assistantAPI.fetchConversation(
            id: id,
            authToken: authToken
        )

        return dto.toModel()
    }
}

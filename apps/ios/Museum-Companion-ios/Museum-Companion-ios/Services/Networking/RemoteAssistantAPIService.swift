import Foundation

final class RemoteAssistantAPIService: AssistantAPIService {
    private let client: BackendAPIClient

    init(client: BackendAPIClient) {
        self.client = client
    }

    func sendMessage(
        _ text: String,
        conversationId: String?,
        authToken: String?
    ) async throws -> AssistantResponseDTO {
        let request = SendAssistantMessageRequest(
            text: text,
            conversationId: conversationId
        )

        return try await client.post(
            "assistant/messages",
            body: request,
            authToken: authToken
        )
    }

    func generateJourney(
        preferences: JourneyPreferencesDTO,
        authToken: String?
    ) async throws -> SmartJourneyPlanDTO {
        try await client.post(
            "assistant/journeys",
            body: preferences,
            authToken: authToken
        )
    }

    func fetchConversation(
        id: String,
        authToken: String?
    ) async throws -> AssistantConversationDTO {
        try await client.get(
            "assistant/conversations/\(id.urlPathEncoded)",
            authToken: authToken
        )
    }
}

private struct SendAssistantMessageRequest: Encodable {
    let text: String
    let conversationId: String?
}

private extension String {
    var urlPathEncoded: String {
        addingPercentEncoding(withAllowedCharacters: .urlPathAllowed) ?? self
    }
}

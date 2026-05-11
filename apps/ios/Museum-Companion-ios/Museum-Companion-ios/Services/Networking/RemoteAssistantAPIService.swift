import Foundation

final class RemoteAssistantAPIService: AssistantAPIService {
    private let client: BackendAPIClient
    private let routePrefix: String
    private let authMode: RequestAuthMode

    init(
        client: BackendAPIClient,
        routePrefix: String = "assistant",
        authMode: RequestAuthMode = .firebase
    ) {
        self.client = client
        self.routePrefix = routePrefix
        self.authMode = authMode
    }

    func sendMessage(
        _ text: String,
        conversationId: String?
    ) async throws -> AssistantResponseDTO {
        let request = SendAssistantMessageRequest(
            text: text,
            conversationId: conversationId
        )

        return try await client.post(
            "\(routePrefix)/messages",
            body: request,
            authMode: authMode
        )
    }

    func generateJourney(
        preferences: JourneyPreferencesDTO
    ) async throws -> SmartJourneyPlanDTO {
        try await client.post(
            "\(routePrefix)/journeys",
            body: preferences,
            authMode: authMode
        )
    }

    func fetchConversations() async throws -> [AssistantConversationDTO] {
        try await client.get(
            "\(routePrefix)/conversations",
            authMode: authMode
        )
    }

    func fetchConversation(
        id: String
    ) async throws -> AssistantConversationDTO {
        try await client.get(
            "\(routePrefix)/conversations/\(id.urlPathEncoded)",
            authMode: authMode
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

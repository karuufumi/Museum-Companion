import Foundation

final class RemoteAssistantAPIService: AssistantAPIService {
    private let client: BackendAPIClient
    private let routePrefix: String
    private let authMode: RequestAuthMode
    private let fallbackRoutePrefix: String?

    init(
        client: BackendAPIClient,
        routePrefix: String = "assistant",
        authMode: RequestAuthMode = .firebase,
        fallbackRoutePrefix: String? = nil
    ) {
        self.client = client
        self.routePrefix = routePrefix
        self.authMode = authMode
        self.fallbackRoutePrefix = fallbackRoutePrefix
    }

    func sendMessage(
        _ text: String,
        conversationId: String?
    ) async throws -> AssistantResponseDTO {
        let request = SendAssistantMessageRequest(
            text: text,
            conversationId: conversationId
        )

        do {
            return try await client.post(
                "\(routePrefix)/messages",
                body: request,
                authMode: authMode
            )
        } catch {
            guard let fallbackRoutePrefix, shouldUsePublicFallback(for: error) else {
                throw error
            }

            return try await client.post(
                "\(fallbackRoutePrefix)/messages",
                body: request,
                authMode: .none
            )
        }
    }

    func generateJourney(
        preferences: JourneyPreferencesDTO
    ) async throws -> SmartJourneyPlanDTO {
        do {
            return try await client.post(
                "\(routePrefix)/journeys",
                body: preferences,
                authMode: authMode
            )
        } catch {
            guard let fallbackRoutePrefix, shouldUsePublicFallback(for: error) else {
                throw error
            }

            return try await client.post(
                "\(fallbackRoutePrefix)/journeys",
                body: preferences,
                authMode: .none
            )
        }
    }

    func fetchConversations() async throws -> [AssistantConversationDTO] {
        do {
            return try await client.get(
                "\(routePrefix)/conversations",
                authMode: authMode
            )
        } catch {
            guard let fallbackRoutePrefix, shouldUsePublicFallback(for: error) else {
                throw error
            }

            return try await client.get(
                "\(fallbackRoutePrefix)/conversations",
                authMode: .none
            )
        }
    }

    func fetchConversation(
        id: String
    ) async throws -> AssistantConversationDTO {
        do {
            return try await client.get(
                "\(routePrefix)/conversations/\(id.urlPathEncoded)",
                authMode: authMode
            )
        } catch {
            guard let fallbackRoutePrefix, shouldUsePublicFallback(for: error) else {
                throw error
            }

            return try await client.get(
                "\(fallbackRoutePrefix)/conversations/\(id.urlPathEncoded)",
                authMode: .none
            )
        }
    }

    private func shouldUsePublicFallback(for error: Error) -> Bool {
        guard let authError = error as? AuthTokenProviderError else {
            return false
        }

        switch authError {
        case .notSignedIn, .missingFirebaseAuth:
            return true
        }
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

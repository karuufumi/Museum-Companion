import Foundation
import Observation

@Observable
final class AssistantChatViewModel {
    var draftMessage = ""

    private(set) var conversationId: String?
    private(set) var messages: [AssistantMessage] = [
        AssistantMessage(
            id: "local-welcome-message",
            role: "assistant",
            content: "Hi, I can help you explore artworks, rooms, and tours.",
            createdAt: .now
        )
    ]
    private(set) var isSending = false
    private(set) var errorMessage: String?

    private let assistantRepository: AssistantRepository

    init(
        assistantRepository: AssistantRepository = AssistantRepository(
            assistantAPI: AppDependencies.shared.assistantAPI,
            tokenStore: AppDependencies.shared.tokenStore
        )
    ) {
        self.assistantRepository = assistantRepository
    }

    func sendDraftMessage() async {
        let text = draftMessage.trimmingCharacters(in: .whitespacesAndNewlines)

        guard !text.isEmpty, !isSending else {
            return
        }

        draftMessage = ""
        errorMessage = nil
        isSending = true

        messages.append(
            AssistantMessage(
                id: "local-user-\(UUID().uuidString)",
                role: "user",
                content: text,
                createdAt: .now
            )
        )

        do {
            let response = try await assistantRepository.sendMessage(
                text,
                conversationId: conversationId
            )

            conversationId = response.conversationId
            messages.append(response.message.toModel())
        } catch {
            errorMessage = error.localizedDescription
        }

        isSending = false
    }
}

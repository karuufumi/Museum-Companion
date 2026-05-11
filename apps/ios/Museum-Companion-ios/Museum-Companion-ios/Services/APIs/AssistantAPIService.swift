import Foundation

protocol AssistantAPIService {
    
    func sendMessage(
        _ text: String,
        conversationId: String?
    ) async throws -> AssistantResponseDTO
    
    
    func generateJourney(
        preferences: JourneyPreferencesDTO
    ) async throws -> SmartJourneyPlanDTO

    func fetchConversations() async throws -> [AssistantConversationDTO]
    
    
    func fetchConversation(
        id: String
    ) async throws -> AssistantConversationDTO
}

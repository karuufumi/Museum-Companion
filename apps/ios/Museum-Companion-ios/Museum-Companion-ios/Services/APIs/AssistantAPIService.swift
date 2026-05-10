import Foundation

protocol AssistantAPIService {
    
    func sendMessage(
        _ text: String,
        conversationId: String?,
        authToken: String?
    ) async throws -> AssistantResponseDTO
    
    
    func generateJourney(
        preferences: JourneyPreferencesDTO,
        authToken: String?
    ) async throws -> SmartJourneyPlanDTO
    
    
    func fetchConversation(
        id: String,
        authToken: String?
    ) async throws -> AssistantConversationDTO
}

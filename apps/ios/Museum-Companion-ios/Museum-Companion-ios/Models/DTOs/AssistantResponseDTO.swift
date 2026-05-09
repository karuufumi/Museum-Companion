//
//  AssistantResponseDTO.swift
//  Museum-Companion-ios
//
//  Created by karlpum on 10/5/26.
//

import Foundation

struct AssistantResponseDTO: Codable {
    let conversationId: String
    let message: AssistantMessageDTO
    let recommendedArtworkIds: [String]?
    let suggestedRoomIds: [String]?
    let suggestedTourId: String?
}

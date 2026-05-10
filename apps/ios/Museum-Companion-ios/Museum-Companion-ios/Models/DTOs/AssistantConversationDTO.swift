//
//  AssistantConversationDTO 2.swift
//  Museum-Companion-ios
//
//  Created by karlpum on 10/5/26.
//


import Foundation

struct AssistantConversationDTO: Codable, Identifiable {
    let id: String
    let userId: String?
    let title: String?
    let messages: [AssistantMessageDTO]
    let createdAt: Date?
    let updatedAt: Date?
}


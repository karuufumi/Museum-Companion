import Foundation

struct SearchCategory: Identifiable, Hashable {
    let id: UUID
    let title: String
    let imageName: String
    
    init(
        id: UUID = UUID(),
        title: String,
        imageName: String
    ) {
        self.id = id
        self.title = title
        self.imageName = imageName
    }
}
//
//  SearchCategory.swift
//  Museum-Companion-ios
//
//  Created by karlpum on 15/4/26.
//


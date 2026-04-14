//
//  CollectionViewModel.swift
//  Museum-Companion-ios
//
//  Created by karlpum on 14/4/26.
//


import Foundation
import Observation

@Observable
final class CollectionViewModel {
    var searchText: String = ""
    private(set) var collections: [Collection] = []
    
    private let museumService: IMuseumService
    
    init(museumService: IMuseumService = MuseumServiceImpl()) {
        self.museumService = museumService
        loadCollections()
    }
    
    var filteredCollections: [Collection] {
        let trimmed = searchText.trimmingCharacters(in: .whitespacesAndNewlines)
        
        guard !trimmed.isEmpty else {
            return collections
        }
        
        return collections.filter {
            $0.title.localizedCaseInsensitiveContains(trimmed) ||
            $0.description.localizedCaseInsensitiveContains(trimmed)
        }
    }
    
    func loadCollections() {
        collections = museumService.fetchCollections()
    }
}

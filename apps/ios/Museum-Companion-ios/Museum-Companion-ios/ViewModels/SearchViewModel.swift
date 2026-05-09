//
//  SearchViewModel.swift
//  Museum-Companion-ios
//
//  Created by karlpum on 15/4/26.
//

import Foundation
import Observation

@Observable
final class SearchViewModel {
    var searchText: String = ""
    
    private let museumService: IMuseumService
    
    let categories: [SearchCategory] = [
        SearchCategory(title: "Artist", imageName: "category_artist"),
        SearchCategory(title: "Artwork", imageName: "category_artwork"),
        SearchCategory(title: "Collection", imageName: "category_collection"),
        SearchCategory(title: "Tours", imageName: "category_tours")
    ]
    
    private(set) var historyArtworks: [Artwork] = []
    
    init(museumService: IMuseumService = MuseumServiceImpl()) {
        self.museumService = museumService
        loadHistoryArtworks()
    }
    
    func loadHistoryArtworks() {
        historyArtworks = Array(museumService.fetchArtworks().prefix(2))
    }
    
    var filteredHistoryArtworks: [Artwork] {
        let trimmed = searchText.trimmingCharacters(in: .whitespacesAndNewlines)
        
        guard !trimmed.isEmpty else {
            return historyArtworks
        }
        
        return historyArtworks.filter {
            $0.title.localizedCaseInsensitiveContains(trimmed) ||
            $0.artist!.name.localizedCaseInsensitiveContains(trimmed)
        }
    }
}

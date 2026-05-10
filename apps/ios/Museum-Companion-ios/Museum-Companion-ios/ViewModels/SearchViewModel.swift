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
    
    private let artworkRepository: ArtworkRepository
    
    let categories: [SearchCategory] = [
        SearchCategory(id: "artist", title: "Artist", imageName: "category_artist"),
        SearchCategory(id: "artwork", title: "Artwork", imageName: "category_artwork"),
        SearchCategory(id: "collection", title: "Collection", imageName: "category_collection"),
        SearchCategory(id: "tours", title: "Tours", imageName: "category_tours")
    ]
    
    private(set) var historyArtworks: [Artwork] = []
    private(set) var isLoading = false
    private(set) var errorMessage: String?
    
    init(
        artworkRepository: ArtworkRepository = ArtworkRepository(
            museumAPI: AppDependencies.shared.museumAPI
        )
    ) {
        self.artworkRepository = artworkRepository
    }
    
    func loadHistoryArtworks() async {
        isLoading = true
        errorMessage = nil
        defer { isLoading = false }

        do {
            historyArtworks = Array(try await artworkRepository.fetchArtworks().prefix(2))
        } catch {
            errorMessage = error.localizedDescription
        }
    }
    
    var filteredHistoryArtworks: [Artwork] {
        let trimmed = searchText.trimmingCharacters(in: .whitespacesAndNewlines)
        
        guard !trimmed.isEmpty else {
            return historyArtworks
        }
        
        return historyArtworks.filter {
            $0.title.localizedCaseInsensitiveContains(trimmed) ||
            ($0.artist?.name.localizedCaseInsensitiveContains(trimmed) ?? false)
        }
    }
}

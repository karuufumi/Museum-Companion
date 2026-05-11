//
//  SearchViewModel.swift
//  Museum-Companion-ios
//
//  Created by karlpum on 15/4/26.
//

import Foundation
import Observation

@MainActor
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
    private(set) var searchResults: [Artwork] = []
    private(set) var isLoading = false
    private(set) var isSearching = false
    private(set) var errorMessage: String?
    private(set) var searchErrorMessage: String?

    private var searchTask: Task<Void, Never>?
    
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

    func searchTextDidChange() {
        searchTask?.cancel()

        let trimmed = searchText.trimmingCharacters(in: .whitespacesAndNewlines)

        guard !trimmed.isEmpty else { 
            searchResults = []
            searchErrorMessage = nil
            isSearching = false
            return
        }

        searchTask = Task { [weak self] in
            try? await Task.sleep(nanoseconds: 300_000_000)

            guard !Task.isCancelled else {
                return
            }

            await self?.performSearch(query: trimmed)
        }
    }

    var displayedArtworks: [Artwork] {
        let trimmed = searchText.trimmingCharacters(in: .whitespacesAndNewlines)
        return trimmed.isEmpty ? historyArtworks : searchResults
    }

    var sectionTitle: String {
        let trimmed = searchText.trimmingCharacters(in: .whitespacesAndNewlines)
        return trimmed.isEmpty ? "Based on your past History" : "Search Results"
    }

    private func performSearch(query: String) async {
        isSearching = true
        searchErrorMessage = nil
        defer { isSearching = false }

        do {
            searchResults = try await artworkRepository.searchArtworks(query: query)
        } catch {
            searchErrorMessage = error.localizedDescription
        }
    }
}

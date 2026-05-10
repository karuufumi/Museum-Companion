//
//  TourViewModel.swift
//  Museum-Companion-ios
//
//  Created by karlpum on 15/4/26.
//

import Foundation
import Observation

@Observable
final class TourViewModel {
    var searchText: String = ""
    private(set) var tours: [Tour] = []
    private(set) var isLoading = false
    private(set) var errorMessage: String?
    
    private let tourRepository: TourRepository
    
    init(
        tourRepository: TourRepository = TourRepository(
            museumAPI: AppDependencies.shared.museumAPI,
            artworkRepository: ArtworkRepository(
                museumAPI: AppDependencies.shared.museumAPI
            )
        )
    ) {
        self.tourRepository = tourRepository
    }
    
    var filteredTours: [Tour] {
        let trimmed = searchText.trimmingCharacters(in: .whitespacesAndNewlines)
        
        guard !trimmed.isEmpty else {
            return tours
        }
        
        return tours.filter {
            $0.title.localizedCaseInsensitiveContains(trimmed) ||
            $0.subtitle.localizedCaseInsensitiveContains(trimmed) ||
            $0.theme.localizedCaseInsensitiveContains(trimmed)
        }
    }
    
    func loadTours() async {
        isLoading = true
        errorMessage = nil
        defer { isLoading = false }

        do {
            tours = try await tourRepository.fetchTours()
        } catch {
            errorMessage = error.localizedDescription
        }
    }
    
    func durationText(for tour: Tour) -> String {
        "\(tour.durationMinutes) mins"
    }
}

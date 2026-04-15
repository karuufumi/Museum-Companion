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
    
    private let museumService: IMuseumService
    
    init(museumService: IMuseumService = MuseumServiceImpl()) {
        self.museumService = museumService
        loadTours()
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
    
    func loadTours() {
        tours = museumService.fetchTours()
    }
    
    func durationText(for tour: Tour) -> String {
        "\(tour.durationMinutes) mins"
    }
}

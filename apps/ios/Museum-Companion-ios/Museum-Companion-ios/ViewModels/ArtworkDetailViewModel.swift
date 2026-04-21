//
//  ArtworkDetailViewModel.swift
//  Museum-Companion-ios
//
//  Created by karlpum on 15/4/26.
//

import Foundation
import Observation

@Observable
final class ArtworkDetailViewModel {
    private let museumService: IMuseumService
    private(set) var artwork: Artwork
    private(set) var recommendations: [ArtworkRecommendation] = []
    
    init(
        artwork: Artwork,
        museumService: IMuseumService = MuseumServiceImpl()
    ) {
        self.artwork = artwork
        self.museumService = museumService
    }
    
    var artistName: String {
        artwork.artist.name
    }
    
    var yearText: String {
        artwork.year
    }
    
    var mediumText: String {
        artwork.medium
    }
    
    var locationText: String {
        artwork.location
    }
    
    var audioText: String {
        artwork.audioDuration ?? "Not available"
    }
    
    var summaryText: String {
        artwork.summary
    }
    
    func updateArtwork(_ artwork: Artwork) {
        self.artwork = artwork
    }
    
    func loadRecommendations(
        journeyViewModel: JourneyViewModel,
        allArtworks: [Artwork]
    ) {
        journeyViewModel.markViewed(artwork.id)
        recommendations = journeyViewModel.recommendations(
            for: artwork,
            allArtworks: allArtworks
        )
    }
}

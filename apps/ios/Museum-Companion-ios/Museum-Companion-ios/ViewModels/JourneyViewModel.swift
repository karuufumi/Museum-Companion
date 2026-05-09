import Foundation
import Observation

@Observable
final class JourneyViewModel {
    private let recommendationService: IJourneyRecommendationService
    private(set) var viewedArtworkIDs: Set<String> = []
    var preferredTags: Set<String> = []
    
    init(
        recommendationService: IJourneyRecommendationService = JourneyRecommendationService()
    ) {
        self.recommendationService = recommendationService
    }
    
    func markViewed(_ artworkID: String) {
        viewedArtworkIDs.insert(artworkID)
    }
    
    func recommendations(
        for artwork: Artwork,
        allArtworks: [Artwork]
    ) -> [ArtworkRecommendation] {
        recommendationService.recommendNext(
            from: artwork,
            allArtworks: allArtworks,
            viewedArtworkIDs: viewedArtworkIDs as! Set<UUID>,
            preferredTags: preferredTags
        )
    }
}

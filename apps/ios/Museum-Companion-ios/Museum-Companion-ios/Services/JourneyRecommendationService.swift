import Foundation

struct ArtworkRecommendation: Identifiable, Hashable {
    let artwork: Artwork
    let score: Int
    let reasons: [String]
    
    var id: String { artwork.id }
}

protocol IJourneyRecommendationService {
    func recommendNext(
        from currentArtwork: Artwork,
        allArtworks: [Artwork],
        viewedArtworkIDs: Set<String>,
        preferredTags: Set<String>
    ) -> [ArtworkRecommendation]
}

final class JourneyRecommendationService: IJourneyRecommendationService {
    func recommendNext(
        from currentArtwork: Artwork,
        allArtworks: [Artwork],
        viewedArtworkIDs: Set<String>,
        preferredTags: Set<String>
    ) -> [ArtworkRecommendation] {
        allArtworks
            .filter { $0.id != currentArtwork.id }
            .filter { !viewedArtworkIDs.contains($0.id) }
            .map { candidate in
                var score = 0
                var reasons: [String] = []
                
                if let candidateArtist = candidate.artist,
                   let currentArtist = currentArtwork.artist,
                   candidateArtist.name == currentArtist.name {
                    score += 4
                    reasons.append("Same artist")
                }
                
                if let candidatePeriod = candidate.period,
                   !candidatePeriod.isEmpty,
                   candidatePeriod == currentArtwork.period {
                    score += 3
                    reasons.append("Same period")
                }
                
                let sharedTags = Set(candidate.tags).intersection(Set(currentArtwork.tags))
                if !sharedTags.isEmpty {
                    score += sharedTags.count * 2
                    reasons.append("Shared themes: \(sharedTags.sorted().joined(separator: ", "))")
                }
                
                if !candidate.location.isEmpty && candidate.location == currentArtwork.location {
                    score += 2
                    reasons.append("In the same location")
                }
                
                let preferredMatches = Set(candidate.tags).intersection(preferredTags)
                if !preferredMatches.isEmpty {
                    score += preferredMatches.count * 2
                    reasons.append("Matches your interests")
                }
                
                if let candidateMedium = candidate.medium,
                   candidateMedium == currentArtwork.medium {
                    score += 1
                    reasons.append("Same medium")
                }
                
                return ArtworkRecommendation(
                    artwork: candidate,
                    score: score,
                    reasons: reasons
                )
            }
            .sorted { lhs, rhs in
                if lhs.score == rhs.score {
                    return lhs.artwork.title < rhs.artwork.title
                }
                return lhs.score > rhs.score
            }
            .prefix(3)
            .map { $0 }
    }
}

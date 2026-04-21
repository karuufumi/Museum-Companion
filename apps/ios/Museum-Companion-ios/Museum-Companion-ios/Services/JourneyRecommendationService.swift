import Foundation

struct ArtworkRecommendation: Identifiable, Hashable {
    let artwork: Artwork
    let score: Int
    let reasons: [String]
    
    var id: UUID { artwork.id }
}

protocol IJourneyRecommendationService {
    func recommendNext(
        from currentArtwork: Artwork,
        allArtworks: [Artwork],
        viewedArtworkIDs: Set<UUID>,
        preferredTags: Set<String>
    ) -> [ArtworkRecommendation]
}

final class JourneyRecommendationService: IJourneyRecommendationService {
    func recommendNext(
        from currentArtwork: Artwork,
        allArtworks: [Artwork],
        viewedArtworkIDs: Set<UUID>,
        preferredTags: Set<String>
    ) -> [ArtworkRecommendation] {
        allArtworks
            .filter { $0.id != currentArtwork.id }
            .filter { !viewedArtworkIDs.contains($0.id) }
            .map { candidate in
                var score = 0
                var reasons: [String] = []
                
                if candidate.artist.name == currentArtwork.artist.name {
                    score += 4
                    reasons.append("Same artist")
                }
                
                if !candidate.period.isEmpty && candidate.period == currentArtwork.period {
                    score += 3
                    reasons.append("Same period")
                }
                
                let sharedTags = Set(candidate.tags).intersection(Set(currentArtwork.tags))
                if !sharedTags.isEmpty {
                    score += sharedTags.count * 2
                    reasons.append("Shared themes: \(sharedTags.sorted().joined(separator: ", "))")
                }
                
                if !candidate.room.isEmpty && candidate.room == currentArtwork.room {
                    score += 2
                    reasons.append("In the same room")
                }
                
                let sharedCollections = Set(candidate.collectionIDs).intersection(Set(currentArtwork.collectionIDs))
                if !sharedCollections.isEmpty {
                    score += 3
                    reasons.append("Same collection")
                }
                
                if currentArtwork.relatedArtworkIDs.contains(candidate.id.uuidString) {
                    score += 5
                    reasons.append("Directly related")
                }
                
                let preferredMatches = Set(candidate.tags).intersection(preferredTags)
                if !preferredMatches.isEmpty {
                    score += preferredMatches.count * 2
                    reasons.append("Matches your interests")
                }
                
                if candidate.medium == currentArtwork.medium {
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

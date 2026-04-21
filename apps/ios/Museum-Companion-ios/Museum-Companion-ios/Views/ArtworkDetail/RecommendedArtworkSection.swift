import SwiftUI

struct RecommendedArtworkSection: View {
    let recommendations: [ArtworkRecommendation]
    let onSelect: (Artwork) -> Void
    
    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            Text("Recommended Next Stops")
                .font(.title3.bold())
            
            if recommendations.isEmpty {
                Text("No recommendations available yet.")
                    .foregroundStyle(.secondary)
            } else {
                ForEach(recommendations) { item in
                    Button {
                        onSelect(item.artwork)
                    } label: {
                        VStack(alignment: .leading, spacing: 8) {
                            HStack(alignment: .top) {
                                VStack(alignment: .leading, spacing: 4) {
                                    Text(item.artwork.title)
                                        .font(.headline)
                                        .foregroundStyle(.primary)
                                    
                                    Text("\(item.artwork.artist.name) • \(item.artwork.room)")
                                        .font(.subheadline)
                                        .foregroundStyle(.secondary)
                                }
                                
                                Spacer()
                                
                                Text("\(item.score)")
                                    .font(.caption.bold())
                                    .padding(.horizontal, 10)
                                    .padding(.vertical, 6)
                                    .background(.thinMaterial)
                                    .clipShape(Capsule())
                            }
                            
                            if !item.reasons.isEmpty {
                                Text(item.reasons.joined(separator: " • "))
                                    .font(.caption)
                                    .foregroundStyle(.secondary)
                            }
                        }
                        .padding()
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .background(Color(.secondarySystemBackground))
                        .clipShape(RoundedRectangle(cornerRadius: 16))
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }
}

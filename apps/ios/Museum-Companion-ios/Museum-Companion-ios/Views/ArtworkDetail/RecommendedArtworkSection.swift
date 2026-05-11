import SwiftUI

struct RecommendedArtworkSection: View {
    let recommendations: [ArtworkRecommendation]
    let onSelect: (Artwork) -> Void
    
    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            Text("Recommended Next Stops")
                .font(AppFonts.semibold(18))
                .foregroundStyle(.black.opacity(0.9))
            
            if recommendations.isEmpty {
                Text("No recommendations yet")
                    .font(AppFonts.body(14))
                    .foregroundStyle(AppColors.mutedText)
            } else {
                ForEach(recommendations) { item in
                    Button {
                        onSelect(item.artwork)
                    } label: {
                        HStack {
                            VStack(alignment: .leading, spacing: 4) {
                                Text(item.artwork.title)
                                    .font(AppFonts.semibold(14))
                                    .foregroundStyle(AppColors.title)
                                    .lineLimit(2)
                                
                                Text(item.reasons.joined(separator: " • "))
                                    .font(AppFonts.body(12))
                                    .foregroundStyle(AppColors.mutedText)
                                    .lineLimit(2)
                            }
                            .frame(maxWidth: .infinity, alignment: .leading)
                            
                            Spacer()
                            
                            Text("\(item.score)")
                                .font(AppFonts.semibold(12))
                                .padding(6)
                                .background(Color.white.opacity(0.7))
                                .clipShape(Capsule())
                        }
                        .padding(12)
                        .background(Color.white.opacity(0.6))
                        .clipShape(RoundedRectangle(cornerRadius: 12))
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }
}

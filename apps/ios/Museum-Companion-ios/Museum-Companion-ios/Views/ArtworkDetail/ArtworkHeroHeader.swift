import SwiftUI

struct ArtworkHeroHeader: View {
    let artwork: Artwork
    
    var body: some View {
        VStack(alignment: .leading, spacing: 14) {
            AppRemoteImage(
                urlString: artwork.displayImageUrl,
                height: 220,
                cornerRadius: 14,
                fallbackAssetName: artwork.fallbackImageAssetName
            )
            
            VStack(alignment: .leading, spacing: 6) {
                Text("Artwork")
                    .font(AppFonts.body(11))
                    .foregroundStyle(AppColors.mutedText)
                
                Text(artwork.title)
                    .font(AppFonts.heading(22))
                    .foregroundStyle(AppColors.title)
                    .lineLimit(3)
                    .minimumScaleFactor(0.82)
                    .multilineTextAlignment(.leading)
                    .fixedSize(horizontal: false, vertical: true)
                
                Text(artwork.artist?.name ?? "Unknown Artist")
                    .font(AppFonts.medium(14))
                    .foregroundStyle(.black.opacity(0.82))
                    .lineLimit(2)
                
                Text(artwork.location)
                    .font(AppFonts.body(13))
                    .foregroundStyle(AppColors.mutedText)
                    .lineLimit(2)
            }
            .frame(maxWidth: .infinity, alignment: .leading)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

import SwiftUI

struct ArtworkHeroHeader: View {
    let artwork: Artwork
    
    var body: some View {
        VStack(alignment: .leading, spacing: 14) {
            AppRemoteImage(
                urlString: artwork.displayImageUrl,
                height: 280,
                cornerRadius: 18,
                fallbackAssetName: artwork.fallbackImageAssetName
            )
            
            VStack(alignment: .leading, spacing: 6) {
                Text("Artwork")
                    .font(AppFonts.body(12))
                    .foregroundStyle(AppColors.mutedText)
                
                Text(artwork.title)
                    .font(AppFonts.heading(28))
                    .foregroundStyle(AppColors.title)
                    .lineLimit(3)
                    .multilineTextAlignment(.leading)
                    .fixedSize(horizontal: false, vertical: true)
                
                Text(artwork.artist?.name ?? "Unknown Artist")
                    .font(AppFonts.medium(16))
                    .foregroundStyle(.black.opacity(0.82))
                    .lineLimit(2)
                
                Text(artwork.location)
                    .font(AppFonts.body(14))
                    .foregroundStyle(AppColors.mutedText)
                    .lineLimit(2)
            }
            .frame(maxWidth: .infinity, alignment: .leading)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

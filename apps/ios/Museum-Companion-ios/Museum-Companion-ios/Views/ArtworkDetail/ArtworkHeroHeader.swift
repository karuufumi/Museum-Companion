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
                    .font(AppFonts.heading(30))
                    .foregroundStyle(AppColors.title)
                
                Text(artwork.artist!.name)
                    .font(AppFonts.medium(16))
                    .foregroundStyle(.black.opacity(0.82))
                
                Text(artwork.location)
                    .font(AppFonts.body(14))
                    .foregroundStyle(AppColors.mutedText)
            }
        }
    }
}

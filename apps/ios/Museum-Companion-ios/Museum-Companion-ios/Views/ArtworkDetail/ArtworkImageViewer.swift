import SwiftUI

struct ArtworkImageViewer: View {
    @Environment(\.dismiss) private var dismiss
    let artwork: Artwork
    
    var body: some View {
        ZStack(alignment: .topLeading) {
            AppColors.background
                .ignoresSafeArea()
            
            VStack(spacing: 20) {
                HStack {
                    BackButtonView {
                        dismiss()
                    }
                    Spacer()
                }
                .padding(.horizontal, 24)
                .padding(.top, 22)
                
                Spacer()
                
                AppRemoteImage(
                    urlString: artwork.imageUrl,
                    height: 420,
                    cornerRadius: 18
                )
                .padding(.horizontal, 24)
                
                VStack(spacing: 6) {
                    Text(artwork.title)
                        .font(AppFonts.headingMedium(22))
                        .foregroundStyle(AppColors.title)
                    
                    Text(artwork.artist?.name ?? "Unknown Artist")
                        .font(AppFonts.body(14))
                        .foregroundStyle(AppColors.mutedText)
                }
                
                Spacer()
            }
        }
        .toolbar(.hidden, for: .navigationBar)
    }
}

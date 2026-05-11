//
//  HistoryArtworkCard.swift
//  Museum-Companion-ios
//
//  Created by karlpum on 15/4/26.
//

import SwiftUI


struct HistoryArtworkCard: View {
    let artwork: Artwork
    
    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            AppRemoteImage(
                urlString: artwork.displayImageUrl,
                height: 108,
                cornerRadius: 0,
                fallbackAssetName: artwork.fallbackImageAssetName
            )
            
            Text(artwork.title)
                .font(AppFonts.semibold(13))
                .foregroundStyle(.black.opacity(0.92))
                .lineLimit(2)
            
            Text(artwork.artist?.name ?? "Unknown Artist")
                .font(AppFonts.body(11))
                .foregroundStyle(AppColors.mutedText)
                .lineLimit(1)
        }
    }
}

#Preview {
    HistoryArtworkCard(
        artwork: MuseumMockData.artworks[0]
    )
    .padding()
    .background(AppColors.background)
}

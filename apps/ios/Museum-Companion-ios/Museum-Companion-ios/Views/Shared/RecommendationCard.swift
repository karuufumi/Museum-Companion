//
//  RecommendationCard.swift
//  Museum-Companion-ios
//
//  Created by karlpum on 15/4/26.
//

import SwiftUI

struct RecommendationCard: View {
    let imageUrl: String?
    let title: String
    let subtitle: String
    var fallbackAssetName: String?
    
    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            AppRemoteImage(
                urlString: imageUrl,
                height: 86,
                cornerRadius: 0,
                fallbackAssetName: fallbackAssetName
            )
            
            Text(title)
                .font(AppFonts.semibold(13))
                .foregroundStyle(.black.opacity(0.9))
                .lineLimit(2)
            
            Text(subtitle)
                .font(AppFonts.body(11))
                .foregroundStyle(AppColors.mutedText)
                .lineLimit(1)
        }
        .frame(width: 145, alignment: .leading)
    }
}

import SwiftUI

struct TourCard: View {
    let imageName: String
    let title: String
    let durationText: String
    
    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            AppAssetImage(name: imageName, height: 100, cornerRadius: 8)
            
            Text(title)
                .font(AppFonts.body(13))
                .foregroundStyle(.black.opacity(0.9))
                .lineLimit(2)
            
            Text(durationText)
                .font(AppFonts.body(10))
                .foregroundStyle(AppColors.mutedText)
        }
    }
}

#Preview {
    TourCard(
        imageName: "tour_love",
        title: "A Story of Love",
        durationText: "12 mins"
    )
    .padding()
    .background(AppColors.background)
}//
//  TourCard.swift
//  Museum-Companion-ios
//
//  Created by karlpum on 15/4/26.
//


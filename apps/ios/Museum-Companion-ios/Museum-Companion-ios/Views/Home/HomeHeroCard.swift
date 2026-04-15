//
//  HomeHeroCard.swift
//  Museum-Companion-ios
//
//  Created by karlpum on 15/4/26.
//

import SwiftUI

struct HomeHeroCard: View {
    let imageName: String
    let title: String
    let subtitle: String
    
    var body: some View {
        ZStack(alignment: .bottomLeading) {
            AppAssetImage(name: imageName, height: 470, cornerRadius: 0)
            
            LinearGradient(
                colors: [
                    .clear,
                    .black.opacity(0.2),
                    .black.opacity(0.65)
                ],
                startPoint: .top,
                endPoint: .bottom
            )
            
            VStack(alignment: .leading, spacing: 8) {
                Text(title)
                    .font(.custom("PlayfairDisplay-Bold", size: 28))
                    .foregroundStyle(.white)
                    .multilineTextAlignment(.leading)
                
                Text(subtitle)
                    .font(.custom("PlayfairDisplay-Medium", size: 13))
                    .foregroundStyle(.white.opacity(0.9))
                
                Button(action: {}) {
                    HStack(spacing: 8) {
                        Text("Learn more")
                            .font(AppFonts.semibold(13))
                        Image(systemName: "arrow.right")
                            .font(.system(size: 12, weight: .semibold))
                    }
                    .foregroundStyle(.white)
                }
                .padding(.top, 10)
            }
            .padding(.horizontal, 16)
            .padding(.bottom, 18)
        }
        .clipShape(RoundedRectangle(cornerRadius: 0))
    }
}

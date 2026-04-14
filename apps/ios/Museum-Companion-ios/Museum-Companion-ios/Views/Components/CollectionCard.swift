//
//  CollectionCard.swift
//  Museum-Companion-ios
//
//  Created by karlpum on 14/4/26.
//

import SwiftUI

struct CollectionCard: View {
    let collection: Collection
    let accentColor: Color
    let mutedText: Color
    
    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            ZStack {
                Image(collection.coverImageName)
                    .resizable()
                    .scaledToFill()
                    .frame(height: 150)
                    .frame(maxWidth: .infinity)
                    .clipped()
                
                RoundedRectangle(cornerRadius: 0)
                    .stroke(.clear, lineWidth: 3)
            }
            
            Text(collection.title)
                .font(.custom("Inter-Medium", size: 19))
                .foregroundStyle(.black.opacity(0.85))
            
            Text("\(collection.artworkIDs.count) pieces")
                .font(.custom("Inter-Regular", size: 14))
                .foregroundStyle(mutedText)
        }
    }
}

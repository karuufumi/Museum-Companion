//
//  BackButtonView.swift
//  Museum-Companion-ios
//
//  Created by karlpum on 15/4/26.
//

import SwiftUI

struct BackButtonView: View {
    let action: () -> Void
    
    var body: some View {
        Button(action: action) {
            Image(systemName: "arrow.left")
                .font(.system(size: 22, weight: .regular))
                .foregroundStyle(.black.opacity(0.85))
        }
        .buttonStyle(.plain)
    }
}

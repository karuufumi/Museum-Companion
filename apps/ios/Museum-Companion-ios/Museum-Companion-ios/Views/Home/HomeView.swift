//
//  HomeView.swift
//  Museum-Companion-ios
//
//  Created by karlpum on 15/4/26.
//

import SwiftUI

struct HomeView: View {
    @State private var searchText: String = ""
    
    var body: some View {
        NavigationStack {
            ZStack(alignment: .bottom) {
                AppColors.background
                    .ignoresSafeArea()
                
                ScrollView(showsIndicators: false) {
                    VStack(alignment: .leading, spacing: 22) {
                        topBar
                        SearchBar(text: $searchText)
                        heroSection
                        recommendationsSection
                        
                        Spacer(minLength: 120)
                    }
                    .padding(.horizontal, 24)
                    .padding(.top, 22)
                }
            }
            .toolbar(.hidden, for: .navigationBar)
        }
    }
    
    private var topBar: some View {
        HStack {
            Button(action: {}) {
                Image(systemName: "line.3.horizontal")
                    .font(.system(size: 22, weight: .regular))
                    .foregroundStyle(.black.opacity(0.85))
            }
            .buttonStyle(.plain)
            
            Spacer()
        }
    }
    
    private var heroSection: some View {
        ZStack(alignment: .leading) {
            HomeHeroCard(
                imageName: "home_hero_art",
                title: "Nông Dân Làm\nViệc",
                subtitle: "-Bùi Xuân Quý, 1919"
            )
            
            HStack {
                Button(action: {}) {
                    Image(systemName: "chevron.left")
                        .font(.system(size: 22, weight: .light))
                        .foregroundStyle(.white.opacity(0.95))
                }
                .buttonStyle(.plain)
                
                Spacer()
            }
            .padding(.horizontal, 10)
        }
    }
    
    private var recommendationsSection: some View {
        VStack(alignment: .leading, spacing: 14) {
            Text("Recommendations")
                .font(AppFonts.heading(20))
                .foregroundStyle(.black.opacity(0.9))
            
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 18) {
                    RecommendationCard(
                        imageName: "rec_art_1",
                        title: "La perfection du femme",
                        subtitle: "Nguyen Gia Tri"
                    )
                    
                    RecommendationCard(
                        imageName: "rec_art_2",
                        title: "La perfection du femme",
                        subtitle: "Nguyen Gia Tri"
                    )
                }
            }
        }
    }
}

#Preview {
    HomeView()
}

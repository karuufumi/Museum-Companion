//
//  HomeView.swift
//  Museum-Companion-ios
//
//  Created by karlpum on 15/4/26.
//

import SwiftUI

struct HomeView: View {
    @State private var viewModel = HomeViewModel()
    
    var body: some View {
        NavigationStack {
            ZStack(alignment: .bottom) {
                AppColors.background
                    .ignoresSafeArea()
                
                ScrollView(showsIndicators: false) {
                    VStack(alignment: .leading, spacing: 22) {
                        topBar
                        SearchBar(text: $viewModel.searchText)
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
        .task {
            await viewModel.loadRecommendations()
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
            
            if viewModel.isLoading {
                ProgressView()
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 24)
            } else if let errorMessage = viewModel.errorMessage {
                Text(errorMessage)
                    .font(AppFonts.body(13))
                    .foregroundStyle(AppColors.mutedText)
            } else {
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 18) {
                        ForEach(viewModel.recommendedArtworks, id: \.id) { artwork in
                            NavigationLink {
                                ArtworkDetailView(artwork: artwork)
                            } label: {
                                RecommendationCard(
                                    imageUrl: artwork.displayImageUrl,
                                    title: artwork.title,
                                    subtitle: artwork.artist?.name ?? "Unknown Artist",
                                    fallbackAssetName: artwork.fallbackImageAssetName
                                )
                            }
                            .buttonStyle(.plain)
                        }
                    }
                }
            }
        }
    }
}

#Preview {
    HomeView()
}

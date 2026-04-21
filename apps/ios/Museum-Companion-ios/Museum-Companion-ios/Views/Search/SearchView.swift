//
//  SearchView.swift
//  Museum-Companion-ios
//
//  Created by karlpum on 15/4/26.
//

import SwiftUI

struct SearchView: View {
    @Environment(\.dismiss) private var dismiss
    @State private var viewModel = SearchViewModel()
    
    private let columns = [
        GridItem(.flexible(), spacing: 14),
        GridItem(.flexible(), spacing: 14)
    ]
    
    private let historyColumns = [
        GridItem(.flexible(), spacing: 18),
        GridItem(.flexible(), spacing: 18)
    ]
    
    var body: some View {
        NavigationStack {
            ZStack {
                AppColors.background
                    .ignoresSafeArea()
                
                ScrollView(showsIndicators: false) {
                    VStack(alignment: .leading, spacing: 22) {
                        topBar
                        SearchBar(text: $viewModel.searchText, placeholder: "Search")
                        categoriesSection
                        historySection
                        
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
            BackButtonView {
                dismiss()
            }
            
            Spacer()
        }
    }
    
    private var categoriesSection: some View {
        LazyVGrid(columns: columns, spacing: 14) {
            ForEach(viewModel.categories) { category in
                if category.title == "Tours" {
                    NavigationLink(destination: destinationView(for: category)) {
                        CategoryPill(
                            title: category.title,
                            imageName: category.imageName
                        )
                    }
                    .buttonStyle(.plain)
                } else {
                    CategoryPill(
                        title: category.title,
                        imageName: category.imageName
                    )
                }
            }
        }
    }
    @ViewBuilder
    private func destinationView(for category: SearchCategory) -> some View {
        switch category.title {
        case "Tours":
            TourView()
        default:
            EmptyView()
        }
    }
    
    
    private var historySection: some View {
        VStack(alignment: .leading, spacing: 14) {
            Text("Based on your past History")
                .font(AppFonts.semibold(18))
                .foregroundStyle(.black.opacity(0.92))
            
            LazyVGrid(columns: historyColumns, alignment: .leading, spacing: 18) {
                ForEach(viewModel.filteredHistoryArtworks) { artwork in
                    NavigationLink(destination: ArtworkDetailView(artwork: artwork)) {
                        HistoryArtworkCard(artwork: artwork)
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }
}

#Preview {
    SearchView()
}

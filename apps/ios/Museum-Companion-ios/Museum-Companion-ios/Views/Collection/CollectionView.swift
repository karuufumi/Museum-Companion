//
//  CollectionView.swift
//  Museum-Companion-ios
//
//  Created by karlpum on 15/4/26.
//

import SwiftUI

struct CollectionView: View {
    @State private var viewModel = CollectionViewModel()
    
    private let columns = [
        GridItem(.flexible(), spacing: 22),
        GridItem(.flexible(), spacing: 22)
    ]
    
    var body: some View {
        NavigationStack {
            ZStack(alignment: .bottom) {
                AppColors.background
                    .ignoresSafeArea()
                
                ScrollView(showsIndicators: false) {
                    VStack(alignment: .leading, spacing: 22) {
                        topBar
                        titleSection
                        searchBar
                        collectionGrid
                        Spacer(minLength: 120)
                    }
                    .padding(.horizontal, 28)
                    .padding(.top, 24)
                }
            }
            .toolbar(.hidden, for: .navigationBar)
        }
    }
    
    private var topBar: some View {
        HStack {
            Spacer()
        }
        .frame(height: 6)
    }
    
    private var titleSection: some View {
        Text("Collection")
            .font(AppFonts.heading(30))
            .foregroundStyle(AppColors.title)
    }
    
    private var searchBar: some View {
        SearchBar(text: $viewModel.searchText, placeholder: "Search")
    }
    
    private var collectionGrid: some View {
        LazyVGrid(columns: columns, alignment: .leading, spacing: 28) {
            ForEach(viewModel.filteredCollections) { collection in
                NavigationLink {
                    CollectionDetailView(collection: collection)
                } label: {
                    CollectionCard(
                        collection: collection,
                        accentColor: AppColors.accent,
                        mutedText: AppColors.mutedText
                    )
                }
                .buttonStyle(.plain)
            }
        }
    }
}

#Preview {
    CollectionView()
}

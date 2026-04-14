//
//  CollectionView.swift
//  Museum-Companion-ios
//
//  Created by karlpum on 14/4/26.
//

import SwiftUI

struct CollectionView: View {
    @State private var viewModel = CollectionViewModel()
    
    private let bgColor = Color(red: 0.97, green: 0.96, blue: 0.93)
    private let titleColor = Color(red: 0.53, green: 0.12, blue: 0.12)
    private let accentColor = Color(red: 0.78, green: 0.64, blue: 0.35)
    private let navBg = Color(red: 0.89, green: 0.87, blue: 0.84)
    private let mutedText = Color(red: 0.35, green: 0.33, blue: 0.30)
    
    private let columns = [
        GridItem(.flexible(), spacing: 22),
        GridItem(.flexible(), spacing: 22)
    ]
    
    var body: some View {
        ZStack(alignment: .bottom) {
            bgColor.ignoresSafeArea()
            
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
            
            bottomNav
                .padding(.horizontal, 10)
                .padding(.bottom, 10)
        }
    }
    
    private var topBar: some View {
        HStack {
            Button(action: {}) {
                Image(systemName: "arrow.left")
                    .font(.system(size: 24, weight: .regular))
                    .foregroundStyle(.black.opacity(0.85))
            }
            Spacer()
        }
    }
    
    private var titleSection: some View {
        Text("Collection")
            .font(.custom("PlayfairDisplay-Bold", size: 30))
            .foregroundStyle(titleColor)
    }
    
    private var searchBar: some View {
        HStack(spacing: 12) {
            Image(systemName: "magnifyingglass")
                .font(.system(size: 21, weight: .regular))
                .foregroundStyle(.black)
            
            TextField("Search", text: $viewModel.searchText)
                .font(.custom("Inter-Medium", size: 18))
                .foregroundStyle(.black)
        }
        .padding(.horizontal, 18)
        .frame(height: 58)
        .background(Color.gray.opacity(0.18))
        .clipShape(Capsule())
    }
    
    private var collectionGrid: some View {
        LazyVGrid(columns: columns, alignment: .leading, spacing: 28) {
            ForEach(viewModel.filteredCollections) { collection in
                CollectionCard(
                    collection: collection,
                    accentColor: accentColor,
                    mutedText: mutedText
                )
            }
        }
    }
    
    private var bottomNav: some View {
        HStack {
            navItem(icon: "house", title: "Home", selected: false)
            Spacer()
            navItem(icon: "magnifyingglass", title: "Search", selected: true)
            Spacer()
            navItem(icon: "qrcode.viewfinder", title: "Code", selected: false)
            Spacer()
            navItem(icon: "map", title: "Map", selected: false)
            Spacer()
            navItem(icon: "person", title: "Profile", selected: false)
        }
        .padding(.horizontal, 28)
        .padding(.vertical, 14)
        .background(navBg)
        .clipShape(Capsule())
        .shadow(color: .black.opacity(0.06), radius: 10, y: 2)
    }
    
    private func navItem(icon: String, title: String, selected: Bool) -> some View {
        VStack(spacing: 6) {
            Image(systemName: icon)
                .font(.system(size: 28, weight: .regular))
            Text(title)
                .font(.custom(selected ? "Inter-SemiBold" : "Inter-Regular", size: 13))
        }
        .foregroundStyle(selected ? accentColor : Color.gray)
    }
}

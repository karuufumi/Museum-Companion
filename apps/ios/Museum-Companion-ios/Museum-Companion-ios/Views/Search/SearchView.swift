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
        .task {
            await viewModel.loadHistoryArtworks()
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
            ForEach(viewModel.categories, id: \.id) { category in
                if category.title == "Tours" {
                    NavigationLink {
                        TourView()
                    } label: {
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
    
    private var historySection: some View {
        VStack(alignment: .leading, spacing: 14) {
            Text("Based on your past History")
                .font(AppFonts.semibold(18))
                .foregroundStyle(.black.opacity(0.92))
            
            if viewModel.isLoading {
                ProgressView()
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 24)
            } else if let errorMessage = viewModel.errorMessage {
                Text(errorMessage)
                    .font(AppFonts.body(13))
                    .foregroundStyle(AppColors.mutedText)
            } else {
                LazyVGrid(columns: historyColumns, alignment: .leading, spacing: 18) {
                    ForEach(viewModel.filteredHistoryArtworks, id: \.id) { artwork in
                        NavigationLink {
                            ArtworkDetailView(artwork: artwork)
                        } label: {
                            HistoryArtworkCard(artwork: artwork)
                        }
                        .buttonStyle(.plain)
                    }
                }
            }
        }
    }
}

#Preview {
    SearchView()
}

import SwiftUI

struct TourView: View {
    @Environment(\.dismiss) private var dismiss
    @State private var viewModel = TourViewModel()
    
    private let columns = [
        GridItem(.flexible(), spacing: 18),
        GridItem(.flexible(), spacing: 18)
    ]
    
    var body: some View {
        NavigationStack {
            ZStack {
                AppColors.background
                    .ignoresSafeArea()
                
                ScrollView(showsIndicators: false) {
                    VStack(alignment: .leading, spacing: 20) {
                        BackButtonView {
                            dismiss()
                        }
                        
                        Text("Tour")
                            .font(AppFonts.heading(28))
                            .foregroundStyle(AppColors.title)
                        
                        SearchBar(text: $viewModel.searchText, placeholder: "Search")
                        
                        tourGrid
                        
                        Spacer(minLength: 120)
                    }
                    .padding(.horizontal, 24)
                    .padding(.top, 22)
                }
            }
            .toolbar(.hidden, for: .navigationBar)
        }
        .task {
            await viewModel.loadTours()
        }
    }

    @ViewBuilder
    private var tourGrid: some View {
        if viewModel.isLoading {
            ProgressView()
                .frame(maxWidth: .infinity)
                .padding(.vertical, 24)
        } else if let errorMessage = viewModel.errorMessage {
            Text(errorMessage)
                .font(AppFonts.body(13))
                .foregroundStyle(AppColors.mutedText)
        } else {
            LazyVGrid(columns: columns, alignment: .leading, spacing: 22) {
                ForEach(viewModel.filteredTours) { tour in
                    NavigationLink(destination: TourDetailView(tour: tour)) {
                        TourCard(
                            imageName: tour.coverImageUrl ?? "",
                            title: tour.title,
                            durationText: viewModel.durationText(for: tour)
                        )
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }
}

#Preview {
    TourView()
}

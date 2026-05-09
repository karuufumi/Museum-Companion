import SwiftUI

struct CollectionDetailView: View {
    @Environment(\.dismiss) private var dismiss
    @State private var viewModel: CollectionDetailViewModel
    
    private let columns = [
        GridItem(.flexible(), spacing: 18),
        GridItem(.flexible(), spacing: 18)
    ]
    
    init(collection: MuseumCollection) {
        _viewModel = State(initialValue: CollectionDetailViewModel(collection: collection))
    }
    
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
                        
                        AppRemoteImage(
                            urlString: viewModel.collection.coverImageUrl,
                            height: 220,
                            cornerRadius: 18
                        )
                        
                        VStack(alignment: .leading, spacing: 8) {
                            Text(viewModel.collection.title)
                                .font(AppFonts.heading(28))
                                .foregroundStyle(AppColors.title)
                            
                            Text(viewModel.artworkCountText)
                                .font(AppFonts.body(14))
                                .foregroundStyle(AppColors.mutedText)
                            
                            Text(viewModel.collection.collectionDescription)
                                .font(AppFonts.body(15))
                                .foregroundStyle(.black.opacity(0.82))
                                .lineSpacing(4)
                        }
                        
                        VStack(alignment: .leading, spacing: 14) {
                            Text("Artworks")
                                .font(AppFonts.semibold(18))
                                .foregroundStyle(.black.opacity(0.9))
                            
                            LazyVGrid(columns: columns, alignment: .leading, spacing: 20) {
                                ForEach(viewModel.artworks, id: \.id) { artwork in
                                    NavigationLink {
                                        ArtworkDetailView(artwork: artwork)
                                    } label: {
                                        VStack(alignment: .leading, spacing: 8) {
                                            AppRemoteImage(
                                                urlString: artwork.imageUrl,
                                                height: 120,
                                                cornerRadius: 8
                                            )
                                            
                                            Text(artwork.title)
                                                .font(AppFonts.semibold(13))
                                                .foregroundStyle(.black.opacity(0.92))
                                                .lineLimit(2)
                                            
                                            Text(artwork.artist?.name ?? "Unknown Artist")
                                                .font(AppFonts.body(11))
                                                .foregroundStyle(AppColors.mutedText)
                                                .lineLimit(1)
                                        }
                                    }
                                    .buttonStyle(.plain)
                                }
                            }
                        }
                        
                        Spacer(minLength: 120)
                    }
                    .padding(.horizontal, 24)
                    .padding(.top, 22)
                }
            }
            .toolbar(.hidden, for: .navigationBar)
        }
    }
}

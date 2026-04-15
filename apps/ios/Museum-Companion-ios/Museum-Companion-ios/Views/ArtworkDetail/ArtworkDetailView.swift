import SwiftUI

struct ArtworkDetailView: View {
    @Environment(\.dismiss) private var dismiss
    @State private var viewModel: ArtworkDetailViewModel
    
    init(artwork: Artwork) {
        _viewModel = State(initialValue: ArtworkDetailViewModel(artwork: artwork))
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
                        
                        AppAssetImage(
                            name: viewModel.artwork.imageName,
                            height: 330,
                            cornerRadius: 18
                        )
                        
                        VStack(alignment: .leading, spacing: 10) {
                            Text(viewModel.artwork.title)
                                .font(AppFonts.heading(28))
                                .foregroundStyle(AppColors.title)
                            
                            Text(viewModel.artistName)
                                .font(AppFonts.medium(16))
                                .foregroundStyle(.black.opacity(0.88))
                        }
                        
                        VStack(alignment: .leading, spacing: 12) {
                            ArtworkInfoRow(label: "Year", value: viewModel.yearText)
                            ArtworkInfoRow(label: "Medium", value: viewModel.mediumText)
                            ArtworkInfoRow(label: "Location", value: viewModel.locationText)
                            ArtworkInfoRow(label: "Audio", value: viewModel.audioText)
                        }
                        .padding(.top, 4)
                        
                        VStack(alignment: .leading, spacing: 10) {
                            Text("Overview")
                                .font(AppFonts.semibold(18))
                                .foregroundStyle(.black.opacity(0.9))
                            
                            Text(viewModel.artwork.summary)
                                .font(AppFonts.body(15))
                                .foregroundStyle(AppColors.mutedText)
                                .lineSpacing(4)
                        }
                        
                        HStack(spacing: 12) {
                            Button(action: {}) {
                                Label("Play Audio", systemImage: "play.fill")
                                    .font(AppFonts.semibold(14))
                                    .foregroundStyle(.white)
                                    .frame(maxWidth: .infinity)
                                    .frame(height: 44)
                                    .background(AppColors.title)
                                    .clipShape(RoundedRectangle(cornerRadius: 10))
                            }
                            
                            Button(action: {}) {
                                Image(systemName: "heart")
                                    .font(.system(size: 18, weight: .medium))
                                    .foregroundStyle(AppColors.title)
                                    .frame(width: 44, height: 44)
                                    .background(Color.white.opacity(0.8))
                                    .clipShape(RoundedRectangle(cornerRadius: 10))
                            }
                        }
                        .padding(.top, 6)
                        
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

#Preview {
    ArtworkDetailView(artwork: MuseumMockData.artworks[0])
}

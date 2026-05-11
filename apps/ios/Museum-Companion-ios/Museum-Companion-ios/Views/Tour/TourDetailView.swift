import SwiftData
import SwiftUI

struct TourDetailView: View {
    @Environment(\.dismiss) private var dismiss
    @Environment(\.modelContext) private var modelContext
    let tour: Tour
    @State private var isSaved = false
    @State private var showTourSession = false
    
    private var artworks: [Artwork] {
        tour.artworks
    }
    
    var body: some View {
        ZStack {
            AppColors.background
                .ignoresSafeArea()
            
            ScrollView(showsIndicators: false) {
                VStack(alignment: .leading, spacing: 18) {
                    BackButtonView {
                        dismiss()
                    }
                    
                    AppRemoteImage(
                        urlString: tour.coverImageUrl,
                        height: 240,
                        cornerRadius: 18
                    )
                    
                    VStack(alignment: .leading, spacing: 8) {
                        Text("Tour")
                            .font(AppFonts.body(12))
                            .foregroundStyle(AppColors.mutedText)
                        
                        Text(tour.title)
                            .font(AppFonts.heading(30))
                            .foregroundStyle(AppColors.title)
                        
                        Text(tour.subtitle)
                            .font(AppFonts.medium(15))
                            .foregroundStyle(.black.opacity(0.84))
                        
                        Text("\(tour.durationMinutes) min")
                            .font(AppFonts.body(14))
                            .foregroundStyle(AppColors.mutedText)
                    }
                    
                    Text(tour.tourDescription)
                        .font(AppFonts.body(15))
                        .foregroundStyle(AppColors.mutedText)
                        .lineSpacing(4)
                    
                    HStack(spacing: 12) {
                        Button {
                            showTourSession = true
                        } label: {
                            Text("Start")
                                .font(AppFonts.semibold(15))
                                .foregroundStyle(.white)
                                .frame(maxWidth: .infinity)
                                .frame(height: 46)
                                .background(AppColors.title)
                                .clipShape(RoundedRectangle(cornerRadius: 10))
                        }

                        Button(action: {
                            toggleSavedTour()
                        }) {
                            Label(
                                isSaved ? "Saved" : "Save",
                                systemImage: isSaved ? "bookmark.fill" : "bookmark"
                            )
                            .font(AppFonts.semibold(14))
                            .foregroundStyle(AppColors.title)
                            .frame(width: 112, height: 46)
                            .background(Color.white.opacity(0.75))
                            .clipShape(RoundedRectangle(cornerRadius: 10))
                        }
                    }
                    .padding(.top, 4)
                    
                    VStack(alignment: .leading, spacing: 14) {
                        Text("Stops")
                            .font(AppFonts.semibold(18))
                            .foregroundStyle(.black.opacity(0.9))
                        
                        ForEach(Array(artworks.enumerated()), id: \.element.id) { index, artwork in
                            NavigationLink {
                                ArtworkDetailView(artwork: artwork)
                            } label: {
                                HStack(spacing: 12) {
                                    AppRemoteImage(
                                        urlString: artwork.imageUrl,
                                        height: 74,
                                        cornerRadius: 10
                                    )
                                    .frame(width: 74)
                                    .clipped()
                                    
                                    VStack(alignment: .leading, spacing: 4) {
                                        Text("\(index + 1). \(artwork.title)")
                                            .font(AppFonts.semibold(15))
                                            .foregroundStyle(AppColors.title)
                                        
                                        Text(artwork.artist?.name ?? "Unknown Artist")
                                            .font(AppFonts.body(13))
                                            .foregroundStyle(AppColors.mutedText)
                                        
                                        Text(artwork.location)
                                            .font(AppFonts.body(12))
                                            .foregroundStyle(AppColors.mutedText)
                                    }
                                    
                                    Spacer()
                                }
                                .padding(10)
                                .background(Color.white.opacity(0.65))
                                .clipShape(RoundedRectangle(cornerRadius: 12))
                            }
                            .buttonStyle(.plain)
                        }
                    }
                    .padding(.top, 10)
                    
                    Spacer(minLength: 120)
                }
                .padding(.horizontal, 24)
                .padding(.top, 22)
            }
        }
        .toolbar(.hidden, for: .navigationBar)
        .onAppear {
            refreshSavedState()
        }
        .navigationDestination(isPresented: $showTourSession) {
            TourSessionView(tour: tour)
        }
    }

    private func refreshSavedState() {
        do {
            let repository = SavedItemsRepository(modelContext: modelContext)
            isSaved = try repository.isTourSaved(tour)
        } catch {
            isSaved = false
        }
    }

    private func toggleSavedTour() {
        do {
            let repository = SavedItemsRepository(modelContext: modelContext)
            isSaved = try repository.toggleTour(tour)
        } catch {
            isSaved = false
        }
    }
}

import SwiftUI

struct RoomDetailView: View {
    @Environment(\.dismiss) private var dismiss
    let room: MuseumRoom
    
    private var relatedArtworks: [Artwork] {
        MuseumMockData.artworks.filter { artwork in
            room.artworks.contains(artwork.title)
        }
    }
    
    var body: some View {
        ZStack {
            AppColors.background
                .ignoresSafeArea()
            
            ScrollView(showsIndicators: false) {
                VStack(alignment: .leading, spacing: 20) {
                    BackButtonView {
                        dismiss()
                    }
                    
                    VStack(alignment: .leading, spacing: 8) {
                        Text("Room \(room.roomNumber)")
                            .font(AppFonts.body(12))
                            .foregroundStyle(AppColors.mutedText)
                        
                        Text(room.title)
                            .font(AppFonts.heading(28))
                            .foregroundStyle(AppColors.title)
                        
                        Text("\(room.building) • \(room.floor)")
                            .font(AppFonts.medium(15))
                            .foregroundStyle(.black.opacity(0.82))
                    }
                    
                    VStack(alignment: .leading, spacing: 10) {
                        Text("Overview")
                            .font(AppFonts.semibold(18))
                            .foregroundStyle(.black.opacity(0.9))
                        
                        Text(room.description)
                            .font(AppFonts.body(15))
                            .foregroundStyle(AppColors.mutedText)
                            .lineSpacing(4)
                    }
                    
                    VStack(alignment: .leading, spacing: 12) {
                        Text("Featured Artworks")
                            .font(AppFonts.semibold(18))
                            .foregroundStyle(.black.opacity(0.9))
                        
                        if relatedArtworks.isEmpty {
                            Text("No linked artworks yet.")
                                .font(AppFonts.body(14))
                                .foregroundStyle(AppColors.mutedText)
                        } else {
                            ForEach(relatedArtworks) { artwork in
                                NavigationLink(destination: ArtworkDetailView(artwork: artwork)) {
                                    HStack(spacing: 12) {
                                        AppAssetImage(
                                            name: artwork.imageName,
                                            height: 72,
                                            cornerRadius: 10
                                        )
                                        .frame(width: 72)
                                        .clipped()
                                        
                                        VStack(alignment: .leading, spacing: 4) {
                                            Text(artwork.title)
                                                .font(AppFonts.semibold(15))
                                                .foregroundStyle(AppColors.title)
                                            
                                            Text(artwork.artist.name)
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

#Preview {
    RoomDetailView(room: MuseumMapMockData.building1Floor1Rooms[0])
}

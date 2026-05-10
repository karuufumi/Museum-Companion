import SwiftUI

struct RoomInfoSheetView: View {
    let room: MuseumRoom
    let onExploreMore: () -> Void
    
    var body: some View {
        VStack(alignment: .leading, spacing: 18) {
            Capsule()
                .fill(Color.gray.opacity(0.35))
                .frame(width: 42, height: 5)
                .frame(maxWidth: .infinity)
                .padding(.top, 8)
            
            HStack(alignment: .top, spacing: 14) {
                ZStack {
                    Circle()
                        .fill(AppColors.title)
                        .frame(width: 52, height: 52)

                    Text(room.roomNumber)
                        .font(AppFonts.semibold(20))
                        .foregroundStyle(.white)
                }

                VStack(alignment: .leading, spacing: 6) {
                    Text("Selected Room")
                        .font(AppFonts.body(12))
                        .foregroundStyle(AppColors.mutedText)
                    
                    Text(room.title)
                        .font(AppFonts.headingMedium(24))
                        .foregroundStyle(AppColors.title)
                    
                    Text("\(room.building) • Floor \(room.floor)")
                        .font(AppFonts.body(14))
                        .foregroundStyle(AppColors.mutedText)
                }
            }

            HStack(spacing: 10) {
                infoBadge(
                    icon: "paintpalette",
                    title: "\(room.artworks.count)",
                    subtitle: "Artworks"
                )

                infoBadge(
                    icon: "location",
                    title: "Room \(room.roomNumber)",
                    subtitle: "Current stop"
                )
            }
            
            Text(room.roomDescription)
                .font(AppFonts.body(15))
                .foregroundStyle(.black.opacity(0.84))
                .lineSpacing(4)
            
            if !room.artworks.isEmpty {
                VStack(alignment: .leading, spacing: 8) {
                    Text("Featured Artworks")
                        .font(AppFonts.semibold(16))
                        .foregroundStyle(.black.opacity(0.9))
                    
                    ForEach(room.artworks, id: \.self) { artwork in
                        Text(verbatim: "• " + artwork.title)
                            .font(AppFonts.body(14))
                            .foregroundStyle(AppColors.mutedText)
                    }
                }
            }
            
            Button(action: onExploreMore) {
                Text("Explore more!")
                    .font(AppFonts.semibold(15))
                    .foregroundStyle(.white)
                    .frame(maxWidth: .infinity)
                    .frame(height: 50)
                    .background(AppColors.title)
                    .clipShape(RoundedRectangle(cornerRadius: 30))
            }
            .buttonStyle(.plain)
            .padding(.top, 4)
            
            Spacer(minLength: 0)
        }
        .padding(.horizontal, 24)
        .padding(.bottom, 28)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top)
        .background(AppColors.background)
    }

    private func infoBadge(
        icon: String,
        title: String,
        subtitle: String
    ) -> some View {
        HStack(spacing: 9) {
            Image(systemName: icon)
                .font(.system(size: 15, weight: .semibold))
                .foregroundStyle(AppColors.accent)
                .frame(width: 28, height: 28)
                .background(AppColors.accent.opacity(0.14))
                .clipShape(Circle())

            VStack(alignment: .leading, spacing: 2) {
                Text(title)
                    .font(AppFonts.semibold(13))
                    .foregroundStyle(AppColors.title)

                Text(subtitle)
                    .font(AppFonts.body(10))
                    .foregroundStyle(AppColors.mutedText)
            }

            Spacer(minLength: 0)
        }
        .padding(10)
        .frame(maxWidth: .infinity)
        .background(AppColors.cardBackground)
        .clipShape(RoundedRectangle(cornerRadius: 14))
    }
}

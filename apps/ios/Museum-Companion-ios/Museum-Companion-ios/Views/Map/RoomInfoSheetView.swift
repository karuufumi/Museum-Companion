import SwiftUI

struct RoomInfoSheetView: View {
    let room: MuseumRoom
    
    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            Capsule()
                .fill(Color.gray.opacity(0.35))
                .frame(width: 42, height: 5)
                .frame(maxWidth: .infinity)
                .padding(.top, 8)
            
            VStack(alignment: .leading, spacing: 6) {
                Text("Room \(room.roomNumber)")
                    .font(AppFonts.body(12))
                    .foregroundStyle(AppColors.mutedText)
                
                Text(room.title)
                    .font(AppFonts.headingMedium(24))
                    .foregroundStyle(AppColors.title)
                
                Text("\(room.building) • \(room.floor)")
                    .font(AppFonts.body(14))
                    .foregroundStyle(AppColors.mutedText)
            }
            
            Text(room.description)
                .font(AppFonts.body(15))
                .foregroundStyle(.black.opacity(0.84))
                .lineSpacing(4)
            
            if !room.artworks.isEmpty {
                VStack(alignment: .leading, spacing: 8) {
                    Text("Featured Artworks")
                        .font(AppFonts.semibold(16))
                        .foregroundStyle(.black.opacity(0.9))
                    
                    ForEach(room.artworks, id: \.self) { artwork in
                        Text("• \(artwork)")
                            .font(AppFonts.body(14))
                            .foregroundStyle(AppColors.mutedText)
                    }
                }
            }
            
            Spacer(minLength: 0)
        }
        .padding(.horizontal, 24)
        .padding(.bottom, 24)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top)
        .background(AppColors.background)
    }
}

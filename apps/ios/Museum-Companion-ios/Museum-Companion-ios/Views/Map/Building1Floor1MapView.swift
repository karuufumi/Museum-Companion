import SwiftUI

struct Building1Floor1MapView: View {
    let rooms: [MuseumRoom]
    let onSelectRoom: (MuseumRoom) -> Void
    
    var body: some View {
        GeometryReader { geometry in
            ZStack {
                RoundedRectangle(cornerRadius: 24)
                    .fill(Color.white.opacity(0.65))
                
                // outer building
                RoundedRectangle(cornerRadius: 16)
                    .stroke(AppColors.title.opacity(0.35), lineWidth: 2)
                    .padding(18)
                
                // courtyard hole
                Rectangle()
                    .fill(AppColors.background)
                    .frame(width: geometry.size.width * 0.22, height: geometry.size.height * 0.18)
                    .position(x: geometry.size.width * 0.5, y: geometry.size.height * 0.33)
                
                ForEach(rooms) { room in
                    roomView(room: room)
                }
                
                Text("Building 1 • Floor 1")
                    .font(AppFonts.semibold(14))
                    .foregroundStyle(AppColors.title.opacity(0.85))
                    .padding(.horizontal, 14)
                    .padding(.vertical, 8)
                    .background(Color.white.opacity(0.85))
                    .clipShape(Capsule())
                    .position(x: geometry.size.width * 0.5, y: geometry.size.height - 26)
            }
        }
        .frame(height: 560)
    }
    
    @ViewBuilder
    private func roomView(room: MuseumRoom) -> some View {
        Button {
            onSelectRoom(room)
        } label: {
            ZStack {
                RoundedRectangle(cornerRadius: 8)
                    .fill(AppColors.title.opacity(0.14))
                    .overlay(
                        RoundedRectangle(cornerRadius: 8)
                            .stroke(AppColors.title.opacity(0.55), lineWidth: 1.2)
                    )
                
                Text(room.roomNumber)
                    .font(AppFonts.semibold(15))
                    .foregroundStyle(AppColors.title)
            }
            .frame(width: room.frame.width, height: room.frame.height)
            .position(x: room.frame.midX, y: room.frame.midY)
        }
        .buttonStyle(.plain)
    }
}

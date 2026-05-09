import SwiftUI

struct Building1Floor1MapView: View {
    let rooms: [MuseumRoom]
    let onSelectRoom: (MuseumRoom) -> Void
    
    var body: some View {
        GeometryReader { geometry in
            ZStack {
                RoundedRectangle(cornerRadius: 26)
                    .fill(Color.white.opacity(0.75))
                
                RoundedRectangle(cornerRadius: 18)
                    .stroke(AppColors.title.opacity(0.20), lineWidth: 2)
                    .padding(24)
                
                Rectangle()
                    .fill(Color(red: 0.82, green: 0.78, blue: 0.66).opacity(0.22))
                    .frame(
                        width: geometry.size.width * 0.24,
                        height: geometry.size.height * 0.28
                    )
                    .position(
                        x: geometry.size.width * 0.5,
                        y: geometry.size.height * 0.285
                    )
                
                ForEach(rooms, id: \.id) { room in
                    roomView(room: room, geometry: geometry)
                }
                
                VStack(spacing: 4) {
                    Text("Building 1")
                        .font(AppFonts.semibold(15))
                        .foregroundStyle(AppColors.title)
                    
                    Text("Floor 1")
                        .font(AppFonts.body(12))
                        .foregroundStyle(AppColors.mutedText)
                }
                .padding(.horizontal, 16)
                .padding(.vertical, 10)
                .background(Color.white.opacity(0.92))
                .clipShape(RoundedRectangle(cornerRadius: 14))
                .position(
                    x: geometry.size.width * 0.5,
                    y: geometry.size.height - 28
                )
            }
        }
        .frame(height: 620)
    }
    
    @ViewBuilder
    private func roomView(room: MuseumRoom, geometry: GeometryProxy) -> some View {
        let color = color(for: room.roomNumber)
        let width = geometry.size.width * room.mapWidth
        let height = geometry.size.height * room.mapHeight
        let x = geometry.size.width * room.mapX
        let y = geometry.size.height * room.mapY
        
        Button {
            onSelectRoom(room)
        } label: {
            ZStack {
                RoundedRectangle(cornerRadius: 10)
                    .fill(color.opacity(0.10))
                    .overlay(
                        RoundedRectangle(cornerRadius: 10)
                            .stroke(color.opacity(0.55), lineWidth: 1.6)
                    )
                
                VStack(spacing: 6) {
                    Text(room.roomNumber)
                        .font(AppFonts.semibold(20))
                        .foregroundStyle(color)
                    
                    if height >= 80 {
                        Text(shortLabel(for: room))
                            .font(AppFonts.body(11))
                            .foregroundStyle(color.opacity(0.82))
                            .multilineTextAlignment(.center)
                            .lineLimit(2)
                    }
                }
            }
            .frame(width: width, height: height)
            .position(x: x, y: y)
        }
        .buttonStyle(.plain)
    }
    
    private func shortLabel(for room: MuseumRoom) -> String {
        switch room.roomNumber {
        case "4": return "Front Hall"
        case "5": return "Outer Left"
        case "6": return "Inner Left"
        case "7": return "Inner Right"
        case "8": return "Outer Right"
        default: return ""
        }
    }
    
    private func color(for roomNumber: String) -> Color {
        switch roomNumber {
        case "1": return Color(red: 0.67, green: 0.42, blue: 0.39)
        case "2": return Color(red: 0.75, green: 0.56, blue: 0.30)
        case "3": return Color(red: 0.58, green: 0.45, blue: 0.73)
        case "4": return Color(red: 0.68, green: 0.38, blue: 0.38)
        case "5": return Color(red: 0.39, green: 0.56, blue: 0.74)
        case "6": return Color(red: 0.35, green: 0.63, blue: 0.58)
        case "7": return Color(red: 0.49, green: 0.58, blue: 0.31)
        case "8": return Color(red: 0.79, green: 0.53, blue: 0.63)
        default: return AppColors.title
        }
    }
}

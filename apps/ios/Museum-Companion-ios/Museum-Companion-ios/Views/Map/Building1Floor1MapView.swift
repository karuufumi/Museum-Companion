import SwiftUI

struct Building1Floor1MapView: View {
    let rooms: [MuseumRoom]
    let selectedRoom: MuseumRoom?
    let onSelectRoom: (MuseumRoom) -> Void
    @State private var pulseSelectedRoom = false
    
    var body: some View {
        GeometryReader { geometry in
            let planRect = floorPlanRect(in: geometry.size)

            ZStack {
                RoundedRectangle(cornerRadius: 26)
                    .fill(Color.white.opacity(0.75))
                
                RoundedRectangle(cornerRadius: 18)
                    .stroke(AppColors.title.opacity(0.20), lineWidth: 2)
                    .frame(width: planRect.width, height: planRect.height)
                    .position(x: planRect.midX, y: planRect.midY)
                
                Rectangle()
                    .fill(Color(red: 0.82, green: 0.78, blue: 0.66).opacity(0.22))
                    .frame(
                        width: planRect.width * 0.68,
                        height: planRect.height * 0.10
                    )
                    .position(
                        x: planRect.midX,
                        y: planRect.minY + planRect.height * 0.54
                    )
                
                ForEach(rooms, id: \.id) { room in
                    roomView(room: room, planRect: planRect)
                }

                if let selectedRoom {
                    selectionInfoCard(room: selectedRoom)
                        .position(
                            x: geometry.size.width * 0.5,
                            y: 74
                        )
                        .transition(.scale(scale: 0.94).combined(with: .opacity))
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
                    y: geometry.size.height - 34
                )
            }
        }
        .frame(height: 460)
        .onAppear {
            pulseSelectedRoom = true
        }
    }
    
    @ViewBuilder
    private func roomView(room: MuseumRoom, planRect: CGRect) -> some View {
        let color = color(for: room.roomNumber)
        let width = planRect.width * room.mapWidth
        let height = planRect.height * room.mapHeight
        let x = clamped(
            planRect.minX + planRect.width * room.mapX + width / 2,
            min: planRect.minX + width / 2,
            max: planRect.maxX - width / 2
        )
        let y = clamped(
            planRect.minY + planRect.height * room.mapY,
            min: planRect.minY + height / 2,
            max: planRect.maxY - height / 2
        )
        let isSelected = selectedRoom?.id == room.id
        
        Button {
            onSelectRoom(room)
        } label: {
            ZStack {
                if isSelected {
                    RoundedRectangle(cornerRadius: 14)
                        .fill(color.opacity(pulseSelectedRoom ? 0.28 : 0.12))
                        .frame(width: width + 20, height: height + 20)
                        .blur(radius: 8)
                        .animation(
                            .easeInOut(duration: 0.95).repeatForever(autoreverses: true),
                            value: pulseSelectedRoom
                        )
                }

                RoundedRectangle(cornerRadius: 10)
                    .fill(color.opacity(isSelected ? 0.34 : 0.10))
                    .overlay(
                        RoundedRectangle(cornerRadius: 10)
                            .stroke(
                                isSelected ? AppColors.accent : color.opacity(0.55),
                                lineWidth: isSelected ? 3 : 1.6
                            )
                    )
                    .shadow(
                        color: isSelected ? color.opacity(0.45) : .clear,
                        radius: isSelected ? 14 : 0,
                        x: 0,
                        y: 0
                    )
                
                VStack(spacing: 6) {
                    if isSelected {
                        Image(systemName: "mappin.circle.fill")
                            .font(.system(size: 18, weight: .semibold))
                            .foregroundStyle(AppColors.title)
                    }

                    Text(room.roomNumber)
                        .font(AppFonts.semibold(isSelected ? 24 : 20))
                        .foregroundStyle(isSelected ? AppColors.title : color)
                    
                    if height >= 58 {
                        Text(shortLabel(for: room))
                            .font(AppFonts.body(11))
                            .foregroundStyle(isSelected ? AppColors.title.opacity(0.86) : color.opacity(0.82))
                            .multilineTextAlignment(.center)
                            .lineLimit(2)
                    }
                }
            }
            .frame(width: width, height: height)
            .position(x: x, y: y)
        }
        .buttonStyle(.plain)
        .scaleEffect(isSelected ? 1.03 : 1.0)
        .animation(.spring(response: 0.28, dampingFraction: 0.78), value: isSelected)
    }

    private func floorPlanRect(in size: CGSize) -> CGRect {
        CGRect(
            x: 24,
            y: 30,
            width: size.width - 48,
            height: size.height - 78
        )
    }

    private func clamped(_ value: CGFloat, min minimum: CGFloat, max maximum: CGFloat) -> CGFloat {
        Swift.min(Swift.max(value, minimum), maximum)
    }

    private func selectionInfoCard(room: MuseumRoom) -> some View {
        HStack(spacing: 12) {
            ZStack {
                Circle()
                    .fill(AppColors.title)
                    .frame(width: 38, height: 38)

                Text(room.roomNumber)
                    .font(AppFonts.semibold(16))
                    .foregroundStyle(.white)
            }

            VStack(alignment: .leading, spacing: 3) {
                Text(room.title)
                    .font(AppFonts.semibold(14))
                    .foregroundStyle(AppColors.title)
                    .lineLimit(1)

                Text("\(room.artworks.count) featured artwork\(room.artworks.count == 1 ? "" : "s")")
                    .font(AppFonts.body(11))
                    .foregroundStyle(AppColors.mutedText)
                    .lineLimit(1)
            }

            Spacer(minLength: 0)

            Image(systemName: "sparkles")
                .font(.system(size: 16, weight: .semibold))
                .foregroundStyle(AppColors.accent)
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 12)
        .frame(width: 286)
        .background(AppColors.navBackground.opacity(0.96))
        .clipShape(RoundedRectangle(cornerRadius: 18))
        .overlay {
            RoundedRectangle(cornerRadius: 18)
                .stroke(AppColors.accent.opacity(0.55), lineWidth: 1)
        }
        .shadow(color: .black.opacity(0.12), radius: 14, x: 0, y: 8)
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

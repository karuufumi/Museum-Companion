import SwiftUI

struct MapView: View {
    @State private var selectedBuilding = "Building 1"
    @State private var selectedFloor = "Floor 1"
    @State private var selectedRoom: MuseumRoom?
    @State private var exploredRoom: MuseumRoom?
    @State private var rooms: [MuseumRoom] = MuseumMapMockData.building1Floor1Rooms
    @State private var isLoadingRooms = false
    @State private var roomLoadError: String?

    private let roomRepository = MuseumRoomRepository(
        museumAPI: AppDependencies.shared.museumAPI,
        artworkRepository: ArtworkRepository(
            museumAPI: AppDependencies.shared.museumAPI
        )
    )
    
    private let buildings = ["Building 1", "Building 2", "Building 3", "Yard"]
    private let floors = ["Floor 1"]
    
    var body: some View {
        NavigationStack {
            ZStack {
                AppColors.background
                    .ignoresSafeArea()
                
                ScrollView(showsIndicators: false) {
                    VStack(alignment: .leading, spacing: 20) {
                        Text("Museum Map")
                            .font(AppFonts.heading(28))
                            .foregroundStyle(AppColors.title)
                        
                        buildingTabs
                        
                        floorPicker
                        
                        Text("FIRST FLOOR PLAN")
                            .font(AppFonts.semibold(16))
                            .foregroundStyle(AppColors.title)
                        
                        if selectedBuilding == "Building 1" && selectedFloor == "Floor 1" {
                            Building1Floor1MapView(
                                rooms: building1Floor1Rooms,
                                selectedRoom: selectedRoom
                            ) { room in
                                withAnimation(.spring(response: 0.32, dampingFraction: 0.82)) {
                                    selectedRoom = room
                                }
                            }
                        } else {
                            RoundedRectangle(cornerRadius: 24)
                                .fill(Color.white.opacity(0.65))
                                .frame(height: 560)
                                .overlay {
                                    VStack(spacing: 12) {
                                        Image(systemName: "map")
                                            .font(.system(size: 52))
                                            .foregroundStyle(.gray.opacity(0.7))
                                        
                                        Text("Map placeholder")
                                            .font(AppFonts.body(18))
                                            .foregroundStyle(AppColors.mutedText)
                                    }
                                }
                        }

                        if isLoadingRooms {
                            ProgressView()
                                .frame(maxWidth: .infinity)
                        } else if let roomLoadError {
                            Text(roomLoadError)
                                .font(AppFonts.body(14))
                                .foregroundStyle(AppColors.mutedText)
                        }
                        
                        Spacer(minLength: 120)
                    }
                    .padding(.horizontal, 24)
                    .padding(.top, 22)
                }
            }
            .toolbar(.hidden, for: .navigationBar)
            .sheet(item: $selectedRoom) { room in
                RoomInfoSheetView(
                    room: room,
                    onExploreMore: {
                        selectedRoom = nil
                        
                        DispatchQueue.main.asyncAfter(deadline: .now() + 0.2) {
                            exploredRoom = room
                        }
                    }
                )
                .presentationDetents([.fraction(0.52), .large])
                .presentationDragIndicator(.visible)
                .presentationCornerRadius(30)
            }
            .navigationDestination(item: $exploredRoom) { room in
                RoomDetailView(room: room)
            }
            .task {
                await loadRooms()
            }
        }
    }

    private var building1Floor1Rooms: [MuseumRoom] {
        let remoteRooms = rooms.filter { room in
            room.building == selectedBuilding && room.floor == 1
        }

        return remoteRooms.isEmpty ? MuseumMapMockData.building1Floor1Rooms : remoteRooms
    }

    private func loadRooms() async {
        isLoadingRooms = true
        roomLoadError = nil
        defer { isLoadingRooms = false }

        do {
            rooms = try await roomRepository.fetchRooms()
        } catch {
            roomLoadError = error.localizedDescription
        }
    }
    
    private var buildingTabs: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 12) {
                ForEach(buildings, id: \.self) { building in
                    Button {
                        selectedBuilding = building
                    } label: {
                        Text(building)
                            .font(AppFonts.medium(14))
                            .foregroundStyle(
                                selectedBuilding == building
                                ? .white
                                : AppColors.mutedText
                            )
                            .padding(.horizontal, 18)
                            .padding(.vertical, 12)
                            .background(
                                selectedBuilding == building
                                ? AppColors.title
                                : Color.white.opacity(0.7)
                            )
                            .clipShape(Capsule())
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }
    
    private var floorPicker: some View {
        Menu {
            ForEach(floors, id: \.self) { floor in
                Button(floor) {
                    selectedFloor = floor
                }
            }
        } label: {
            HStack(spacing: 10) {
                Text(selectedFloor)
                    .font(AppFonts.medium(16))
                    .foregroundStyle(.black.opacity(0.85))
                
                Image(systemName: "chevron.down")
                    .foregroundStyle(.black.opacity(0.7))
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 14)
            .background(Color.white.opacity(0.75))
            .clipShape(RoundedRectangle(cornerRadius: 14))
        }
    }
}

#Preview {
    MapView()
}

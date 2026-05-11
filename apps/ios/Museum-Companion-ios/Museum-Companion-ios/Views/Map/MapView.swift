import SwiftData
import SwiftUI

struct MapView: View {
    @Environment(\.modelContext) private var modelContext

    @State private var selectedBuilding = "Building 1"
    @State private var selectedFloor = "Floor 1"
    @State private var selectedRoom: MuseumRoom?
    @State private var exploredRoom: MuseumRoom?
    @State private var rooms: [MuseumRoom] = []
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
                            if building1Floor1Rooms.isEmpty {
                                mapUnavailableView
                            } else {
                                Building1Floor1MapView(
                                    rooms: building1Floor1Rooms,
                                    selectedRoom: selectedRoom
                                ) { room in
                                    withAnimation(.spring(response: 0.32, dampingFraction: 0.82)) {
                                        selectedRoom = room
                                    }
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
                loadCachedRooms()
                await loadRooms()
            }
        }
    }

    private var building1Floor1Rooms: [MuseumRoom] {
        rooms
            .filter { room in
                room.building == selectedBuilding && room.floor == 1
            }
            .sorted { lhs, rhs in
                localizedRoomNumber(lhs.roomNumber) < localizedRoomNumber(rhs.roomNumber)
            }
    }

    private var mapUnavailableView: some View {
        RoundedRectangle(cornerRadius: 24)
            .fill(Color.white.opacity(0.65))
            .frame(height: 460)
            .overlay {
                VStack(spacing: 12) {
                    if isLoadingRooms {
                        ProgressView()
                    } else {
                        Image(systemName: "map")
                            .font(.system(size: 44))
                            .foregroundStyle(.gray.opacity(0.65))
                    }

                    Text(isLoadingRooms ? "Loading museum map" : "Map data unavailable")
                        .font(AppFonts.body(16))
                        .foregroundStyle(AppColors.mutedText)
                }
            }
    }

    private func loadCachedRooms() {
        do {
            var descriptor = FetchDescriptor<MuseumRoom>(
                sortBy: [
                    SortDescriptor(\.floor),
                    SortDescriptor(\.roomNumber)
                ]
            )
            descriptor.includePendingChanges = true
            rooms = try modelContext.fetch(descriptor)
        } catch {
            roomLoadError = error.localizedDescription
        }
    }

    private func loadRooms() async {
        isLoadingRooms = true
        roomLoadError = nil
        defer { isLoadingRooms = false }

        do {
            let fetchedRooms = try await roomRepository.fetchRooms()
            rooms = try persistRooms(fetchedRooms)
        } catch {
            roomLoadError = error.localizedDescription
        }
    }

    private func persistRooms(_ fetchedRooms: [MuseumRoom]) throws -> [MuseumRoom] {
        let existingRooms = try modelContext.fetch(FetchDescriptor<MuseumRoom>())
        let existingRoomsById = Dictionary(
            uniqueKeysWithValues: existingRooms.map { room in
                (room.id, room)
            }
        )
        let fetchedRoomIds = Set(fetchedRooms.map(\.id))

        for existingRoom in existingRooms where !fetchedRoomIds.contains(existingRoom.id) {
            modelContext.delete(existingRoom)
        }

        for fetchedRoom in fetchedRooms {
            let persistedRoom = existingRoomsById[fetchedRoom.id] ?? MuseumRoom(
                id: fetchedRoom.id,
                roomNumber: fetchedRoom.roomNumber,
                title: fetchedRoom.title,
                building: fetchedRoom.building,
                floor: fetchedRoom.floor,
                roomDescription: fetchedRoom.roomDescription,
                mapX: fetchedRoom.mapX,
                mapY: fetchedRoom.mapY,
                mapWidth: fetchedRoom.mapWidth,
                mapHeight: fetchedRoom.mapHeight
            )

            if existingRoomsById[fetchedRoom.id] == nil {
                modelContext.insert(persistedRoom)
            }

            persistedRoom.roomNumber = fetchedRoom.roomNumber
            persistedRoom.title = fetchedRoom.title
            persistedRoom.building = fetchedRoom.building
            persistedRoom.floor = fetchedRoom.floor
            persistedRoom.roomDescription = fetchedRoom.roomDescription
            persistedRoom.mapX = fetchedRoom.mapX
            persistedRoom.mapY = fetchedRoom.mapY
            persistedRoom.mapWidth = fetchedRoom.mapWidth
            persistedRoom.mapHeight = fetchedRoom.mapHeight
            persistedRoom.artworks = try fetchedRoom.artworks.map { artwork in
                try persistedArtwork(from: artwork)
            }
        }

        try modelContext.save()
        loadCachedRooms()
        return rooms
    }

    private func persistedArtwork(from artwork: Artwork) throws -> Artwork {
        let artworkId = artwork.id
        let descriptor = FetchDescriptor<Artwork>(
            predicate: #Predicate { $0.id == artworkId }
        )

        let persistedArtwork: Artwork
        if let existingArtwork = try modelContext.fetch(descriptor).first {
            persistedArtwork = existingArtwork
        } else {
            persistedArtwork = Artwork(
                id: artwork.id,
                title: artwork.title,
                artist: nil,
                year: artwork.year,
                period: artwork.period,
                material: artwork.material,
                medium: artwork.medium,
                artworkDescription: artwork.artworkDescription,
                location: artwork.location,
                imageUrl: artwork.imageUrl,
                audioUrl: artwork.audioUrl,
                qrCode: artwork.qrCode,
                tags: artwork.tags
            )
            modelContext.insert(persistedArtwork)
        }

        persistedArtwork.title = artwork.title
        persistedArtwork.year = artwork.year
        persistedArtwork.period = artwork.period
        persistedArtwork.material = artwork.material
        persistedArtwork.medium = artwork.medium
        persistedArtwork.artworkDescription = artwork.artworkDescription
        persistedArtwork.location = artwork.location
        persistedArtwork.imageUrl = artwork.imageUrl
        persistedArtwork.audioUrl = artwork.audioUrl
        persistedArtwork.qrCode = artwork.qrCode
        persistedArtwork.tags = artwork.tags

        if let artist = artwork.artist {
            persistedArtwork.artist = try persistedArtist(from: artist)
        }

        return persistedArtwork
    }

    private func persistedArtist(from artist: Artist) throws -> Artist {
        let artistId = artist.id
        let descriptor = FetchDescriptor<Artist>(
            predicate: #Predicate { $0.id == artistId }
        )

        let persistedArtist: Artist
        if let existingArtist = try modelContext.fetch(descriptor).first {
            persistedArtist = existingArtist
        } else {
            persistedArtist = Artist(
                id: artist.id,
                name: artist.name,
                birthYear: artist.birthYear,
                deathYear: artist.deathYear,
                nationality: artist.nationality,
                biography: artist.biography,
                imageUrl: artist.imageUrl
            )
            modelContext.insert(persistedArtist)
        }

        persistedArtist.name = artist.name
        persistedArtist.birthYear = artist.birthYear
        persistedArtist.deathYear = artist.deathYear
        persistedArtist.nationality = artist.nationality
        persistedArtist.biography = artist.biography
        persistedArtist.imageUrl = artist.imageUrl

        return persistedArtist
    }

    private func localizedRoomNumber(_ roomNumber: String) -> Int {
        Int(roomNumber) ?? Int.max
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

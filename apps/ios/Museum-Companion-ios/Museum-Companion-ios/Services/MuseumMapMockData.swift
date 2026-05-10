import Foundation

enum MuseumMapMockData {
    static let building1Floor1Rooms: [MuseumRoom] = [
        MuseumRoom(
            id: "map_building_1_floor_1_room_1",
            roomNumber: "1",
            title: "Left Entrance Room",
            building: "Building 1",
            floor: 1,
            roomDescription: "A smaller entrance-side gallery near the lower-left corner of the building.",
            mapX: 0.20,
            mapY: 0.64,
            mapWidth: 0.18,
            mapHeight: 0.20,
            artworks: [MuseumMockData.artworkThieuNu]
        ),
        MuseumRoom(
            id: "map_building_1_floor_1_room_2",
            roomNumber: "2",
            title: "Center Entrance Room",
            building: "Building 1",
            floor: 1,
            roomDescription: "A transition room connecting the entrance zone with the main central circulation area.",
            mapX: 0.40,
            mapY: 0.64,
            mapWidth: 0.18,
            mapHeight: 0.20
        ),
        MuseumRoom(
            id: "map_building_1_floor_1_room_3",
            roomNumber: "3",
            title: "Right Entrance Room",
            building: "Building 1",
            floor: 1,
            roomDescription: "A smaller gallery near the lower-right entrance-side edge of the building.",
            mapX: 0.60,
            mapY: 0.64,
            mapWidth: 0.18,
            mapHeight: 0.20,
            artworks: [MuseumMockData.artworkEmThuy]
        ),
        MuseumRoom(
            id: "map_building_1_floor_1_room_4",
            roomNumber: "4",
            title: "Front Hall",
            building: "Building 1",
            floor: 1,
            roomDescription: "A broad front hall that anchors the entry sequence and connects to the upper exhibition wings.",
            mapX: 0.80,
            mapY: 0.64,
            mapWidth: 0.18,
            mapHeight: 0.20
        ),
        MuseumRoom(
            id: "map_building_1_floor_1_room_5",
            roomNumber: "5",
            title: "Outer Left",
            building: "Building 1",
            floor: 1,
            roomDescription: "An elongated upper-left gallery along the outer perimeter.",
            mapX: 0.20,
            mapY: 0.32,
            mapWidth: 0.18,
            mapHeight: 0.20
        ),
        MuseumRoom(
            id: "map_building_1_floor_1_room_6",
            roomNumber: "6",
            title: "Inner Left",
            building: "Building 1",
            floor: 1,
            roomDescription: "A gallery positioned on the upper-left inner side facing the courtyard.",
            mapX: 0.40,
            mapY: 0.32,
            mapWidth: 0.18,
            mapHeight: 0.20
        ),
        MuseumRoom(
            id: "map_building_1_floor_1_room_7",
            roomNumber: "7",
            title: "Inner Right",
            building: "Building 1",
            floor: 1,
            roomDescription: "A gallery on the upper-right inner side overlooking the central courtyard.",
            mapX: 0.60,
            mapY: 0.32,
            mapWidth: 0.18,
            mapHeight: 0.20,
            artworks: [MuseumMockData.artworkVuonXuan]
        ),
        MuseumRoom(
            id: "map_building_1_floor_1_room_8",
            roomNumber: "8",
            title: "Outer Right",
            building: "Building 1",
            floor: 1,
            roomDescription: "An elongated upper-right gallery along the outer perimeter of the building.",
            mapX: 0.80,
            mapY: 0.32,
            mapWidth: 0.18,
            mapHeight: 0.20
        )
    ]
}

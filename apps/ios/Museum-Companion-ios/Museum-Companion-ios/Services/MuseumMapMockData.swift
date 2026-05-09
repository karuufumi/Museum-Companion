import Foundation

enum MuseumMapMockData {
    static let building1Floor1Rooms: [MuseumRoom] = [
        MuseumRoom(
            roomNumber: "1",
            title: "Left Entrance Room",
            building: "Building 1",
            floor: 1,
            roomDescription: "A smaller entrance-side gallery near the lower-left corner of the building.",
            mapX: 0.18,
            mapY: 0.55,
            mapWidth: 0.20,
            mapHeight: 0.10,
            artworks: [MuseumMockData.artworkThieuNu]
        ),
        MuseumRoom(
            roomNumber: "2",
            title: "Center Entrance Room",
            building: "Building 1",
            floor: 1,
            roomDescription: "A transition room connecting the entrance zone with the main central circulation area.",
            mapX: 0.36,
            mapY: 0.55,
            mapWidth: 0.20,
            mapHeight: 0.10
        ),
        MuseumRoom(
            roomNumber: "3",
            title: "Right Entrance Room",
            building: "Building 1",
            floor: 1,
            roomDescription: "A smaller gallery near the lower-right entrance-side edge of the building.",
            mapX: 0.76,
            mapY: 0.55,
            mapWidth: 0.20,
            mapHeight: 0.10,
            artworks: [MuseumMockData.artworkEmThuy]
        ),
        MuseumRoom(
            roomNumber: "4",
            title: "Front Hall",
            building: "Building 1",
            floor: 1,
            roomDescription: "A broad front hall that anchors the entry sequence and connects to the upper exhibition wings.",
            mapX: 0.50,
            mapY: 0.70,
            mapWidth: 0.32,
            mapHeight: 0.13
        ),
        MuseumRoom(
            roomNumber: "5",
            title: "Outer Left",
            building: "Building 1",
            floor: 1,
            roomDescription: "An elongated upper-left gallery along the outer perimeter.",
            mapX: 0.18,
            mapY: 0.25,
            mapWidth: 0.20,
            mapHeight: 0.24
        ),
        MuseumRoom(
            roomNumber: "6",
            title: "Inner Left",
            building: "Building 1",
            floor: 1,
            roomDescription: "A gallery positioned on the upper-left inner side facing the courtyard.",
            mapX: 0.38,
            mapY: 0.25,
            mapWidth: 0.16,
            mapHeight: 0.24
        ),
        MuseumRoom(
            roomNumber: "7",
            title: "Inner Right",
            building: "Building 1",
            floor: 1,
            roomDescription: "A gallery on the upper-right inner side overlooking the central courtyard.",
            mapX: 0.58,
            mapY: 0.25,
            mapWidth: 0.16,
            mapHeight: 0.24,
            artworks: [MuseumMockData.artworkVuonXuan]
        ),
        MuseumRoom(
            roomNumber: "8",
            title: "Outer Right",
            building: "Building 1",
            floor: 1,
            roomDescription: "An elongated upper-right gallery along the outer perimeter of the building.",
            mapX: 0.78,
            mapY: 0.25,
            mapWidth: 0.18,
            mapHeight: 0.24
        )
    ]
}

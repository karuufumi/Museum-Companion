import Foundation
import CoreGraphics

enum MuseumMapMockData {
    static let building1Floor1Rooms: [MuseumRoom] = [
        MuseumRoom(
            roomNumber: "1",
            title: "Left Entrance Room",
            building: "Building 1",
            floor: "Floor 1",
            description: "A smaller entrance-side gallery near the lower-left corner of the building.",
            frame: CGRect(x: 32, y: 340, width: 70, height: 62),
            artworks: ["Thiếu nữ bên hoa huệ"]
        ),
        MuseumRoom(
            roomNumber: "2",
            title: "Center Entrance Room",
            building: "Building 1",
            floor: "Floor 1",
            description: "A transition room connecting the entrance zone with the main central circulation area.",
            frame: CGRect(x: 120, y: 340, width: 70, height: 62),
            artworks: []
        ),
        MuseumRoom(
            roomNumber: "3",
            title: "Right Entrance Room",
            building: "Building 1",
            floor: "Floor 1",
            description: "A smaller gallery near the lower-right entrance-side edge of the building.",
            frame: CGRect(x: 260, y: 340, width: 70, height: 62),
            artworks: ["Em Thúy"]
        ),
        MuseumRoom(
            roomNumber: "4",
            title: "Front Hall",
            building: "Building 1",
            floor: "Floor 1",
            description: "A broad front hall that anchors the entry sequence and connects to the upper exhibition wings.",
            frame: CGRect(x: 145, y: 430, width: 110, height: 82),
            artworks: []
        ),
        MuseumRoom(
            roomNumber: "5",
            title: "Outer Left",
            building: "Building 1",
            floor: "Floor 1",
            description: "An elongated upper-left gallery along the outer perimeter.",
            frame: CGRect(x: 32, y: 110, width: 74, height: 150),
            artworks: []
        ),
        MuseumRoom(
            roomNumber: "6",
            title: "Inner Left",
            building: "Building 1",
            floor: "Floor 1",
            description: "A gallery positioned on the upper-left inner side facing the courtyard.",
            frame: CGRect(x: 125, y: 110, width: 60, height: 150),
            artworks: []
        ),
        MuseumRoom(
            roomNumber: "7",
            title: "Inner Right",
            building: "Building 1",
            floor: "Floor 1",
            description: "A gallery on the upper-right inner side overlooking the central courtyard.",
            frame: CGRect(x: 205, y: 110, width: 60, height: 150),
            artworks: ["Vườn Xuân Trung Nam Bắc"]
        ),
        MuseumRoom(
            roomNumber: "8",
            title: "Outer Right",
            building: "Building 1",
            floor: "Floor 1",
            description: "An elongated upper-right gallery along the outer perimeter of the building.",
            frame: CGRect(x: 282, y: 110, width: 62, height: 150),
            artworks: []
        )
    ]
}

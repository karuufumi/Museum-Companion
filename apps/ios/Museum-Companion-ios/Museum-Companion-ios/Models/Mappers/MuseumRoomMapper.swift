import Foundation

extension MuseumRoomDTO {
    func toModel(
        artworks: [Artwork] = []
    ) -> MuseumRoom {
        MuseumRoom(
            id: id,
            roomNumber: roomNumber,
            title: title,
            building: building,
            floor: Int(floor) ?? 1,
            roomDescription: description ?? "",
            mapX: mapX,
            mapY: mapY,
            mapWidth: mapWidth,
            mapHeight: mapHeight,
            artworks: artworks
        )
    }
}

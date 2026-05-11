import Foundation

extension ArtworkDTO {
    func toModel(
        artist: Artist? = nil
    ) -> Artwork {
        Artwork(
            id: id,
            title: title,
            artist: artist,
            year: year,
            material: nil,
            medium: medium,
            artworkDescription: description ?? "",
            location: roomId.map { "Room \($0)" } ?? "Unknown location",
            imageUrl: imageUrl,
            audioUrl: audioUrl,
            qrCode: qrCode,
            tags: []
        )
    }
}

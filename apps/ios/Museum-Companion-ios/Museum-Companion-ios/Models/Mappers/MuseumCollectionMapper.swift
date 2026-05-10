import Foundation

extension MuseumCollectionDTO {
    func toModel(
        artworks: [Artwork] = []
    ) -> MuseumCollection {
        MuseumCollection(
            id: id,
            title: title,
            collectionDescription: description ?? "",
            coverImageUrl: coverImageUrl,
            artworks: artworks
        )
    }
}

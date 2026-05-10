import Foundation

extension ArtistDTO {
    func toModel() -> Artist {
        Artist(
            id: id,
            name: name,
            birthYear: birthYear,
            deathYear: deathYear,
            nationality: nationality,
            biography: biography ?? "",
            imageUrl: portraitImageUrl
        )
    }
}

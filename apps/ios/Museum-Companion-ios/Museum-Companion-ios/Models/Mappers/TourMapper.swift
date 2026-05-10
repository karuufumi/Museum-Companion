import Foundation

extension TourDTO {
    func toModel(
        artworks: [Artwork] = []
    ) -> Tour {
        Tour(
            id: id,
            title: title,
            subtitle: difficulty ?? "",
            tourDescription: description ?? "",
            durationMinutes: durationMinutes ?? 0,
            theme: difficulty ?? "General",
            coverImageUrl: coverImageUrl,
            artworks: artworks
        )
    }
}

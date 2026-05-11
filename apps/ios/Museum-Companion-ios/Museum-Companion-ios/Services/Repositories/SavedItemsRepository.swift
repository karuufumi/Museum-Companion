import Foundation
import SwiftData

@MainActor
final class SavedItemsRepository {
    private let modelContext: ModelContext

    init(modelContext: ModelContext) {
        self.modelContext = modelContext
    }

    func currentUser() throws -> User {
        var descriptor = FetchDescriptor<User>()
        descriptor.fetchLimit = 1

        if let user = try modelContext.fetch(descriptor).first {
            return user
        }

        let user = User(
            id: "local-user",
            authProviderId: "local",
            displayName: "NGUYEN VAN A",
            email: "NGUYENVANA@GMAIL.COM",
            level: 1,
            score: 1920
        )
        modelContext.insert(user)
        try modelContext.save()
        return user
    }

    func savedArtworks() throws -> [Artwork] {
        try currentUser().savedArtworks.sorted { $0.title < $1.title }
    }

    func savedTours() throws -> [Tour] {
        try currentUser().savedTours.sorted { $0.title < $1.title }
    }

    func isArtworkSaved(_ artwork: Artwork) throws -> Bool {
        let user = try currentUser()
        return user.savedArtworks.contains { $0.id == artwork.id }
    }

    func isTourSaved(_ tour: Tour) throws -> Bool {
        let user = try currentUser()
        return user.savedTours.contains { $0.id == tour.id }
    }

    func toggleArtwork(_ artwork: Artwork) throws -> Bool {
        let user = try currentUser()

        if let index = user.savedArtworks.firstIndex(where: { $0.id == artwork.id }) {
            user.savedArtworks.remove(at: index)
            user.updatedAt = .now
            try modelContext.save()
            return false
        }

        user.savedArtworks.append(try persistedArtwork(from: artwork))
        user.updatedAt = .now
        try modelContext.save()
        return true
    }

    func toggleTour(_ tour: Tour) throws -> Bool {
        let user = try currentUser()

        if let index = user.savedTours.firstIndex(where: { $0.id == tour.id }) {
            user.savedTours.remove(at: index)
            user.updatedAt = .now
            try modelContext.save()
            return false
        }

        user.savedTours.append(try persistedTour(from: tour))
        user.updatedAt = .now
        try modelContext.save()
        return true
    }

    private func persistedArtwork(from artwork: Artwork) throws -> Artwork {
        let artworkId = artwork.id
        let descriptor = FetchDescriptor<Artwork>(
            predicate: #Predicate { $0.id == artworkId }
        )

        if let existingArtwork = try modelContext.fetch(descriptor).first {
            return existingArtwork
        }

        let persistedArtist: Artist?
        if let artist = artwork.artist {
            persistedArtist = try self.persistedArtist(from: artist)
        } else {
            persistedArtist = nil
        }

        let persistedArtwork = Artwork(
            id: artwork.id,
            title: artwork.title,
            artist: persistedArtist,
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
        return persistedArtwork
    }

    private func persistedArtist(from artist: Artist) throws -> Artist {
        let artistId = artist.id
        let descriptor = FetchDescriptor<Artist>(
            predicate: #Predicate { $0.id == artistId }
        )

        if let existingArtist = try modelContext.fetch(descriptor).first {
            return existingArtist
        }

        let persistedArtist = Artist(
            id: artist.id,
            name: artist.name,
            birthYear: artist.birthYear,
            deathYear: artist.deathYear,
            nationality: artist.nationality,
            biography: artist.biography,
            imageUrl: artist.imageUrl
        )
        modelContext.insert(persistedArtist)
        return persistedArtist
    }

    private func persistedTour(from tour: Tour) throws -> Tour {
        let tourId = tour.id
        let descriptor = FetchDescriptor<Tour>(
            predicate: #Predicate { $0.id == tourId }
        )

        if let existingTour = try modelContext.fetch(descriptor).first {
            return existingTour
        }

        let persistedTour = Tour(
            id: tour.id,
            title: tour.title,
            subtitle: tour.subtitle,
            tourDescription: tour.tourDescription,
            durationMinutes: tour.durationMinutes,
            theme: tour.theme,
            coverImageUrl: tour.coverImageUrl,
            artworks: try tour.artworks.map { try persistedArtwork(from: $0) }
        )
        modelContext.insert(persistedTour)
        return persistedTour
    }
}

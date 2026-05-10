import Foundation
import Observation
import SwiftData

@MainActor
@Observable
final class SavedItemsViewModel {
    private(set) var savedArtworks: [Artwork] = []
    private(set) var savedTours: [Tour] = []
    private(set) var errorMessage: String?

    func load(modelContext: ModelContext) {
        do {
            let repository = SavedItemsRepository(modelContext: modelContext)
            savedArtworks = try repository.savedArtworks()
            savedTours = try repository.savedTours()
            errorMessage = nil
        } catch {
            errorMessage = error.localizedDescription
        }
    }
}

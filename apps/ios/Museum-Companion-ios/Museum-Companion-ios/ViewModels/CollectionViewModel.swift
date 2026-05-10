import Foundation
import Observation

@Observable
final class CollectionViewModel {
    var searchText: String = ""
    private(set) var collections: [MuseumCollection] = []
    private(set) var isLoading = false
    private(set) var errorMessage: String?
    
    private let collectionRepository: CollectionRepository
    
    init(
        collectionRepository: CollectionRepository = CollectionRepository(
            museumAPI: AppDependencies.shared.museumAPI,
            artworkRepository: ArtworkRepository(
                museumAPI: AppDependencies.shared.museumAPI
            )
        )
    ) {
        self.collectionRepository = collectionRepository
    }
    
    var filteredCollections: [MuseumCollection] {
        let trimmed = searchText.trimmingCharacters(in: .whitespacesAndNewlines)
        
        guard !trimmed.isEmpty else {
            return collections
        }
        
        return collections.filter {
            $0.title.localizedCaseInsensitiveContains(trimmed) ||
            $0.collectionDescription.localizedCaseInsensitiveContains(trimmed)
        }
    }
    
    func loadCollections() async {
        isLoading = true
        errorMessage = nil
        defer { isLoading = false }

        do {
            collections = try await collectionRepository.fetchCollections()
        } catch {
            errorMessage = error.localizedDescription
        }
    }
}

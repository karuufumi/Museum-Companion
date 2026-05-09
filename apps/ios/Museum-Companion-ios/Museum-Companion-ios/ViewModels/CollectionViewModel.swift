import Foundation
import Observation

@Observable
final class CollectionViewModel {
    var searchText: String = ""
    private(set) var collections: [MuseumCollection] = []
    
    private let museumService: IMuseumService
    
    init(museumService: IMuseumService = MuseumServiceImpl()) {
        self.museumService = museumService
        loadCollections()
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
    
    func loadCollections() {
        collections = museumService.fetchCollections()
    }
}

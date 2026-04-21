import Foundation

enum MuseumMockData {
    static let artistNguyenGiaTri = Artist(
        name: "Nguyễn Gia Trí",
        birthYear: "1908",
        deathYear: "1993",
        nationality: "Vietnamese",
        biography: "A major Vietnamese painter known for lacquer works and modern Vietnamese fine arts."
    )
    
    static let artistToNgocVan = Artist(
        name: "Tô Ngọc Vân",
        birthYear: "1906",
        deathYear: "1954",
        nationality: "Vietnamese",
        biography: "A leading figure in modern Vietnamese painting."
    )
    
    static let artistTranVanCan = Artist(
        name: "Trần Văn Cẩn",
        birthYear: "1910",
        deathYear: "1994",
        nationality: "Vietnamese",
        biography: "A renowned painter known for realism and emotional subtlety."
    )
    
    static let collectionHighlightsID = UUID()
    static let collectionNguyenGiaTriID = UUID()
    static let collectionModernArtID = UUID()
    
    static let artworkThieuNuID = UUID()
    static let artworkEmThuyID = UUID()
    static let artworkVuonXuanID = UUID()
    
    static let artworks: [Artwork] = [
        Artwork(
            id: artworkThieuNuID,
            title: "Thiếu nữ bên hoa huệ",
            artist: artistToNgocVan,
            year: "1943",
            medium: "Oil on canvas",
            location: "Gallery A · Floor 1",
            summary: "One of the best-known works in Vietnamese modern art.",
            imageName: "thieu_nu_ben_hoa_hue",
            audioDuration: "02:15",
            collectionIDs: [collectionHighlightsID, collectionModernArtID],
            isFavorite: false,
            tags: ["portrait", "modern", "oil"],
            room: "Gallery A",
            period: "Modern Vietnamese Art",
            estimatedViewingMinutes: 3,
            relatedArtworkIDs: [artworkEmThuyID.uuidString]
        ),
        Artwork(
            id: artworkEmThuyID,
            title: "Em Thúy",
            artist: artistTranVanCan,
            year: "1943",
            medium: "Oil on canvas",
            location: "Gallery B · Floor 1",
            summary: "A celebrated portrait known for gentle realism.",
            imageName: "em_thuy",
            audioDuration: "01:48",
            collectionIDs: [collectionHighlightsID, collectionModernArtID],
            isFavorite: false,
            tags: ["portrait", "realism", "oil"],
            room: "Gallery B",
            period: "Modern Vietnamese Art",
            estimatedViewingMinutes: 3,
            relatedArtworkIDs: [artworkThieuNuID.uuidString]
        ),
        Artwork(
            id: artworkVuonXuanID,
            title: "Vườn Xuân Trung Nam Bắc",
            artist: artistNguyenGiaTri,
            year: "1970",
            medium: "Lacquer",
            location: "Gallery C · Floor 2",
            summary: "A landmark lacquer painting in Vietnamese fine arts.",
            imageName: "vuon_xuan_trung_nam_bac",
            audioDuration: "03:10",
            collectionIDs: [collectionNguyenGiaTriID, collectionHighlightsID],
            isFavorite: false,
            tags: ["lacquer", "decorative", "masterpiece"],
            room: "Gallery C",
            period: "Modern Vietnamese Art",
            estimatedViewingMinutes: 5,
            relatedArtworkIDs: []
        )
    ]
    
    static let collections: [Collection] = [
        Collection(
            id: collectionHighlightsID,
            title: "Highlights",
            description: "A curated set of iconic museum works for first-time visitors.",
            artworkIDs: [artworkThieuNuID, artworkEmThuyID, artworkVuonXuanID],
            coverImageName: "collection_highlights"
        ),
        Collection(
            id: collectionNguyenGiaTriID,
            title: "Nguyễn Gia Trí",
            description: "Works related to Nguyễn Gia Trí and lacquer art.",
            artworkIDs: [artworkVuonXuanID],
            coverImageName: "nguyen_gia_tri"
        ),
        Collection(
            id: collectionModernArtID,
            title: "Modern Vietnamese Art",
            description: "Representative works from modern Vietnamese fine arts.",
            artworkIDs: [artworkThieuNuID, artworkEmThuyID],
            coverImageName: "modern_vietnamese_art"
        )
    ]
    
    static let tours: [Tour] = [
        Tour(
            title: "Museum Highlights",
            subtitle: "Best for first-time visitors",
            description: "A short guided route through the museum’s notable works.",
            durationMinutes: 30,
            artworkIDs: [artworkThieuNuID, artworkEmThuyID, artworkVuonXuanID],
            theme: "Highlights",
            coverImageName: "tour_highlights"
        ),
        Tour(
            title: "Lacquer Art Journey",
            subtitle: "Discover Vietnamese lacquer",
            description: "A themed tour focusing on lacquer works.",
            durationMinutes: 20,
            artworkIDs: [artworkVuonXuanID],
            theme: "Lacquer",
            coverImageName: "tour_lacquer"
        )
    ]
    
    static func artwork(forManualCode code: String) -> Artwork? {
        let manualCodeMap: [String: UUID] = [
            "1919": artworkThieuNuID,
            "1943": artworkEmThuyID,
            "1970": artworkVuonXuanID
        ]
        
        guard let artworkID = manualCodeMap[code] else {
            return nil
        }
        
        return artworks.first { $0.id == artworkID }
    }
    
    static func artwork(forQRCode code: String) -> Artwork? {
        artworks.first { artwork in
            artwork.id.uuidString == code || artwork.relatedArtworkIDs.contains(code)
        }
    }
}

extension Array {
    subscript(safe index: Int) -> Element? {
        indices.contains(index) ? self[index] : nil
    }
}

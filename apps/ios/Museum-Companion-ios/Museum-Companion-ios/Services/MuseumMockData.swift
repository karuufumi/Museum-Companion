import Foundation
import CoreGraphics
enum MuseumMockData {
    static let building1Floor1Rooms: [MuseumRoom] = [
        
        MuseumRoom(
            
            roomNumber: "1",
            
            title: "Main Entrance Gallery",
            
            building: "Building 1",
            
            floor: "Floor 1",
            
            description: "Introductory gallery near the main entrance. Ideal as the first stop for visitors.",
            
            frame: CGRect(x: 20, y: 250, width: 70, height: 60),
            
            artworks: ["Thiếu nữ bên hoa huệ"]
            
        ),
        
        MuseumRoom(
            
            roomNumber: "2",
            
            title: "Reception Hall",
            
            building: "Building 1",
            
            floor: "Floor 1",
            
            description: "A transition space connecting the entrance zone to the central exhibition route.",
            
            frame: CGRect(x: 100, y: 250, width: 70, height: 60),
            
            artworks: []
            
        ),
        
        MuseumRoom(
            
            roomNumber: "3",
            
            title: "Side Exhibition Room",
            
            building: "Building 1",
            
            floor: "Floor 1",
            
            description: "A smaller side room used for featured displays and temporary exhibits.",
            
            frame: CGRect(x: 260, y: 250, width: 70, height: 60),
            
            artworks: ["Em Thúy"]
            
        ),
        
        MuseumRoom(
            
            roomNumber: "4",
            
            title: "Central Hall",
            
            building: "Building 1",
            
            floor: "Floor 1",
            
            description: "A central circulation and exhibition hall linking several thematic galleries.",
            
            frame: CGRect(x: 120, y: 320, width: 120, height: 90),
            
            artworks: []
            
        ),
        
        MuseumRoom(
            
            roomNumber: "5",
            
            title: "Left Corridor Room",
            
            building: "Building 1",
            
            floor: "Floor 1",
            
            description: "A room along the left corridor displaying works from early modern collections.",
            
            frame: CGRect(x: 20, y: 100, width: 70, height: 130),
            
            artworks: []
            
        ),
        
        MuseumRoom(
            
            roomNumber: "6",
            
            title: "Upper Left Gallery",
            
            building: "Building 1",
            
            floor: "Floor 1",
            
            description: "A quieter room suited for focused viewing of selected artworks.",
            
            frame: CGRect(x: 100, y: 100, width: 70, height: 130),
            
            artworks: []
            
        ),
        
        MuseumRoom(
            
            roomNumber: "7",
            
            title: "Upper Right Gallery",
            
            building: "Building 1",
            
            floor: "Floor 1",
            
            description: "A larger room for grouped thematic exhibits and curated highlights.",
            
            frame: CGRect(x: 180, y: 100, width: 70, height: 130),
            
            artworks: ["Vườn Xuân Trung Nam Bắc"]
            
        ),
        
        MuseumRoom(
            
            roomNumber: "8",
            
            title: "Right Corridor Room",
            
            building: "Building 1",
            
            floor: "Floor 1",
            
            description: "A side room near the eastern edge of the building, often used for special displays.",
            
            frame: CGRect(x: 260, y: 100, width: 70, height: 130),
            
            artworks: []
            
        )
        
    ]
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
            description: "A short guided route through some of the museum’s most iconic works, including portrait, lacquer, and modern Vietnamese painting.",
            durationMinutes: 35,
            artworkIDs: [artworkThieuNuID, artworkEmThuyID, artworkVuonXuanID],
            theme: "Highlights",
            coverImageName: "tour_highlights"
        ),
        Tour(
            title: "Portraits and Presence",
            subtitle: "Faces of modern Vietnamese art",
            description: "A focused tour exploring portraiture, expression, and emotional atmosphere in Vietnamese modern painting.",
            durationMinutes: 22,
            artworkIDs: [artworkThieuNuID, artworkEmThuyID],
            theme: "Portrait",
            coverImageName: "tour_portraits"
        ),
        Tour(
            title: "Lacquer Art Journey",
            subtitle: "Discover Vietnamese lacquer",
            description: "A themed route centered on lacquer as a defining medium in Vietnamese fine arts.",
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

import Foundation

enum MuseumMockData {
    
    static let artistNguyenGiaTri = Artist(
        id: "artist_nguyen_gia_tri",
        name: "Nguyễn Gia Trí",
        birthYear: 1908,
        deathYear: 1993,
        nationality: "Vietnamese",
        biography: "A major Vietnamese painter known for lacquer works and modern Vietnamese fine arts."
    )
    
    static let artistToNgocVan = Artist(
        id: "artist_to_ngoc_van",
        name: "Tô Ngọc Vân",
        birthYear: 1906,
        deathYear: 1954,
        nationality: "Vietnamese",
        biography: "A leading figure in modern Vietnamese painting."
    )
    
    static let artistTranVanCan = Artist(
        id: "artist_tran_van_can",
        name: "Trần Văn Cẩn",
        birthYear: 1910,
        deathYear: 1994,
        nationality: "Vietnamese",
        biography: "A renowned painter known for realism and emotional subtlety."
    )
    
    static let artworkThieuNu = Artwork(
        id: "artwork_thieu_nu_ben_hoa_hue",
        title: "Thiếu nữ bên hoa huệ",
        artist: artistToNgocVan,
        year: "1943",
        period: "Modern Vietnamese Art",
        material: "Oil on canvas",
        medium: "Oil on canvas",
        artworkDescription: "One of the best-known works in Vietnamese modern art.",
        location: "Gallery A · Floor 1",
        imageUrl: "thieu_nu_ben_hoa_hue",
        audioUrl: nil,
        qrCode: "1943",
        tags: ["portrait", "modern", "oil"]
    )
    
    static let artworkEmThuy = Artwork(
        id: "artwork_em_thuy",
        title: "Em Thúy",
        artist: artistTranVanCan,
        year: "1943",
        period: "Modern Vietnamese Art",
        material: "Oil on canvas",
        medium: "Oil on canvas",
        artworkDescription: "A celebrated portrait known for gentle realism.",
        location: "Gallery B · Floor 1",
        imageUrl: "em_thuy",
        audioUrl: nil,
        qrCode: "1919",
        tags: ["portrait", "realism", "oil"]
    )
    
    static let artworkVuonXuan = Artwork(
        id: "artwork_vuon_xuan_trung_nam_bac",
        title: "Vườn Xuân Trung Nam Bắc",
        artist: artistNguyenGiaTri,
        year: "1970",
        period: "Modern Vietnamese Art",
        material: "Lacquer",
        medium: "Lacquer",
        artworkDescription: "A landmark lacquer painting in Vietnamese fine arts.",
        location: "Gallery C · Floor 2",
        imageUrl: "vuon_xuan_trung_nam_bac",
        audioUrl: nil,
        qrCode: "1970",
        tags: ["lacquer", "decorative", "masterpiece"]
    )
    
    static let artworks: [Artwork] = [
        artworkThieuNu,
        artworkEmThuy,
        artworkVuonXuan
    ]
    
    static let building1Floor1Rooms: [MuseumRoom] = [
        MuseumRoom(
            id: "building_1_floor_1_room_1",
            roomNumber: "1",
            title: "Main Entrance Gallery",
            building: "Building 1",
            floor: 1,
            roomDescription: "Introductory gallery near the main entrance. Ideal as the first stop for visitors.",
            mapX: 0.16,
            mapY: 0.45,
            mapWidth: 0.20,
            mapHeight: 0.10,
            artworks: [artworkThieuNu]
        ),
        MuseumRoom(
            id: "building_1_floor_1_room_2",
            roomNumber: "2",
            title: "Reception Hall",
            building: "Building 1",
            floor: 1,
            roomDescription: "A transition space connecting the entrance zone to the central exhibition route.",
            mapX: 0.36,
            mapY: 0.45,
            mapWidth: 0.20,
            mapHeight: 0.10
        ),
        MuseumRoom(
            id: "building_1_floor_1_room_3",
            roomNumber: "3",
            title: "Side Exhibition Room",
            building: "Building 1",
            floor: 1,
            roomDescription: "A smaller side room used for featured displays and temporary exhibits.",
            mapX: 0.76,
            mapY: 0.45,
            mapWidth: 0.20,
            mapHeight: 0.10,
            artworks: [artworkEmThuy]
        ),
        MuseumRoom(
            id: "building_1_floor_1_room_4",
            roomNumber: "4",
            title: "Central Hall",
            building: "Building 1",
            floor: 1,
            roomDescription: "A central circulation and exhibition hall linking several thematic galleries.",
            mapX: 0.50,
            mapY: 0.60,
            mapWidth: 0.34,
            mapHeight: 0.15
        ),
        MuseumRoom(
            id: "building_1_floor_1_room_5",
            roomNumber: "5",
            title: "Left Corridor Room",
            building: "Building 1",
            floor: 1,
            roomDescription: "A room along the left corridor displaying works from early modern collections.",
            mapX: 0.16,
            mapY: 0.25,
            mapWidth: 0.20,
            mapHeight: 0.21
        ),
        MuseumRoom(
            id: "building_1_floor_1_room_6",
            roomNumber: "6",
            title: "Upper Left Gallery",
            building: "Building 1",
            floor: 1,
            roomDescription: "A quieter room suited for focused viewing of selected artworks.",
            mapX: 0.36,
            mapY: 0.25,
            mapWidth: 0.20,
            mapHeight: 0.21
        ),
        MuseumRoom(
            id: "building_1_floor_1_room_7",
            roomNumber: "7",
            title: "Upper Right Gallery",
            building: "Building 1",
            floor: 1,
            roomDescription: "A larger room for grouped thematic exhibits and curated highlights.",
            mapX: 0.56,
            mapY: 0.25,
            mapWidth: 0.20,
            mapHeight: 0.21,
            artworks: [artworkVuonXuan]
        ),
        MuseumRoom(
            id: "building_1_floor_1_room_8",
            roomNumber: "8",
            title: "Right Corridor Room",
            building: "Building 1",
            floor: 1,
            roomDescription: "A side room near the eastern edge of the building, often used for special displays.",
            mapX: 0.76,
            mapY: 0.25,
            mapWidth: 0.20,
            mapHeight: 0.21
        )
    ]
    
    static let collections: [MuseumCollection] = [
        MuseumCollection(
            id: "collection_highlights",
            title: "Highlights",
            collectionDescription: "A curated set of iconic museum works for first-time visitors.",
            coverImageUrl: "collection_highlights",
            artworks: [artworkThieuNu, artworkEmThuy, artworkVuonXuan]
        ),
        MuseumCollection(
            id: "collection_nguyen_gia_tri",
            title: "Nguyễn Gia Trí",
            collectionDescription: "Works related to Nguyễn Gia Trí and lacquer art.",
            coverImageUrl: "nguyen_gia_tri",
            artworks: [artworkVuonXuan]
        ),
        MuseumCollection(
            id: "collection_modern_vietnamese_art",
            title: "Modern Vietnamese Art",
            collectionDescription: "Representative works from modern Vietnamese fine arts.",
            coverImageUrl: "modern_vietnamese_art",
            artworks: [artworkThieuNu, artworkEmThuy]
        )
    ]
    
    static let tours: [Tour] = [
        Tour(
            id: "tour_museum_highlights",
            title: "Museum Highlights",
            subtitle: "Best for first-time visitors",
            tourDescription: "A short guided route through some of the museum’s most iconic works, including portrait, lacquer, and modern Vietnamese painting.",
            durationMinutes: 35,
            theme: "Highlights",
            coverImageUrl: "tour_highlights",
            artworks: [artworkThieuNu, artworkEmThuy, artworkVuonXuan]
        ),
        Tour(
            id: "tour_portraits_and_presence",
            title: "Portraits and Presence",
            subtitle: "Faces of modern Vietnamese art",
            tourDescription: "A focused tour exploring portraiture, expression, and emotional atmosphere in Vietnamese modern painting.",
            durationMinutes: 22,
            theme: "Portrait",
            coverImageUrl: "tour_portraits",
            artworks: [artworkThieuNu, artworkEmThuy]
        ),
        Tour(
            id: "tour_lacquer_art_journey",
            title: "Lacquer Art Journey",
            subtitle: "Discover Vietnamese lacquer",
            tourDescription: "A themed route centered on lacquer as a defining medium in Vietnamese fine arts.",
            durationMinutes: 20,
            theme: "Lacquer",
            coverImageUrl: "tour_lacquer",
            artworks: [artworkVuonXuan]
        )
    ]
    
    static func artwork(forManualCode code: String) -> Artwork? {
        let manualCodeMap: [String: String] = [
            "1919": artworkThieuNu.id,
            "1943": artworkEmThuy.id,
            "1970": artworkVuonXuan.id
        ]
        
        guard let artworkID = manualCodeMap[code] else {
            return nil
        }
        
        return artworks.first { $0.id == artworkID }
    }
    
    static func artwork(forQRCode code: String) -> Artwork? {
        artworks.first { artwork in
            artwork.qrCode == code || artwork.id == code
        }
    }
}

extension Array {
    subscript(safe index: Int) -> Element? {
        indices.contains(index) ? self[index] : nil
    }
}

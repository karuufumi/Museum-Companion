import Foundation

extension Artwork {
    var displayImageUrl: String? {
        if id == "artwork-em-thuy",
           imageUrl?.contains("photo-1579783902673-4ca50973e2bf") == true {
            return "https://images.unsplash.com/photo-1541961017774-22349e4a1262"
        }

        return imageUrl
    }

    var fallbackImageAssetName: String? {
        switch id {
        case "artwork-thieu-nu-ben-hoa-hue":
            return "thieu_nu_ben_hoa_hue"
        case "artwork-em-thuy":
            return "Artwork"
        case "artwork-vuon-xuan-trung-nam-bac":
            return "rec_art_2"
        case "artwork-ket-nap-dang-o-dien-bien-phu":
            return "rec_art_1"
        default:
            return "Artwork"
        }
    }
}

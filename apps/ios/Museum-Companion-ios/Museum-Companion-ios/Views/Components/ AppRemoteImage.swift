//
import SwiftUI

struct AppRemoteImage: View {
    let urlString: String?
    let height: CGFloat
    let cornerRadius: CGFloat
    var fallbackAssetName: String? = nil
    
    var body: some View {
        Group {
            if let assetName = assetName, UIImage(named: assetName) != nil {
                Image(assetName)
                    .resizable()
                    .scaledToFill()
                    .frame(maxWidth: .infinity)
                    .frame(height: height)
                    .clipped()
            } else {
                AsyncImage(url: remoteURL) { phase in
                    switch phase {
                    case .empty:
                        placeholder
                    
                    case .success(let image):
                        image
                            .resizable()
                            .scaledToFill()
                            .frame(maxWidth: .infinity)
                            .frame(height: height)
                            .clipped()
                    
                    case .failure:
                        if let fallbackAssetName, UIImage(named: fallbackAssetName) != nil {
                            Image(fallbackAssetName)
                                .resizable()
                                .scaledToFill()
                                .frame(maxWidth: .infinity)
                                .frame(height: height)
                                .clipped()
                        } else {
                            placeholder
                        }
                    
                    @unknown default:
                        placeholder
                    }
                }
            }
        }
        .clipShape(RoundedRectangle(cornerRadius: cornerRadius))
    }

    private var remoteURL: URL? {
        guard
            let urlString,
            urlString.hasPrefix("http")
        else {
            return nil
        }

        return URL(string: urlString)
    }

    private var assetName: String? {
        guard
            let urlString,
            !urlString.hasPrefix("http")
        else {
            return nil
        }

        return urlString
    }

    private var placeholder: some View {
        Rectangle()
            .fill(.gray.opacity(0.15))
            .overlay {
                Image(systemName: "photo")
                    .foregroundStyle(.gray)
            }
            .frame(maxWidth: .infinity)
            .frame(height: height)
    }
}

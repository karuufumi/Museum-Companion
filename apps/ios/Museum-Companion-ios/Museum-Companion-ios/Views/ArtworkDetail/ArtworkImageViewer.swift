import SwiftUI

struct ArtworkImageViewer: View {
    @Environment(\.dismiss) private var dismiss
    let artwork: Artwork
    
    var body: some View {
        GeometryReader { proxy in
            let contentWidth = max(proxy.size.width - 32, 0)
            let imageMaxHeight = proxy.size.height * 0.48

            AppColors.background
                .ignoresSafeArea()

            VStack(spacing: 18) {
                HStack {
                    Button {
                        dismiss()
                    } label: {
                        Image(systemName: "arrow.left")
                            .font(.system(size: 22, weight: .medium))
                            .foregroundStyle(.black.opacity(0.85))
                            .frame(width: 44, height: 44)
                            .background(Color.white.opacity(0.72))
                            .clipShape(Circle())
                    }
                    .buttonStyle(.plain)

                    Spacer()
                }
                .frame(width: contentWidth)

                Spacer(minLength: 0)

                fittedArtworkImage
                    .frame(width: contentWidth, height: imageMaxHeight)
                    .background(Color.white.opacity(0.42))
                    .clipShape(RoundedRectangle(cornerRadius: 16))

                VStack(spacing: 6) {
                    Text(artwork.title)
                        .font(AppFonts.headingMedium(22))
                        .foregroundStyle(AppColors.title)
                        .lineLimit(2)
                        .minimumScaleFactor(0.82)
                        .multilineTextAlignment(.center)
                    
                    Text(artwork.artist?.name ?? "Unknown Artist")
                        .font(AppFonts.body(14))
                        .foregroundStyle(AppColors.mutedText)
                        .lineLimit(1)
                }
                .frame(width: contentWidth)
                
                Spacer()
            }
            .frame(width: proxy.size.width, height: proxy.size.height)
            .padding(.top, 18)
            .padding(.bottom, 24)
        }
        .toolbar(.hidden, for: .navigationBar)
    }

    @ViewBuilder
    private var fittedArtworkImage: some View {
        if let assetName = imageAssetName, UIImage(named: assetName) != nil {
            Image(assetName)
                .resizable()
                .scaledToFit()
        } else {
            AsyncImage(url: remoteURL) { phase in
                switch phase {
                case .success(let image):
                    image
                        .resizable()
                        .scaledToFit()
                default:
                    placeholder
                }
            }
        }
    }

    private var remoteURL: URL? {
        guard
            let imageUrl = artwork.displayImageUrl,
            imageUrl.hasPrefix("http")
        else {
            return nil
        }

        return URL(string: imageUrl)
    }

    private var imageAssetName: String? {
        if let imageUrl = artwork.displayImageUrl, !imageUrl.hasPrefix("http") {
            return imageUrl
        }

        return artwork.fallbackImageAssetName
    }

    private var placeholder: some View {
        ZStack {
            Rectangle()
                .fill(Color.gray.opacity(0.16))

            Image(systemName: "photo")
                .font(.system(size: 42))
                .foregroundStyle(.gray)
        }
    }
}

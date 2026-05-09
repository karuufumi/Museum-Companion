//
import SwiftUI

struct AppRemoteImage: View {
    let urlString: String?
    let height: CGFloat
    let cornerRadius: CGFloat
    
    var body: some View {
        AsyncImage(url: URL(string: urlString ?? "")) { phase in
            switch phase {
            case .empty:
                Rectangle()
                    .fill(.gray.opacity(0.15))
                    .frame(height: height)
                
            case .success(let image):
                image
                    .resizable()
                    .scaledToFill()
                    .frame(height: height)
                    .clipped()
                
            case .failure:
                Rectangle()
                    .fill(.gray.opacity(0.15))
                    .overlay {
                        Image(systemName: "photo")
                            .foregroundStyle(.gray)
                    }
                    .frame(height: height)
                
            @unknown default:
                EmptyView()
            }
        }
        .clipShape(RoundedRectangle(cornerRadius: cornerRadius))
    }
}

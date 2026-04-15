import SwiftUI

struct AppAssetImage: View {
    let name: String
    let height: CGFloat
    var cornerRadius: CGFloat = 16
    
    var body: some View {
        Group {
            if UIImage(named: name) != nil {
                Image(name)
                    .resizable()
                    .scaledToFill()
            } else {
                ZStack {
                    RoundedRectangle(cornerRadius: cornerRadius)
                        .fill(Color.gray.opacity(0.18))
                    Image(systemName: "photo")
                        .font(.system(size: 28))
                        .foregroundStyle(.gray)
                }
            }
        }
        .frame(height: height)
        .frame(maxWidth: .infinity)
        .clipped()
        .clipShape(RoundedRectangle(cornerRadius: cornerRadius))
    }
}

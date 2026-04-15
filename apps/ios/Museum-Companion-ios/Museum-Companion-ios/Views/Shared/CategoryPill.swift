import SwiftUI

struct CategoryPill: View {
    let title: String
    let imageName: String
    
    var body: some View {
        ZStack {
            Group {
                if UIImage(named: imageName) != nil {
                    Image(imageName)
                        .resizable()
                        .scaledToFill()
                } else {
                    LinearGradient(
                        colors: [
                            Color(red: 0.80, green: 0.73, blue: 0.60),
                            Color(red: 0.65, green: 0.58, blue: 0.46)
                        ],
                        startPoint: .topLeading,
                        endPoint: .bottomTrailing
                    )
                }
            }
            
            Color.black.opacity(0.18)
            
            Text(title)
                .font(AppFonts.medium(16))
                .foregroundStyle(.black.opacity(0.8))
        }
        .frame(height: 54)
        .frame(maxWidth: .infinity)
        .clipShape(Capsule())
    }
}

#Preview {
    CategoryPill(title: "Artist", imageName: "category_artist")
        .padding()
        .background(AppColors.background)
}

import SwiftUI

struct CollectionCard: View {
    let collection: MuseumCollection
    let accentColor: Color
    let mutedText: Color
    
    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            ZStack {
                AppRemoteImage(
                    urlString: collection.coverImageUrl,
                    height: 150,
                    cornerRadius: 0
                )
                
                RoundedRectangle(cornerRadius: 0)
                    .stroke(.clear, lineWidth: 3)
            }
            
            Text(collection.title)
                .font(AppFonts.medium(19))
                .foregroundStyle(.black.opacity(0.85))
                .lineLimit(2)
            
            Text("\(collection.artworks.count) pieces")
                .font(AppFonts.body(14))
                .foregroundStyle(mutedText)
        }
    }
}
